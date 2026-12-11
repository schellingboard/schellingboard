import type {
  adminEventViewSchema,
  dayViewSchema,
  eventViewSchema,
  momentViewSchema,
} from "@schellingboard/contracts/event";
import type {
  Day,
  Event,
  SharedMoment,
  StoredEvent,
} from "@schellingboard/domain/event";
import type { z } from "zod";

const iso = (d: Date | undefined) => d?.toISOString() ?? null;

export function toEventView(e: Event): z.input<typeof eventViewSchema> {
  return {
    id: e.id,
    slug: e.slug,
    name: e.name,
    description: e.description,
    website: e.website,
    proposalHelp: e.proposalHelp,
    timezone: e.timezone,
    maxSessionDuration: e.maxSessionDuration,
    breakMinutes: e.breakMinutes,
    breakPlacement: e.breakPlacement,
    slotIncrementMinutes: e.slotIncrementMinutes,
    rsvpCapacityHardLimit: e.rsvpCapacityHardLimit,
    icon: e.icon ?? null,
    proxyJoins: e.proxyJoins,
    identityMode: e.identityMode,
    readAccess: e.readAccess,
    meetingsEnabled: e.meetingsEnabled,
    maxOpenMeetingRequests: e.maxOpenMeetingRequests,
    firstDayStart: iso(e.firstDayStart),
    lastDayStart: iso(e.lastDayStart),
    proposalPhaseStart: iso(e.proposalPhaseStart),
    proposalPhaseEnd: iso(e.proposalPhaseEnd),
    votingPhaseStart: iso(e.votingPhaseStart),
    votingPhaseEnd: iso(e.votingPhaseEnd),
    schedulingPhaseStart: iso(e.schedulingPhaseStart),
    schedulingPhaseEnd: iso(e.schedulingPhaseEnd),
    version: e.version,
  };
}

export function toAdminEventView(
  e: StoredEvent
): z.input<typeof adminEventViewSchema> {
  return {
    ...toEventView(e),
    linkToken: e.linkToken,
    kioskToken: e.kioskToken,
  };
}

export function toDayView(d: Day): z.input<typeof dayViewSchema> {
  return {
    id: d.id,
    eventId: d.eventId,
    start: d.start.toISOString(),
    end: d.end.toISOString(),
    startBookings: d.startBookings.toISOString(),
    endBookings: d.endBookings.toISOString(),
    version: d.version,
  };
}

export function toMomentView(
  m: SharedMoment
): z.input<typeof momentViewSchema> {
  return {
    id: m.id,
    dayId: m.dayId,
    title: m.title,
    description: m.description,
    start: m.start.toISOString(),
    end: m.end.toISOString(),
  };
}
