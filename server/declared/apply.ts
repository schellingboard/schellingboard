import type { DeclaredKind } from "@schellingboard/domain/declared";
import type { StoredEvent } from "@schellingboard/domain/event";

import {
  eventUseCases,
  joining,
  meetingUseCases,
  peopleUseCases,
  settingsUseCases,
  venueUseCases,
} from "@/server/composition";
import type { Actor } from "@/server/kernel/actor";
import { ok, type Result } from "@/server/kernel/result";
import type { Tx, UnitOfWork } from "@/server/kernel/unit-of-work";

import { type DeclaredConfig, DeclaredConfigError } from "./config";

const ACTOR: Actor = { admin: true, guest: null };

const NEW_EVENT = {
  description: "",
  website: "",
  timezone: "UTC",
  maxSessionDuration: 120,
  breakMinutes: 10,
  slotIncrementMinutes: 30,
};

interface ApplyOptions {
  now: Date;
  /** The initial passwords, by person key. */
  passwords: ReadonlyMap<string, string>;
  /** Whether a login code can reach an admin who has no password. */
  canMail: boolean | "unknown";
}

type DeclaredEvent = DeclaredConfig["events"][string];
type DeclaredDay = DeclaredEvent["days"][string];
type DeclaredLocation = DeclaredConfig["locations"][string];
type DeclaredPerson = DeclaredConfig["people"][string];

type Run = Awaited<ReturnType<typeof runIn>>;

async function runIn(tx: Tx, options: ApplyOptions) {
  const nameOf = (kind: DeclaredKind, key: string) => `${kind} ${key}`;
  const ids = new Map(
    (await tx.declaredItems.list()).map((item) => [
      nameOf(item.kind, item.key),
      item.itemId,
    ])
  );
  const storage = joining(tx);
  return {
    ...options,
    tx,
    events: eventUseCases(storage),
    meetings: meetingUseCases(storage),
    people: peopleUseCases(storage),
    settings: settingsUseCases(storage),
    venue: venueUseCases(storage),
    idOf: (kind: DeclaredKind, key: string) => ids.get(nameOf(kind, key)) ?? "",
    remember: async (kind: DeclaredKind, key: string, itemId: string) => {
      if (ids.get(nameOf(kind, key)) === itemId) return;
      ids.set(nameOf(kind, key), itemId);
      await tx.declaredItems.save({ kind, key, itemId });
    },
  };
}

function must<T>(path: string, result: Result<T>): T {
  if (result.ok) return result.value;
  const { code, detail } = result.error;
  throw new DeclaredConfigError(`${path}: ${detail ?? code}`);
}

/** Only what is declared, so that a spread never unsets a stored field. */
function defined<T extends object>(values: T): T {
  return Object.fromEntries(
    Object.entries(values).filter(([, value]) => value !== undefined)
  ) as T;
}

const comparable = (value: unknown) =>
  value instanceof Date ? value.getTime() : (value ?? null);

function differs<K extends string>(
  stored: Partial<Record<K, unknown>>,
  wanted: Partial<Record<K, unknown>>
): boolean {
  return (Object.keys(wanted) as K[]).some(
    (key) => comparable(stored[key]) !== comparable(wanted[key])
  );
}

async function applySite(
  { tx, settings }: Run,
  declared: DeclaredConfig["site"]
) {
  const stored = await tx.settings.get();
  const wanted = defined(declared);
  if (differs(stored, wanted))
    must(
      "site",
      await settings.updateSiteSettings(ACTOR, { ...stored, ...wanted })
    );
}

async function applyLocation(
  { tx, venue, now, idOf, remember }: Run,
  key: string,
  declared: DeclaredLocation
) {
  const path = `locations.${key}`;
  const wanted = defined({ ...declared, order: undefined });
  const stored = await tx.locations.findById(idOf("location", key));
  if (!stored) {
    const { id } = must(
      path,
      await venue.createLocation(ACTOR, { capacity: 0, ...wanted }, now)
    );
    return remember("location", key, id);
  }
  // Stored as none rather than as an empty one.
  wanted.areaDescription ||= stored.areaDescription && wanted.areaDescription;
  if (differs(stored, wanted))
    must(
      path,
      await venue.updateLocation(
        ACTOR,
        {
          ...stored,
          ...wanted,
          eventIds: await tx.locations.listEventIds(stored.id),
          expectedVersion: stored.version,
        },
        now
      )
    );
}

const settingsOf = (event: StoredEvent) => ({
  name: event.name,
  description: event.description,
  website: event.website,
  proposalHelp: event.proposalHelp,
  timezone: event.timezone,
  maxSessionDuration: event.maxSessionDuration,
  breakMinutes: event.breakMinutes,
  slotIncrementMinutes: event.slotIncrementMinutes,
  rsvpCapacityHardLimit: event.rsvpCapacityHardLimit,
  icon: event.icon,
  identityMode: event.identityMode,
  readAccess: event.readAccess,
});

