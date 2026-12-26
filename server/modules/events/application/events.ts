import { STALE_EVENT_MESSAGE } from "@schellingboard/contracts/event";
import { type ChangeContext, changes } from "@schellingboard/domain/change";
import {
  type Day,
  type Event,
  IDENTITY_MODES,
  type IdentityMode,
  isAllowedAccessPair,
  READ_ACCESS,
  type ReadAccess,
  type StoredEvent,
} from "@schellingboard/domain/event";
import { isEventIconName } from "@schellingboard/domain/event-icons";
import {
  BREAK_PLACEMENTS,
  type BreakPlacement,
  isSlotAligned,
  isValidSlotIncrement,
  SLOT_INCREMENT_OPTIONS,
} from "@schellingboard/domain/slots";

import type { Actor } from "@/server/kernel/actor";
import { byAdmin } from "@/server/kernel/change-context";
import { credentialsChanged } from "@/server/kernel/credential-changes";
import { forgetProxyJoins } from "@/server/kernel/proxy-join";
import {
  conflict,
  type Failure,
  forbidden,
  invalid,
  invalidFields,
  notFound,
  ok,
  type Result,
  versionConflict,
} from "@/server/kernel/result";
import { recordingSessionCascade } from "@/server/kernel/session-cascade";
import { recordingShownGuests } from "@/server/kernel/shown-guests";
import { withStoredFile } from "@/server/kernel/stored-files";
import type { Tx } from "@/server/kernel/unit-of-work";
import { newEventToken } from "@/utils/event-token";
import {
  eventNameToSlug,
  normalizeWebsiteUrl,
  RESERVED_EVENT_SLUGS,
} from "@/utils/utils";

import type { EventDeps } from "../ports";

export interface EventSettingsInput {
  name: string;
  description: string;
  website: string;
  /** Left out, an edit keeps the stored text. */
  proposalHelp?: string;
  timezone: string;
  maxSessionDuration: number;
  breakMinutes: number;
  /** Left out, an edit keeps the stored placement. */
  breakPlacement?: BreakPlacement;
  slotIncrementMinutes: number;
  rsvpCapacityHardLimit?: boolean;
  icon?: string | null;
  proxyJoins?: boolean;
  identityMode?: IdentityMode;
  readAccess?: ReadAccess;
}

export const PHASE_FIELDS = [
  ["proposalPhaseStart", "proposal phase start"],
  ["proposalPhaseEnd", "proposal phase end"],
  ["votingPhaseStart", "voting phase start"],
  ["votingPhaseEnd", "voting phase end"],
  ["schedulingPhaseStart", "scheduling phase start"],
  ["schedulingPhaseEnd", "scheduling phase end"],
] as const;

type PhaseField = (typeof PHASE_FIELDS)[number][0];

/** An unset field clears that date; an invalid Date is refused. */
export type EventPhasesInput = {
  id: string;
  expectedVersion: number;
} & Record<PhaseField, Date | undefined>;

type EventPhases = Partial<Record<PhaseField, Date | undefined>>;

export const adminRequired = () => forbidden("admin.required", "Unauthorized");
export const eventNotFound = () =>
  notFound("event.notFound", "Event not found");

// For an update the repository refused: the event is gone or at another
// version than the edit was made from.
async function eventChangedMeanwhile(
  repos: EventDeps["repos"],
  id: string
): Promise<Failure> {
  const current = await repos.events.findById(id);
  return current
    ? versionConflict("event", current, STALE_EVENT_MESSAGE)
    : eventNotFound();
}

// Phase dates and the meeting settings are deliberately excluded: they are
// managed only by updateEventPhases and the admin Meetings section, so
// leaving them out is what keeps a basic-info save from touching them.
type EventSettings = Pick<
  Event,
  | "name"
  | "description"
  | "website"
  | "timezone"
  | "maxSessionDuration"
  | "breakMinutes"
  | "slotIncrementMinutes"
  | "rsvpCapacityHardLimit"
  | "icon"
> & {
  breakPlacement?: BreakPlacement;
  identityMode?: IdentityMode;
  readAccess?: ReadAccess;
  proposalHelp?: string;
  proxyJoins?: boolean;
};

