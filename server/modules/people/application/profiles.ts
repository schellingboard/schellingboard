import type { AttendeeLabel } from "@schellingboard/domain/event-label";
import {
  type Attendee,
  type CompleteGuest,
  type Guest,
  type ProfileContact,
  type ProfilePrompt,
  sanitizeGuest,
} from "@schellingboard/domain/guest";

import { actingGuest } from "@/server/kernel/acting-guest";
import type { Actor } from "@/server/kernel/actor";
import { byGuest } from "@/server/kernel/change-context";
import { recordingProposalCascade } from "@/server/kernel/proposal-cascade";
import {
  conflict,
  forbidden,
  invalidFields,
  notFound,
  ok,
  type Result,
  versionConflict,
} from "@/server/kernel/result";
import { recordingShownGuests } from "@/server/kernel/shown-guests";
import { withStoredFile } from "@/server/kernel/stored-files";

import type { PeopleDeps, ValidatedImage } from "../ports";

export interface ProfileInput {
  name: string;
  aboutMe: string | null;
  pronouns: string | null;
  basedIn: string | null;
  prompts: ProfilePrompt[] | null;
  languages: string[] | null;
  contacts: ProfileContact[] | null;
  /** Left out keeps the current photo; null removes it. */
  avatar?: ValidatedImage | null;
  expectedVersion: number;
}

const profileNotFound = () => notFound("profile.notFound", "Profile not found");

export const listEventProfiles =
  ({ repos }: PeopleDeps) =>
  async (
    actor: Actor,
    { eventId }: { eventId: string }
  ): Promise<Result<Guest[]>> => {
    const acting = actor.admin ? null : await actingGuest(actor, repos.guests);
    if (acting && !acting.ok) return acting;
    if (!(await repos.events.findById(eventId)))
      return notFound("event.notFound", "Event not found");
    if (acting) {
      const attending = await repos.guests.listEventsByGuests([acting.value]);
      if (!attending.get(acting.value)?.some((e) => e.id === eventId))
        return forbidden("guest.notInEvent", "You are not part of this event");
    }
    return ok(await repos.guests.listProfilesByEvent(eventId));
  };

export type LabelledAttendee = Attendee & { labels: AttendeeLabel[] };

export const listAttendees =
  ({ repos }: PeopleDeps) =>
  async (actor: Actor, now: Date): Promise<Result<LabelledAttendee[]>> => {
    const [attendees, labels, events] = await Promise.all([
      repos.guests.listAttendees(now),
      repos.eventLabels.listAll(),
      repos.events.list(),
    ]);
    const viewer = actor.admin ? null : await actingGuest(actor, repos.guests);
    const viewerEvents = viewer?.ok
      ? ((await repos.guests.listEventsByGuests([viewer.value])).get(
          viewer.value
        ) ?? [])
      : [];
    const visible = labels.filter(
      (l) => actor.admin || viewerEvents.some((e) => e.id === l.eventId)
    );
    const eventName = new Map(events.map((e) => [e.id, e.name]));
    const named = actor.admin || viewerEvents.length > 1;
    return ok(
      attendees.map((a) => ({
        ...a,
        labels: visible
          .filter((l) => l.guestIds.includes(a.id))
          .map(({ id, eventId, name, description, color }) => ({
            id,
            eventId,
            eventName: named ? (eventName.get(eventId) ?? "") : "",
            name,
            description,
            color,
          })),
      }))
    );
  };

export interface EventPeopleScope {
  eventSlug: string;
  readableEventIds: ReadonlySet<string>;
}

const memberOf = async (
  repos: PeopleDeps["repos"],
  eventSlug: string,
  guestId?: string
) => {
  const event = await repos.events.findBySlug(eventSlug);
  if (!event) return notFound("event.notFound", "Event not found");
  if (guestId) {
    const members = await repos.guests.listByEvent(event.id);
    if (!members.some((g) => g.id === guestId)) return profileNotFound();
  }
  return ok(event);
};

