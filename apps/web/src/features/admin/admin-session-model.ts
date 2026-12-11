import { t } from "@lingui/core/macro";
import {
  calendarDayOf,
  dayIndexOf,
  type DayRange,
  dayTimeToUtc,
  utcToZonedInput,
} from "@schellingboard/domain/admin-datetime";
import { breakEdges, type SlotBreak } from "@schellingboard/domain/slots";
import { DateTime } from "luxon";

import type { AdminSessionBody } from "../../commands/admin-events";
import type { AdminSession } from "../../queries/admin-sessions";

export type DayOption = DayRange & { key: string; label: string };

export type SessionFormValues = {
  title: string;
  description: string;
  dayKey: string;
  startTime: string;
  endTime: string;
  /** null while it follows the room's capacity. */
  capacity: string | null;
  adminManaged: boolean;
  blocker: boolean;
  closed: boolean;
  hostIds: string[];
  locationIds: string[];
};

/** Sessions an admin creates stay under admin control instead of their hosts'. */
export const EMPTY_SESSION: SessionFormValues = {
  title: "",
  description: "",
  dayKey: "",
  startTime: "",
  endTime: "",
  capacity: null,
  adminManaged: true,
  blocker: false,
  closed: false,
  hostIds: [],
  locationIds: [],
};

/** A session on a date outside the event's days keeps it as an extra option, so editing does not unschedule it. */
export function sessionFormValues(
  session: AdminSession,
  days: DayOption[],
  timezone: string
): { values: SessionFormValues; days: DayOption[] } {
  const values: SessionFormValues = {
    title: session.title,
    description: session.description,
    dayKey: "",
    startTime: "",
    endTime: "",
    capacity: String(session.capacity),
    adminManaged: session.adminManaged,
    blocker: session.blocker,
    closed: session.closed,
    hostIds: session.hosts.map((h) => h.id),
    locationIds: session.locations.map((l) => l.id),
  };
  if (!session.startTime || !session.endTime) return { values, days };
  const time = (iso: string) => utcToZonedInput(iso, timezone).slice(11);
  const scheduled = {
    ...values,
    startTime: time(session.startTime),
    endTime: time(session.endTime),
  };
  const index = dayIndexOf(session.startTime, days, timezone);
  if (index >= 0)
    return { values: { ...scheduled, dayKey: days[index].key }, days };
  const other: DayOption = {
    key: "other",
    label: `${utcToZonedInput(session.startTime, timezone).slice(0, 10)} (not an event day)`,
    ...calendarDayOf(session.startTime, timezone),
  };
  return {
    values: { ...scheduled, dayKey: other.key },
    days: [...days, other],
  };
}

const instantOrNull = (
  day: DayRange | undefined,
  time: string,
  timezone: string
) => (day && dayTimeToUtc(day, time, timezone)) || null;

const shifted = (instant: string | null, ms: number) =>
  instant && ms
    ? (DateTime.fromISO(instant).plus(ms).toUTC().toISO() ?? instant)
    : instant;

const NO_BREAK = { head: 0, tail: 0 };

/** The start and end instants the form points at, without the break when one is given; null without a day or time. */
export function sessionInstants(
  values: Pick<SessionFormValues, "dayKey" | "startTime" | "endTime">,
  days: DayOption[],
  timezone: string,
  slotBreak?: SlotBreak
): { start: string | null; end: string | null } {
  const day = days.find((d) => d.key === values.dayKey);
  const { head, tail } = slotBreak ? breakEdges(slotBreak) : NO_BREAK;
  return {
    start: shifted(instantOrNull(day, values.startTime, timezone), head),
    end: shifted(instantOrNull(day, values.endTime, timezone), -tail),
  };
}

/** The request body, or the field errors that stop it. An empty capacity means 0. */
export function sessionBody(
  values: SessionFormValues,
  days: DayOption[],
  timezone: string,
  slotBreak?: SlotBreak
): { body?: AdminSessionBody; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  const day = days.find((d) => d.key === values.dayKey);
  if (day && !values.startTime) errors.startTime = t`Start is required`;
  if (day && !values.endTime) errors.endTime = t`End is required`;
  const capacity = values.capacity === "" ? 0 : Number(values.capacity);
  if (!Number.isInteger(capacity) || capacity < 0)
    errors.capacity = t`Capacity must be a non-negative whole number`;
  if (Object.keys(errors).length > 0) return { errors };
  const { start, end } = sessionInstants(values, days, timezone, slotBreak);
  return {
    errors,
    body: {
      title: values.title,
      description: values.description,
      startTime: start,
      endTime: end,
      capacity,
      adminManaged: values.adminManaged,
      blocker: values.blocker,
      closed: values.closed,
      hostIds: values.hostIds,
      locationIds: values.locationIds,
    },
  };
}