function isKnownTimeZone(timeZone: string): boolean {
  try {
    new Intl.DateTimeFormat("en", { timeZone });
    return true;
  } catch {
    return false;
  }
}

const nameTaken = (detail: string): Failure => ({
  ok: false,
  error: {
    kind: "conflict",
    code: "event.slugTaken",
    detail,
    errors: [{ path: "name", message: detail }],
  },
});

const fieldInvalid = (code: string, path: string, message: string): Failure =>
  invalidFields(code, [{ path, message }]);

function parseSettings(
  input: EventSettingsInput
): { data: EventSettings } | Failure {
  const name = input.name.trim();
  if (!name)
    return fieldInvalid("event.nameRequired", "name", "Name is required");

  // A typo from a script or API client would break every page that formats
  // the event's times.
  const timezone = input.timezone.trim() || "UTC";
  if (!isKnownTimeZone(timezone)) {
    return fieldInvalid(
      "event.timezoneUnknown",
      "timezone",
      "Unknown timezone"
    );
  }

  const { maxSessionDuration, breakMinutes, slotIncrementMinutes } = input;
  if (isNaN(maxSessionDuration) || maxSessionDuration <= 0) {
    return fieldInvalid(
      "event.durationInvalid",
      "maxSessionDuration",
      "Max session duration must be a positive number"
    );
  }
  if (isNaN(breakMinutes) || breakMinutes < 0) {
    return fieldInvalid(
      "event.breakInvalid",
      "breakMinutes",
      "Break must be zero or a positive number"
    );
  }
  const { breakPlacement } = input;
  if (
    breakPlacement !== undefined &&
    !BREAK_PLACEMENTS.includes(breakPlacement)
  ) {
    return fieldInvalid(
      "event.breakPlacementInvalid",
      "breakPlacement",
      `Break placement must be one of ${BREAK_PLACEMENTS.join(", ")}`
    );
  }
  if (!isValidSlotIncrement(slotIncrementMinutes)) {
    return fieldInvalid(
      "event.slotIncrementInvalid",
      "slotIncrementMinutes",
      `Slot increment must be one of ${SLOT_INCREMENT_OPTIONS.join(", ")} minutes`
    );
  }
  // Seeding scripts send raw JSON, so the type isn't guaranteed at runtime.
  const rsvpCapacityHardLimit = input.rsvpCapacityHardLimit ?? false;
  if (typeof rsvpCapacityHardLimit !== "boolean") {
    return fieldInvalid(
      "event.rsvpCapacityHardLimitInvalid",
      "rsvpCapacityHardLimit",
      "RSVP capacity hard limit must be a boolean"
    );
  }

  const icon = input.icon?.trim() || undefined;
  if (icon && !isEventIconName(icon)) {
    return fieldInvalid("event.iconUnknown", "icon", "Unknown icon");
  }

  const { identityMode } = input;
  if (identityMode !== undefined && !IDENTITY_MODES.includes(identityMode)) {
    return fieldInvalid(
      "event.identityModeInvalid",
      "identityMode",
      `Identity mode must be one of ${IDENTITY_MODES.join(", ")}`
    );
  }

  const { readAccess } = input;
  if (readAccess !== undefined && !READ_ACCESS.includes(readAccess)) {
    return fieldInvalid(
      "event.readAccessInvalid",
      "readAccess",
      `Read access must be one of ${READ_ACCESS.join(", ")}`
    );
  }

  return {
    data: {
      name,
      description: input.description.trim(),
      website: normalizeWebsiteUrl(input.website),
      proposalHelp: input.proposalHelp?.trim(),
      timezone,
      maxSessionDuration,
      breakMinutes,
      breakPlacement,
      slotIncrementMinutes,
      rsvpCapacityHardLimit,
      icon,
      proxyJoins: input.proxyJoins,
      identityMode,
      readAccess,
    },
  };
}

const defaultReadAccess: ReadAccess = "public";

