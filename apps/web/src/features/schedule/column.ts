import type { Session } from "@schellingboard/domain/session";
import { bookedPart, type SlotBreak } from "@schellingboard/domain/slots";

import { gridBlockPx } from "./grid-layout";

export type ColumnItem =
  | { kind: "session"; session: Session; topPx: number; heightPx: number }
  | { kind: "free"; start: Date; topPx: number; heightPx: number };

type Scheduled = Session & { startTime: Date; endTime: Date };

type Interval = { start: Date; end: Date };

const MS_PER_MINUTE = 60 * 1000;

/**
 * Whether a session booked into the slot at `slotStart` could run for one
 * slot: the room is free for the slot minus its break.
 */
export function slotIsFree(
  sessions: Pick<Session, "startTime" | "endTime">[],
  slotStart: Date,
  incrementMinutes: number,
  slotBreak: SlotBreak
): boolean {
  const booked = bookedPart(
    {
      start: slotStart,
      end: new Date(slotStart.getTime() + incrementMinutes * MS_PER_MINUTE),
    },
    slotBreak
  );
  const from = booked.start.getTime();
  const until = booked.end.getTime();
  return !sessions.some(
    (s) =>
      !!s.startTime &&
      !!s.endTime &&
      s.startTime.getTime() < until &&
      s.endTime.getTime() > from
  );
}

/**
 * One room's day on the schedule grid: each session placed by the minute, and
 * a cell for each slot a session could still be booked into.
 */
export function locationColumn(input: {
  sessions: Session[];
  unavailable?: Interval[];
  day: { start: Date; end: Date };
  incrementMinutes: number;
  slotBreak: SlotBreak;
  slotHeight?: number;
}): ColumnItem[] {
  const {
    sessions,
    unavailable = [],
    day,
    incrementMinutes,
    slotBreak,
    slotHeight,
  } = input;
  const block = (from: Date, to: Date) =>
    gridBlockPx(day.start, from, to, incrementMinutes, slotHeight);
  const scheduled = sessions.filter(
    (s): s is Scheduled => !!s.startTime && !!s.endTime
  );
  const items: ColumnItem[] = scheduled.map((session) => ({
    kind: "session",
    session,
    ...block(session.startTime, session.endTime),
  }));

  const occupied = [
    ...scheduled,
    ...unavailable.map((u) => ({ startTime: u.start, endTime: u.end })),
  ];
  const slotMs = incrementMinutes * MS_PER_MINUTE;
  for (let t = day.start.getTime(); t < day.end.getTime(); t += slotMs) {
    const start = new Date(t);
    if (!slotIsFree(occupied, start, incrementMinutes, slotBreak)) continue;
    // A session may reach into the slot's break; the cell stops at its edge.
    const inSlot = (time: number) => time > t && time < t + slotMs;
    const top = Math.max(
      t,
      ...occupied.map((s) => s.endTime.getTime()).filter(inSlot)
    );
    const bottom = Math.min(
      t + slotMs,
      ...occupied.map((s) => s.startTime.getTime()).filter(inSlot)
    );
    items.push({
      kind: "free",
      start,
      ...block(new Date(top), new Date(bottom)),
    });
  }
  return items.sort((a, b) => a.topPx - b.topPx);
}