async function applyEvent(
  run: Run,
  slug: string,
  { phases, meetings, locations, days, ...settings }: DeclaredEvent
) {
  const { tx, now } = run;
  const path = `events.${slug}`;
  const wanted = defined(settings);
  let event =
    (await tx.events.findBySlug(slug)) ??
    must(
      path,
      await run.events.createEvent(ACTOR, { ...NEW_EVENT, ...wanted, slug })
    );
  const { id } = event;
  await run.remember("event", slug, id);
  const version = () => ({ expectedVersion: event.version });

  if (differs(event, wanted))
    event = must(
      path,
      await run.events.updateEvent(
        ACTOR,
        { ...settingsOf(event), ...wanted, id, ...version() },
        now
      )
    );
  if (phases && differs(event, phases))
    event = must(
      `${path}.phases`,
      await run.events.updateEventPhases(
        ACTOR,
        { ...phases, id, ...version() },
        now
      )
    );
  const meetingsEnabled = meetings.enabled ?? event.meetingsEnabled;
  const wantedMeetings = {
    meetingsEnabled,
    maxOpenMeetingRequests:
      (meetingsEnabled ? meetings.maxOpenRequests : undefined) ??
      event.maxOpenMeetingRequests,
  };
  if (differs(event, wantedMeetings))
    must(
      `${path}.meetings`,
      await run.meetings.updateEventMeetings(
        ACTOR,
        { ...wantedMeetings, eventId: id, ...version() },
        now
      )
    );

  const assigned = await tx.locations.listLocationIdsByEvent(id);
  const locationIds = locations
    .map((key) => run.idOf("location", key))
    .filter((locationId) => !assigned.includes(locationId));
  if (locationIds.length > 0)
    must(
      `${path}.locations`,
      await run.venue.assignLocationsToEvent(
        ACTOR,
        { eventId: id, locationIds },
        now
      )
    );

  for (const [key, day] of Object.entries(days))
    await applyDay(run, { id, slug }, key, day);
}

async function applyDay(
  { tx, events, now, idOf, remember }: Run,
  event: { id: string; slug: string },
  key: string,
  { start, end, startBookings = start, endBookings = end }: DeclaredDay
) {
  const path = `events.${event.slug}.days.${key}`;
  const itemKey = `${event.slug}/${key}`;
  const window = { start, end, startBookings, endBookings };
  const stored = await tx.days.findById(idOf("day", itemKey));
  if (!stored) {
    const created = must(
      path,
      await events.createDay(ACTOR, { ...window, eventId: event.id }, now)
    );
    return remember("day", itemKey, created.id);
  }
  if (differs(stored, window))
    must(
      path,
      await events.updateDay(
        ACTOR,
        { ...window, id: stored.id, expectedVersion: stored.version },
        now
      )
    );
}

async function applyPerson(run: Run, key: string, declared: DeclaredPerson) {
  const path = `people.${key}`;
  const { email } = declared;
  const mapped = await run.tx.guests.findById(run.idOf("person", key));
  // Never by username: people choose their own, an email only an admin sets.
  const person =
    mapped ?? (email ? await run.tx.guests.findByEmail(email) : undefined);
  const id = person?.id ?? (await makePerson(run, key, declared));
  await run.remember("person", key, id);

  if (
    person &&
    !mapped &&
    declared.siteAdmin &&
    !(await run.tx.guests.getSiteAdmin(id))
  )
    throw new DeclaredConfigError(
      `${path}.siteAdmin: someone with this email exists already, and their name may be in another's hands. Make them a site admin in the admin first.`
    );
  if (person && email !== undefined && person.info.email !== email)
    must(
      `${path}.email`,
      await run.people.updateGuest(
        ACTOR,
        { id, name: person.name, email, expectedVersion: person.version },
        run.now
      )
    );

  const attends =
    (await run.tx.guests.listEventsByGuests([id])).get(id)?.map((e) => e.id) ??
    [];
  const missing = declared.events
    .map((slug) => run.idOf("event", slug))
    .filter((eventId) => !attends.includes(eventId));
  for (const eventId of new Set(missing))
    must(
      `${path}.events`,
      await run.people.assignGuestsToEvent(
        ACTOR,
        { eventId, guestIds: [id] },
        run.now
      )
    );
}

async function makePerson(
  { people, passwords, now }: Run,
  key: string,
  { name, email, username }: DeclaredPerson
): Promise<string> {
  const path = `people.${key}`;
  const { id } = must(
    path,
    await people.createGuest(ACTOR, { name, email, username }, now)
  );
  const password = passwords.get(key);
  if (password === "")
    throw new DeclaredConfigError(
      `${path}.initialPasswordFile: the file is missing or empty`
    );
  if (password !== undefined)
    must(
      `${path}.initialPasswordFile`,
      await people.setInitialPassword(ACTOR, { id, password }, now)
    );
  return id;
}

async function applyRole(
  { tx, people, now, canMail, idOf }: Run,
  key: string,
  siteAdmin: boolean
) {
  const path = `people.${key}.siteAdmin`;
  const id = idOf("person", key);
  if ((await tx.guests.getSiteAdmin(id)) === siteAdmin) return;
  const email = (await tx.guests.findById(id))?.info.email;
  const password = (await tx.guests.getAuthCredentials(id))?.passwordHash;
  const reachable = canMail === "unknown" || password || (canMail && email);
  if (siteAdmin && !reachable)
    throw new DeclaredConfigError(
      `${path}: without a password, or an email this site can send a code to, they could not sign in`
    );
  must(path, await people.setSiteAdmin(ACTOR, { id, siteAdmin }, now));
}

/**
 * Makes the database match the configuration, in one transaction. It only adds
 * and changes: whatever is not declared, or no longer, stays as it is.
 */
export async function applyDeclaredConfig(
  { site, locations, events, people }: DeclaredConfig,
  uow: UnitOfWork,
  options: ApplyOptions
): Promise<void> {
  await uow.run(async (tx) => {
    const run = await runIn(tx, options);
    await applySite(run, site);
    for (const [key, location] of Object.entries(locations).sort(
      ([, a], [, b]) => a.order - b.order
    ))
      await applyLocation(run, key, location);
    for (const [slug, event] of Object.entries(events))
      await applyEvent(run, slug, event);
    for (const [key, person] of Object.entries(people))
      await applyPerson(run, key, person);
    // Grants first, so that the last site admin can be replaced.
    for (const role of [true, false])
      for (const [key, { siteAdmin }] of Object.entries(people))
        if (siteAdmin === role) await applyRole(run, key, role);
    return ok(undefined);
  });
}
