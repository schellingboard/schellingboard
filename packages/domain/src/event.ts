import { DateTime } from "luxon";

import type { BreakPlacement } from "./slots";

export const IDENTITY_MODES = ["open", "verified"] as const;
export type IdentityMode = (typeof IDENTITY_MODES)[number];

export const READ_ACCESS = ["public", "link", "participants"] as const;
export type ReadAccess = (typeof READ_ACCESS)[number];

/** A name picker would show a participants-only roster to anyone. */
export function isAllowedAccessPair(
  readAccess: ReadAccess,
  identityMode: IdentityMode
): boolean {
  return !(readAccess === "participants" && identityMode === "open");
}

export const DELETION_REMINDER_DAYS = 30;

export function deletionReminderDue(
  event: Pick<Event, "lastDayStart" | "timezone">,
  now: Date
): boolean {
  if (!event.lastDayStart) return false;
  const due = DateTime.fromJSDate(event.lastDayStart)
    .setZone(event.timezone)
    .startOf("day")
    .plus({ days: DELETION_REMINDER_DAYS + 1 });
  return now.getTime() >= due.toMillis();
}

export type Event = {
  id: string;
  name: string;
  /**
   * URL segment for the event. Derived from the name at creation and stable
   * afterwards (renames don't change it), so shared links keep working.
   */
  slug: string;
  description: string;
  website: string;
  proposalHelp: string;
  /** The event's dates are those of its first and last days, unset without days. */
  firstDayStart?: Date;
  lastDayStart?: Date;
  proposalPhaseStart?: Date;
  proposalPhaseEnd?: Date;
  votingPhaseStart?: Date;
  votingPhaseEnd?: Date;
  schedulingPhaseStart?: Date;
  schedulingPhaseEnd?: Date;
  maxSessionDuration: number;
  breakMinutes: number;
  breakPlacement: BreakPlacement;
  slotIncrementMinutes: number;
  timezone: string;
  /** When true, a session's capacity (> 0) rejects further RSVPs once reached. */
  rsvpCapacityHardLimit: boolean;
  icon?: string | null;
  proxyJoins: boolean;
  identityMode: IdentityMode;
  readAccess: ReadAccess;
  /** Whether attendees can book 1-on-1 meetings with each other. */
  meetingsEnabled: boolean;
  /** How many unanswered requests one attendee may have outstanding. */
  maxOpenMeetingRequests: number;
  version: number;
};

/** Server-side only: the secrets in the event and kiosk links. */
export type EventSecrets = {
  linkToken: string;
  kioskToken: string;
};

export type StoredEvent = Event & EventSecrets;

/** The change log and the feed carry events; the secrets must not travel. */
export function withoutSecrets(event: Event): Event {
  const copy: Event & Partial<EventSecrets> = { ...event };
  delete copy.linkToken;
  delete copy.kioskToken;
  return copy;
}

/**
 * The organizer's 1-on-1 settings, configured from the admin Meetings section
 * after the event exists, never at creation.
 */
export type EventMeetingSettings = Pick<
  Event,
  "meetingsEnabled" | "maxOpenMeetingRequests"
>;

export type Day = {
  id: string;
  start: Date;
  end: Date;
  startBookings: Date;
  endBookings: Date;
  eventId: string;
  version: number;
};

/** A band across every room, e.g. lunch; it blocks nothing. */
export type SharedMoment = {
  id: string;
  dayId: string;
  title: string;
  description: string;
  start: Date;
  end: Date;
};

// Events without days have no dates yet and sort last.
export function compareEventsByStart(a: Event, b: Event): number {
  const [x, y] = [a, b].map((e) => e.firstDayStart?.getTime() ?? Infinity);
  return x === y ? 0 : x < y ? -1 : 1;
}

export const dateOnDay = (date: Date, day: Day) => {
  return (
    date.getTime() >= day.start.getTime() && date.getTime() <= day.end.getTime()
  );
};
