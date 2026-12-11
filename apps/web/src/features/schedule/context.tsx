import {
  DEFAULT_BREAK_MINUTES,
  DEFAULT_BREAK_PLACEMENT,
  DEFAULT_SLOT_INCREMENT_MINUTES,
  type SlotBreak,
} from "@schellingboard/domain/slots";
import { createContext, type ReactNode, useContext, useMemo } from "react";

import type { MeetingBookingCalls } from "../../commands/meeting-request";
import type { AttendeeCountApi } from "../../queries/attendee-count";
import type { AttendeesQuery } from "../../queries/attendees";
import type { CommentsQuery } from "../../queries/comments";
import type { CommentsController } from "../../queries/comments-controller";
import type { MeetingCandidatesQuery } from "../../queries/meeting-candidates";
import type { ScheduleData } from "./data";
import { SLOT_HEIGHT_PX } from "./grid-layout";
import type { ScheduleLinks } from "./links";
import { createScheduleMatch, type ScheduleMatch } from "./model";

export const SlotHeightContext = createContext(SLOT_HEIGHT_PX);

export type ScheduleActions = {
  /** A failure is reported as a notice, not returned. */
  toggleRsvp: (sessionId: string, withdraw: boolean) => Promise<void>;
  /** A failure is reported as a notice, not returned. */
  becomeHost: (sessionId: string) => Promise<void>;
  /** A failure is reported as a notice, not returned. */
  setBookmark: (sessionId: string, bookmarked: boolean) => Promise<void>;
  setHidden: (sessionId: string, hidden: boolean) => Promise<void>;
  /** Asks who the reader is, which an RSVP needs. */
  pickName: () => void;
  /** The caller destroys the query when done. */
  attendees: (sessionId: string) => AttendeesQuery;
  attendeeCount: AttendeeCountApi;
  /** Whether the reader's name is protected by a password they have not given. */
  awaitingLogin: () => Promise<boolean>;
  answerMeeting: (
    meetingId: string,
    response: "accept" | "decline"
  ) => Promise<void>;
  cancelMeeting: (meetingId: string, note: string) => Promise<void>;
  /** The booking screen's query for one slot; the caller loads it. */
  meetingCandidates: (slotStart: string) => MeetingCandidatesQuery;
  meetingRequest: MeetingBookingCalls;
  /** The caller destroys the query when done. */
  comments: (sessionId: string) => {
    query: CommentsQuery;
    controller: CommentsController;
  };
};

export type ScheduleContextValue = {
  data: ScheduleData;
  links: ScheduleLinks;
  /** The page's search params, which links carry over. */
  params: URLSearchParams;
  actions: ScheduleActions;
  /** Opens a session's modal as a new history entry, so Back closes it. */
  openSession: (sessionId: string) => void;
  setHash: (hash: string) => void;
};

const ScheduleContext = createContext<ScheduleContextValue | null>(null);

export function ScheduleProvider({
  value,
  children,
}: {
  value: ScheduleContextValue;
  children: ReactNode;
}) {
  return <ScheduleContext value={value}>{children}</ScheduleContext>;
}

export function useSchedule(): ScheduleContextValue & {
  timezone: string;
  slotIncrement: number;
  slotBreak: SlotBreak;
  slotHeight: number;
} {
  const value = useContext(ScheduleContext);
  const slotHeight = useContext(SlotHeightContext);
  const event = value?.data.event;
  const breakMinutes = event?.breakMinutes ?? DEFAULT_BREAK_MINUTES;
  const breakPlacement = event?.breakPlacement ?? DEFAULT_BREAK_PLACEMENT;
  const slotBreak = useMemo(
    () => ({ breakMinutes, breakPlacement }),
    [breakMinutes, breakPlacement]
  );
  if (!value || !event) throw new Error("useSchedule needs a ScheduleProvider");
  return {
    ...value,
    slotHeight,
    timezone: event.timezone,
    slotIncrement: event.slotIncrementMinutes ?? DEFAULT_SLOT_INCREMENT_MINUTES,
    slotBreak,
  };
}

const NO_MATCH: ScheduleMatch & { currentMatchId?: string | null } =
  createScheduleMatch({
    search: "",
    filters: { mine: null },
    guestId: null,
    rsvpd: () => false,
    bookmarked: () => false,
    hidden: () => false,
    clashing: () => false,
  });

const MatchContext = createContext<
  ScheduleMatch & { currentMatchId?: string | null }
>(NO_MATCH);

export function ScheduleMatchProvider({
  value,
  children,
}: {
  value: ScheduleMatch & { currentMatchId?: string | null };
  children: ReactNode;
}) {
  return <MatchContext value={value}>{children}</MatchContext>;
}

export const useScheduleMatch = () => useContext(MatchContext);

/** What the grid draws in place of anything a search or filter passes over. */
export const GHOST_CLASS =
  "opacity-30 grayscale transition-opacity hover:opacity-70";

/** Drawn inside the block: its wrappers clip anything outside. */
export const CURRENT_MATCH_CLASS =
  "outline-3 outline-brand-accent -outline-offset-3";