function accessPairRefused(
  readAccess: ReadAccess,
  identityMode: IdentityMode
): Failure | null {
  return isAllowedAccessPair(readAccess, identityMode)
    ? null
    : fieldInvalid(
        "event.accessPairInvalid",
        "readAccess",
        "Only signed-in members can read a participants-only event, so its identity mode must be verified"
      );
}

// The schedule grid anchors its slots at each day's start, so a new increment
// only works if every day window still falls on slot boundaries. The admin
// must fix the misaligned days first.
function misalignedDays(days: Day[], incrementMinutes: number): Failure | null {
  const dayAligned = (d: Day) =>
    isSlotAligned(d.end, d.start, incrementMinutes) &&
    isSlotAligned(d.startBookings, d.start, incrementMinutes) &&
    isSlotAligned(d.endBookings, d.start, incrementMinutes);
  return days.every(dayAligned)
    ? null
    : conflict(
        "event.slotIncrementMisaligned",
        `Cannot change the slot increment: some day windows are not aligned to ${incrementMinutes}-minute slots. Adjust the days first.`
      );
}

export const createEvent =
  ({ repos }: EventDeps) =>
  async (
    actor: Actor,
    { phases = {}, ...input }: EventSettingsInput & { phases?: EventPhases }
  ): Promise<Result<StoredEvent>> => {
    if (!actor.admin) return adminRequired();
    const parsed = parseSettings(input);
    if (!("data" in parsed)) return parsed;
    const phasesRefused = phasesError(phases);
    if (phasesRefused) return phasesRefused;
    const pairRefused = accessPairRefused(
      parsed.data.readAccess ?? defaultReadAccess,
      parsed.data.identityMode ?? "verified"
    );
    if (pairRefused) return pairRefused;

    const slug = eventNameToSlug(parsed.data.name);
    if (!slug) {
      return fieldInvalid(
        "event.slugEmpty",
        "name",
        "Name must contain a letter or number"
      );
    }
    if (RESERVED_EVENT_SLUGS.has(slug.toLowerCase())) {
      return fieldInvalid(
        "event.slugReserved",
        "name",
        `"${slug}" is a reserved URL and cannot be used as an event name`
      );
    }
    const existing = await repos.events.findBySlug(slug);
    if (existing) {
      return nameTaken(
        `An event with the URL "${slug}" already exists ("${existing.name}")`
      );
    }

    try {
      const created = await repos.events.create({
        ...parsed.data,
        proposalHelp: parsed.data.proposalHelp ?? "",
        identityMode: parsed.data.identityMode ?? "verified",
        readAccess: parsed.data.readAccess ?? defaultReadAccess,
        ...phases,
      });
      if (created.proxyJoins) forgetProxyJoins();
      return ok(created);
    } catch (e) {
      // A concurrent create can win the race between the findBySlug check
      // above and this insert.
      if (
        e instanceof Error &&
        e.message.includes("UNIQUE constraint failed: events.slug")
      ) {
        return nameTaken(`An event with the URL "${slug}" already exists`);
      }
      throw e;
    }
  };

export const updateEvent =
  ({ uow }: EventDeps) =>
  async (
    actor: Actor,
    input: EventSettingsInput & { id: string; expectedVersion: number },
    now: Date
  ): Promise<Result<StoredEvent>> => {
    if (!actor.admin) return adminRequired();
    const parsed = parseSettings(input);
    if (!("data" in parsed)) return parsed;

    let switchChanged = false;
    const result = await uow.run(async (tx) => {
      const existing = await tx.events.findById(input.id);
      if (!existing) return eventNotFound();
      if (existing.version !== input.expectedVersion)
        return eventChangedMeanwhile(tx, input.id);

      const pairRefused = accessPairRefused(
        parsed.data.readAccess ?? existing.readAccess,
        parsed.data.identityMode ?? existing.identityMode
      );
      if (pairRefused) return pairRefused;

      const incrementChanged =
        parsed.data.slotIncrementMinutes !== existing.slotIncrementMinutes;
      if (incrementChanged) {
        const misaligned = misalignedDays(
          await tx.days.listByEvent(input.id),
          parsed.data.slotIncrementMinutes
        );
        if (misaligned) return misaligned;
      }

      const by = byAdmin(actor, now);
      const update = () =>
        tx.events.update(input.id, {
          ...parsed.data,
          expectedVersion: input.expectedVersion,
        });
      const modeChanged =
        parsed.data.identityMode !== undefined &&
        parsed.data.identityMode !== existing.identityMode;
      const updated = modeChanged
        ? await recordingModeLocks(tx, input.id, update, by)
        : await update();
      if (!updated) return eventChangedMeanwhile(tx, input.id);
      switchChanged = updated.proxyJoins !== existing.proxyJoins;

      // 1-on-1 slots are this same grid, so a new increment re-reads what people
      // declared. A coarser grid is the dangerous direction: a surviving 10:00 row
      // would advertise 10:00-11:00 when the guest only ever offered 10:00-10:30.
      // A finer grid could in principle be kept; it isn't worth the special case.
      if (incrementChanged) {
        await tx.meetingAvailability.deleteByEvent(input.id);
      }
      tx.record(changes.eventChanged(updated, by));
      return ok(updated);
    });
    if (switchChanged) forgetProxyJoins();
    return result;
  };

