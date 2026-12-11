import type { SharedMoment } from "@schellingboard/domain/event";
import type { Location } from "@schellingboard/domain/location";
import type { Session } from "@schellingboard/domain/session";
import { bookedPart, type SlotBreak } from "@schellingboard/domain/slots";

import type { MeetingView } from "./meeting-view";

export type AgendaGroup = {
  start: Date;
  sessions: Session[];
  meetings: MeetingView[];
  moments: SharedMoment[];
};

/**
 * A day's entries under their shown starts: sessions in room order, 1-on-1s
 * on their slot, shared moments on their start, same-titled blockers with
 * the same times merged into one.
 */
export function agendaGroups(input: {
  sessions: Session[];
  meetings: MeetingView[];
  moments: SharedMoment[];
  locations: Location[];
  slotBreak: SlotBreak;
}): AgendaGroup[] {
  const { sessions, meetings, moments, locations, slotBreak } = input;
  const rank = new Map(locations.map((loc) => [loc.id, loc.sortIndex]));
  const roomRank = (session: Session) => {
    const ranks = session.locations.flatMap((l) => rank.get(l.id) ?? []);
    return ranks.length ? Math.min(...ranks) : Number.MAX_SAFE_INTEGER;
  };
  const byStart = new Map<number, AgendaGroup>();
  const groupAt = (start: number) => {
    const group = byStart.get(start) ?? {
      start: new Date(start),
      sessions: [],
      meetings: [],
      moments: [],
    };
    byStart.set(start, group);
    return group;
  };

  for (const session of sessions) {
    if (!session.startTime) continue;
    const group = groupAt(session.startTime.getTime());
    const twin = session.blocker
      ? group.sessions.findIndex(
          (s) =>
            s.blocker &&
            s.title === session.title &&
            s.endTime?.getTime() === session.endTime?.getTime()
        )
      : -1;
    if (twin >= 0) {
      const existing = group.sessions[twin];
      const known = new Set(existing.locations.map((l) => l.id));
      group.sessions[twin] = {
        ...existing,
        locations: [
          ...existing.locations,
          ...session.locations.filter((l) => !known.has(l.id)),
        ],
      };
    } else {
      group.sessions.push(session);
    }
  }
  for (const meeting of meetings) {
    groupAt(
      bookedPart(
        {
          start: new Date(meeting.slotStart),
          end: new Date(meeting.slotEnd),
        },
        slotBreak
      ).start.getTime()
    ).meetings.push(meeting);
  }
  for (const moment of moments)
    groupAt(moment.start.getTime()).moments.push(moment);

  const groups = [...byStart.values()];
  for (const group of groups) {
    group.sessions.sort((a, b) => roomRank(a) - roomRank(b));
  }
  return groups.sort((a, b) => a.start.getTime() - b.start.getTime());
}

/**
 * Where the "now" marker goes: before the first group still to start, so
 * what has started is above it and what is to come below.
 */
export function nowMarkerIndex(groups: AgendaGroup[], now: Date): number {
  const next = groups.findIndex((g) => g.start.getTime() > now.getTime());
  return next < 0 ? groups.length : next;
}

export type TimeState = "ended" | "running" | "upcoming";

export function timeState(start: Date, end: Date, now: Date): TimeState {
  if (end.getTime() <= now.getTime()) return "ended";
  return start.getTime() <= now.getTime() ? "running" : "upcoming";
}