export const listEventPeople =
  ({ repos }: PeopleDeps) =>
  async (
    _actor: Actor,
    { eventSlug, readableEventIds }: EventPeopleScope,
    now: Date
  ): Promise<Result<LabelledAttendee[]>> => {
    const event = await memberOf(repos, eventSlug);
    if (!event.ok) return event;
    const eventId = event.value.id;
    const [attendees, eventLabels] = await Promise.all([
      repos.guests.listAttendees(now, {
        eventId,
        readableEventIds: [...readableEventIds],
      }),
      repos.eventLabels.listByEvent(eventId),
    ]);
    return ok(
      attendees.map((a) => ({
        ...a,
        labels: eventLabels
          .filter((l) => l.guestIds.includes(a.id))
          .map(({ id, name, description, color }) => ({
            id,
            eventId,
            eventName: "",
            name,
            description,
            color,
          })),
      }))
    );
  };

export const getEventPerson =
  ({ repos }: PeopleDeps) =>
  async (
    _actor: Actor,
    { eventSlug, guestId }: { eventSlug: string; guestId: string }
  ): Promise<Result<Guest>> => {
    const event = await memberOf(repos, eventSlug, guestId);
    if (!event.ok) return event;
    const guest = await repos.guests.findById(guestId);
    return guest ? ok(sanitizeGuest(guest)) : profileNotFound();
  };

export const getMyProfile =
  (deps: PeopleDeps) =>
  async (actor: Actor): Promise<Result<Guest>> => {
    const acting = await actingGuest(actor, deps.repos.guests);
    if (!acting.ok) return acting;
    return getProfile(deps)(actor, { guestId: acting.value });
  };

export const getProfile =
  ({ repos }: PeopleDeps) =>
  async (
    _actor: Actor,
    { guestId }: { guestId: string }
  ): Promise<Result<Guest>> => {
    const guest = await repos.guests.findById(guestId);
    if (!guest) return profileNotFound();
    return ok(sanitizeGuest(guest));
  };

export interface ProfileActivity {
  hosting: ActivityItem[];
  proposals: ActivityItem[];
}

interface ActivityItem {
  id: string;
  title: string;
  eventSlug: string;
}

export const getEventPersonActivity =
  (deps: PeopleDeps) =>
  async (
    actor: Actor,
    {
      eventSlug,
      readableEventIds,
      guestId,
    }: EventPeopleScope & {
      guestId: string;
    }
  ): Promise<Result<ProfileActivity>> => {
    const event = await memberOf(deps.repos, eventSlug, guestId);
    if (!event.ok) return event;
    return getProfileActivity(deps)(actor, { guestId, readableEventIds });
  };

export const getProfileActivity =
  ({ repos }: PeopleDeps) =>
  async (
    _actor: Actor,
    {
      guestId,
      readableEventIds,
    }: { guestId: string; readableEventIds?: ReadonlySet<string> }
  ): Promise<Result<ProfileActivity>> => {
    if (!(await repos.guests.findById(guestId))) return profileNotFound();
    const [events, hosted, proposals] = await Promise.all([
      repos.events.list(),
      repos.sessions.listHostedByGuest(guestId),
      repos.sessionProposals.listByHost(guestId),
    ]);
    const item = (x: { id: string; title: string; eventId: string }) => {
      const event = events.find(
        (e) =>
          e.id === x.eventId &&
          (!readableEventIds || readableEventIds.has(e.id))
      );
      return event ? [{ id: x.id, title: x.title, eventSlug: event.slug }] : [];
    };
    return ok({
      hosting: hosted.flatMap(item),
      proposals: proposals.flatMap(item),
    });
  };

type ProfileFields = Omit<ProfileInput, "avatar" | "expectedVersion">;

const profileConflict = (current: CompleteGuest) =>
  versionConflict(
    "profile",
    sanitizeGuest(current),
    "Someone changed this profile while you edited it. Copy your edits somewhere safe: reloading the page discards them."
  );