// A mode change moves the lock on every event the members take part in.
async function recordingModeLocks<T>(
  tx: Tx,
  eventId: string,
  work: () => Promise<T>,
  by: ChangeContext
): Promise<T> {
  const memberIds = (await tx.guests.listByEvent(eventId)).map((g) => g.id);
  const attending = await tx.guests.listEventsByGuests(memberIds);
  const eventIds = [
    eventId,
    ...[...attending.values()].flat().map((e) => e.id),
  ];
  return recordingShownGuests(tx, eventIds, work, by, memberIds);
}

function phaseOrderError(p: EventPhases) {
  const {
    proposalPhaseStart: pStart,
    proposalPhaseEnd: pEnd,
    votingPhaseStart: vStart,
    votingPhaseEnd: vEnd,
    schedulingPhaseStart: sStart,
    schedulingPhaseEnd: sEnd,
  } = p;
  if (pStart && pEnd && pEnd <= pStart) {
    return "Proposal phase end must be after its start";
  }
  if (vStart && vEnd && vEnd <= vStart) {
    return "Voting phase end must be after its start";
  }
  if (sStart && sEnd && sEnd <= sStart) {
    return "Scheduling phase end must be after its start";
  }
  if (pEnd && vStart && vStart < pEnd) {
    return "Voting phase must not start before proposal phase ends";
  }
  if (vEnd && sStart && sStart < vEnd) {
    return "Scheduling phase must not start before voting phase ends";
  }
  // A phase without an explicit end implicitly ends when the next phase starts,
  // so the starts themselves must stay in order.
  if (pStart && vStart && vStart < pStart) {
    return "Voting phase must not start before proposal phase starts";
  }
  if (vStart && sStart && sStart < vStart) {
    return "Scheduling phase must not start before voting phase starts";
  }
  // When voting is unset, the checks above leave scheduling unconstrained
  // relative to the proposal phase. Constrain it directly so scheduling can
  // never start before the proposal phase starts or ends.
  if (pStart && sStart && sStart < pStart) {
    return "Scheduling phase must not start before proposal phase starts";
  }
  if (pEnd && sStart && sStart < pEnd) {
    return "Scheduling phase must not start before proposal phase ends";
  }
  return null;
}

function phasesError(phases: EventPhases): Failure | null {
  for (const [field, label] of PHASE_FIELDS) {
    const date = phases[field];
    if (date && isNaN(date.getTime())) {
      return invalid("event.phaseDateInvalid", `Invalid ${label}`);
    }
  }
  const orderError = phaseOrderError(phases);
  return orderError ? invalid("event.phasesOutOfOrder", orderError) : null;
}

export const updateEventPhases =
  ({ uow }: EventDeps) =>
  async (
    actor: Actor,
    input: EventPhasesInput,
    now: Date
  ): Promise<Result<StoredEvent>> => {
    if (!actor.admin) return adminRequired();
    const { id, expectedVersion, ...phases } = input;
    const refused = phasesError(phases);
    if (refused) return refused;

    return uow.run(async (tx) => {
      const existing = await tx.events.findById(id);
      if (existing?.version !== expectedVersion)
        return eventChangedMeanwhile(tx, id);
      const updated = await tx.events.update(id, {
        ...phases,
        expectedVersion,
      });
      if (!updated) return eventChangedMeanwhile(tx, id);
      tx.record(changes.eventChanged(updated, byAdmin(actor, now)));
      return ok(updated);
    });
  };

export interface EventDeletionPreview {
  days: number;
  sessions: number;
  proposals: number;
  members: number;
  membersDeleted: number;
  locationsDeleted: number;
}

type Reads = Pick<
  Tx,
  "guests" | "locations" | "days" | "sessions" | "sessionProposals"
>;

const onlyHere = async (reads: Reads, eventId: string) => {
  const members = await reads.guests.listByEvent(eventId);
  const deleted: typeof members = [];
  for (const member of members) {
    const elsewhere = (await reads.guests.listShownEventIds(member.id)).some(
      (id) => id !== eventId
    );
    if (!elsewhere && !(await reads.guests.getSiteAdmin(member.id)))
      deleted.push(member);
  }
  const locations = await reads.locations.listByEvent(eventId);
  const eventsOf = await reads.locations.listEventIdsByLocations(
    locations.map((l) => l.id)
  );
  return {
    members,
    deleted,
    locations: locations.filter((l) =>
      (eventsOf.get(l.id) ?? []).every((id) => id === eventId)
    ),
  };
};

export const eventDeletionPreview =
  ({ repos }: EventDeps) =>
  async (
    actor: Actor,
    input: { id: string }
  ): Promise<Result<EventDeletionPreview>> => {
    if (!actor.admin) return adminRequired();
    if (!(await repos.events.findById(input.id))) return eventNotFound();
    const here = await onlyHere(repos, input.id);
    return ok({
      days: (await repos.days.listByEvent(input.id)).length,
      sessions: (await repos.sessions.listByEvent(input.id)).length,
      proposals: (await repos.sessionProposals.listByEvent(input.id)).length,
      members: here.members.length,
      membersDeleted: here.deleted.length,
      locationsDeleted: here.locations.length,
    });
  };

export const deleteEvent =
  ({ uow, avatars, locationImages }: EventDeps) =>
  async (
    actor: Actor,
    input: { id: string; keepLocations?: boolean },
    now: Date
  ): Promise<Result<void>> => {
    if (!actor.admin) return adminRequired();
    const by = byAdmin(actor, now);
    const deleted: string[] = [];
    const result = await withStoredFile(locationImages, null, (replacesImage) =>
      withStoredFile(avatars, null, (replacesAvatar) =>
        uow.run(async (tx) => {
          const event = await tx.events.findById(input.id);
          if (!event) return eventNotFound();
          const here = await onlyHere(tx, input.id);
          await recordingSessionCascade(
            tx,
            await tx.sessions.listByEvent(input.id),
            () => tx.events.delete(input.id),
            by
          );
          for (const member of here.deleted) {
            await tx.guests.delete(member.id);
            replacesAvatar(member.avatarUrl);
            deleted.push(member.id);
          }
          if (input.keepLocations === false)
            for (const location of here.locations) {
              await tx.locations.delete(location.id);
              replacesImage(location.imageUrl);
            }
          tx.record(changes.eventDeleted(event, by));
          return ok(undefined);
        })
      )
    );
    if (result.ok) for (const id of deleted) credentialsChanged(id);
    return result;
  };

export const rotateEventLink =
  ({ uow }: EventDeps) =>
  async (
    actor: Actor,
    input: { id: string; kind: "link" | "kiosk" },
    now: Date
  ): Promise<Result<StoredEvent>> => {
    if (!actor.admin) return adminRequired();
    return uow.run(async (tx) => {
      const token = newEventToken();
      const updated = await tx.events.update(input.id, {
        ...(input.kind === "link"
          ? { linkToken: token }
          : { kioskToken: token }),
      });
      if (!updated) return eventNotFound();
      tx.record(changes.eventChanged(updated, byAdmin(actor, now)));
      return ok(updated);
    });
  };