async function saveProfile(
  { uow, avatars }: PeopleDeps,
  guestId: string,
  avatar: ValidatedImage | null | undefined,
  fields: (current: CompleteGuest) => ProfileFields,
  now: Date,
  expectedVersion: number
): Promise<Result<Guest>> {
  const newUrl = avatar
    ? await avatars.saveNew(guestId, avatar.buffer, avatar.ext)
    : null;
  return withStoredFile(avatars, newUrl, (replaces) =>
    uow.run(async (tx) => {
      const current = await tx.guests.findById(guestId);
      if (!current) return profileNotFound();
      const by = byGuest(guestId, now);
      const updated = await recordingShownGuests(
        tx,
        await tx.guests.listShownEventIds(guestId),
        async () =>
          recordingProposalCascade(
            tx,
            await tx.sessionProposals.listByHost(guestId),
            () =>
              tx.guests.updateProfile(
                guestId,
                {
                  ...fields(current),
                  avatarUrl:
                    avatar === undefined ? (current.avatarUrl ?? null) : newUrl,
                  expectedVersion,
                },
                now
              ),
            by
          ),
        by
      );
      if (!updated) {
        const after = await tx.guests.findById(guestId);
        return after ? profileConflict(after) : profileNotFound();
      }
      if (avatar !== undefined) replaces(current.avatarUrl);
      return ok(sanitizeGuest(updated));
    })
  );
}

export const updateMyProfile =
  (deps: PeopleDeps) =>
  async (
    actor: Actor,
    input: ProfileInput,
    now: Date
  ): Promise<Result<Guest>> => {
    const acting = await actingGuest(actor, deps.repos.guests);
    if (!acting.ok) return acting;
    const { avatar, expectedVersion, ...fields } = input;
    return saveProfile(
      deps,
      acting.value,
      avatar,
      () => fields,
      now,
      expectedVersion
    );
  };

const currentFields = (current: CompleteGuest): ProfileFields => ({
  name: current.name,
  aboutMe: current.aboutMe ?? null,
  pronouns: current.pronouns ?? null,
  basedIn: current.basedIn ?? null,
  prompts: current.prompts ?? null,
  languages: current.languages ?? null,
  contacts: current.contacts ?? null,
});

export const confirmMyName =
  (deps: PeopleDeps) =>
  async (
    actor: Actor,
    { name }: { name: string },
    now: Date
  ): Promise<Result<Guest>> => {
    const acting = await actingGuest(actor, deps.repos.guests);
    if (!acting.ok) return acting;
    const current = await deps.repos.guests.findById(acting.value);
    if (!current) return profileNotFound();
    if (!(await deps.repos.guests.isNameUnconfirmed(acting.value)))
      return conflict("name.confirmed", "The name is already confirmed");
    return saveProfile(
      deps,
      acting.value,
      undefined,
      (guest) => ({ ...currentFields(guest), name }),
      now,
      current.profileVersion
    );
  };

export const replaceMyAvatar =
  (deps: PeopleDeps) =>
  async (
    actor: Actor,
    { image, expectedVersion }: { image: Buffer; expectedVersion: number },
    now: Date
  ): Promise<Result<Guest>> => {
    const acting = await actingGuest(actor, deps.repos.guests);
    if (!acting.ok) return acting;
    const validated = await deps.avatars.validate(image);
    if ("error" in validated)
      return invalidFields("avatar.invalid", [
        { path: "avatar", message: validated.error },
      ]);
    return saveProfile(
      deps,
      acting.value,
      validated,
      currentFields,
      now,
      expectedVersion
    );
  };

export const removeMyAvatar =
  (deps: PeopleDeps) =>
  async (
    actor: Actor,
    { expectedVersion }: { expectedVersion: number },
    now: Date
  ): Promise<Result<Guest>> => {
    const acting = await actingGuest(actor, deps.repos.guests);
    if (!acting.ok) return acting;
    return saveProfile(
      deps,
      acting.value,
      null,
      currentFields,
      now,
      expectedVersion
    );
  };
