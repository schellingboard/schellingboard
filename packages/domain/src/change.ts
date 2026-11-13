import type { CommentRef } from "./comment";
import {
  type Day,
  type Event,
  type SharedMoment,
  withoutSecrets,
} from "./event";
import type { EventLabel } from "./event-label";
import type { Guest } from "./guest";
import type { Location, LocationUnavailability } from "./location";
import type { Meeting, MeetingPoint } from "./meeting";
import type { Rsvp, Session, SessionMark, SessionProposal } from "./session";
import type { VoteChoice } from "./vote";

export type Actor =
  | { type: "guest"; id: string }
  /** `id` is the site admin's guest; absent for the admin password. */
  | { type: "admin"; id?: string }
  | { type: "system" };

/** Who made a change, and when by their clock (which may be the dev fake clock). */
export type ChangeContext = {
  actor: Actor;
  at: Date;
  /** Set when the change follows from deleting or editing something else. */
  cascade?: true;
  /** With `cascade`: the session's hosts and RSVPed guests are told. */
  tellAttendees?: true;
};

type ChangeOf<Type extends string, SubjectType extends string, Payload> = {
  type: Type;
  subjectType: SubjectType;
  subjectId: string;
  eventId: string | null;
  actor: Actor;
  occurredAt: Date;
  payload: Payload;
};

export type SessionCreated = ChangeOf<
  "session.created",
  "session",
  { session: Session }
>;

export type SessionChanged = ChangeOf<
  "session.changed",
  "session",
  { before: Session; after: Session; cascade?: true; tellAttendees?: true }
>;

/**
 * `rsvpGuestIds` is taken in the deleting transaction: the delete cascades to
 * the RSVPs, so afterwards nobody could look them up.
 */
export type SessionDeleted = ChangeOf<
  "session.deleted",
  "session",
  {
    session: Session;
    rsvpGuestIds: string[];
    cascade?: true;
    tellAttendees?: true;
  }
>;

/** The count after an RSVP was added or taken away: what every viewer shows. */
export type SessionAttendanceChanged = ChangeOf<
  "session.attendanceChanged",
  "session",
  { numRsvps: number }
>;

/** The RSVP itself is private to its guest: the count is the event's. */
export type RsvpAdded = ChangeOf<"rsvp.added", "rsvp", { rsvp: Rsvp }>;

export type RsvpRemoved = ChangeOf<
  "rsvp.removed",
  "rsvp",
  { sessionId: string; guestId: string }
>;

/** Private to the voter, like the RSVP: casting again changes the choice. */
export type VoteCast = ChangeOf<
  "vote.cast",
  "vote",
  { proposalId: string; guestId: string; choice: VoteChoice }
>;

/** Also recorded when a vote is lost with its proposal or by becoming its host. */
export type VoteWithdrawn = ChangeOf<
  "vote.withdrawn",
  "vote",
  { proposalId: string; guestId: string }
>;

/** Private to its owner: no one else, admins included, is ever told. */
export type MarkSet = ChangeOf<"mark.set", "mark", { mark: SessionMark }>;

export type MarkCleared = ChangeOf<
  "mark.cleared",
  "mark",
  { sessionId: string; guestId: string }
>;

export type EventChanged = ChangeOf<"event.changed", "event", { event: Event }>;

/** The replica of a deleted event has nothing left to show. */
export type EventDeleted = ChangeOf<"event.deleted", "event", { event: Event }>;

export type DayCreated = ChangeOf<"day.created", "day", { day: Day }>;
export type DayChanged = ChangeOf<"day.changed", "day", { day: Day }>;
export type DayDeleted = ChangeOf<"day.deleted", "day", { day: Day }>;

/** Made or edited; the replica holds the moment as sent. */
export type MomentChanged = ChangeOf<
  "moment.changed",
  "moment",
  { moment: SharedMoment }
>;

export type MomentDeleted = ChangeOf<
  "moment.deleted",
  "moment",
  { moment: SharedMoment }
>;

/** Recorded once for each event the location is assigned to. */
export type LocationChanged = ChangeOf<
  "location.changed",
  "location",
  { location: Location }
>;

/** The location left this event, or was deleted. */
export type LocationRemoved = ChangeOf<
  "location.removed",
  "location",
  { location: Location }
>;

export type UnavailabilityAdded = ChangeOf<
  "unavailability.added",
  "unavailability",
  { period: LocationUnavailability }
>;

export type UnavailabilityRemoved = ChangeOf<
  "unavailability.removed",
  "unavailability",
  { period: LocationUnavailability }
>;

/**
 * A guest the event shows everyone: a member, or a host who is not one. Also
 * recorded when a shown guest's public fields change.
 */
export type GuestChanged = ChangeOf<
  "guest.changed",
  "guest",
  { guest: Guest; member: boolean }
>;

/** The guest left the event's shown set, or was deleted. */
export type GuestRemoved = ChangeOf<
  "guest.removed",
  "guest",
  Record<string, never>
>;

/** A label made, edited, or worn by different guests; carries who wears it. */
export type LabelChanged = ChangeOf<
  "label.changed",
  "label",
  { label: EventLabel }
>;

export type LabelDeleted = ChangeOf<
  "label.deleted",
  "label",
  Record<string, never>
>;

export type MeetingPointChanged = ChangeOf<
  "meetingPoint.changed",
  "meetingPoint",
  { point: MeetingPoint }
>;

export type MeetingPointRemoved = ChangeOf<
  "meetingPoint.removed",
  "meetingPoint",
  { point: MeetingPoint }
>;

/** A 1-on-1 in any state; only the two guests it is between hear of it. */
export type MeetingChanged = ChangeOf<
  "meeting.changed",
  "meeting",
  { meeting: Meeting }
>;

/** Deleting a guest takes their 1-on-1s with them. */
export type MeetingDeleted = ChangeOf<
  "meeting.deleted",
  "meeting",
  { meeting: Meeting }
>;

/** A 1-on-1 was asked for; recorded so the recipient is told. */
export type MeetingRequested = ChangeOf<
  "meeting.requested",
  "meeting",
  Record<string, never>
>;

/** A 1-on-1 was answered or called off; the actor is who did it. */
export type MeetingAnswered = ChangeOf<
  "meeting.answered",
  "meeting",
  { outcome: "accepted" | "declined" | "canceled" }
>;

/** Someone asked a guest to open up to 1-on-1s; recorded so the guest is told. */
export type MeetingNudged = ChangeOf<
  "meetingNudge.asked",
  "meetingNudge",
  { askerId: string; recipientId: string }
>;

/** A guest declared their first slots at an event; the askers are told. */
export type MeetingNudgeAnswered = ChangeOf<
  "meetingNudge.answered",
  "meetingNudge",
  { recipientId: string; askerIds: string[] }
>;

/** The slot starts a guest declared themselves free, as ISO instants. */
export type AvailabilityChanged = ChangeOf<
  "availability.changed",
  "availability",
  { guestId: string; slotStarts: string[] }
>;

/** The hosts a session gained, other than whoever made the change. */
export type SessionCohostsAdded = ChangeOf<
  "session.cohostsAdded",
  "session",
  { hostIds: string[] }
>;

/** A proposal as the log holds it: the votes are the voters' own business. */
export type LoggedProposal = Omit<
  SessionProposal,
  | "votesCount"
  | "interestedVotesCount"
  | "maybeVotesCount"
  | "skipVotesCount"
  | "sessionIds"
>;

export type ProposalCreated = ChangeOf<
  "proposal.created",
  "proposal",
  { proposal: LoggedProposal }
>;

/** Also recorded when a host joins and when a deleted guest leaves its hosts. */
export type ProposalChanged = ChangeOf<
  "proposal.changed",
  "proposal",
  { proposal: LoggedProposal }
>;

export type ProposalDeleted = ChangeOf<
  "proposal.deleted",
  "proposal",
  { proposal: LoggedProposal }
>;

/** Only the reaction that notifies the other hosts reads this. */
export type ProposalJoined = ChangeOf<
  "proposal.joined",
  "proposal",
  { joinerId: string }
>;

/** Only the reaction that notifies the thread reads this. */
export type CommentCreated = ChangeOf<
  "comment.created",
  "comment",
  {
    subject: { kind: "proposal" | "session" | "profile"; id: string };
    comment: CommentRef;
  }
>;

export type Change =
  | SessionCohostsAdded
  | ProposalCreated
  | ProposalChanged
  | ProposalDeleted
  | ProposalJoined
  | CommentCreated
  | GuestChanged
  | GuestRemoved
  | LabelChanged
  | LabelDeleted
  | MeetingPointChanged
  | MeetingPointRemoved
  | MeetingChanged
  | MeetingDeleted
  | MeetingRequested
  | MeetingAnswered
  | MeetingNudged
  | MeetingNudgeAnswered
  | AvailabilityChanged
  | LocationChanged
  | LocationRemoved
  | UnavailabilityAdded
  | UnavailabilityRemoved
  | EventChanged
  | EventDeleted
  | DayCreated
  | DayChanged
  | DayDeleted
  | MomentChanged
  | MomentDeleted
  | SessionCreated
  | SessionChanged
  | SessionDeleted
  | SessionAttendanceChanged
  | RsvpAdded
  | RsvpRemoved
  | VoteCast
  | VoteWithdrawn
  | MarkSet
  | MarkCleared;

/**
 * Who may receive a change (ADR 0014). `guests` and `admins` stand in for the
 * target's `persons` and `organizers` until persons exist.
 */
export type Audience =
  /** Everyone who may read the event's program. */
  | { kind: "program" }
  /** Only those who may also see its people (ADR 0022). */
  | { kind: "insiders" }
  | { kind: "guests"; ids: string[] }
  | { kind: "admins" }
  /** Logged for reactions only; no feed viewer is told. */
  | { kind: "none" };

export function audienceOf(change: Change): Audience {
  switch (change.type) {
    case "session.created":
    case "session.changed":
    case "session.deleted":
    case "session.attendanceChanged":
    case "proposal.created":
    case "proposal.changed":
    case "proposal.deleted":
    case "event.changed":
    case "event.deleted":
    case "day.created":
    case "day.changed":
    case "day.deleted":
    case "moment.changed":
    case "moment.deleted":
    case "location.changed":
    case "location.removed":
    case "unavailability.added":
    case "unavailability.removed":
    case "meetingPoint.changed":
    case "meetingPoint.removed":
      return { kind: "program" };
    case "guest.changed":
    case "guest.removed":
    case "label.changed":
    case "label.deleted":
      return { kind: "insiders" };
    case "meeting.changed":
    case "meeting.deleted":
      return {
        kind: "guests",
        ids: [
          change.payload.meeting.requesterId,
          change.payload.meeting.recipientId,
        ],
      };
    case "availability.changed":
      return { kind: "guests", ids: [change.payload.guestId] };
    case "meeting.requested":
    case "meeting.answered":
    case "meetingNudge.asked":
    case "meetingNudge.answered":
    case "session.cohostsAdded":
    case "proposal.joined":
    case "comment.created":
      return { kind: "none" };
    case "rsvp.added":
      return { kind: "guests", ids: [change.payload.rsvp.guestId] };
    case "mark.set":
      return { kind: "guests", ids: [change.payload.mark.guestId] };
    case "rsvp.removed":
    case "mark.cleared":
    case "vote.cast":
    case "vote.withdrawn":
      return { kind: "guests", ids: [change.payload.guestId] };
  }
}

/** Whom a feed connection serves: its guest, if any, and whether an admin. */
export type Viewer = {
  guestId: string | null;
  admin: boolean;
  /** `program` sees the program only; `insider` sees the people too. */
  tier: "program" | "insider";
};

/** What an entry written before the split (`{ kind: "event" }`) meant. */
export function legacyEventAudience(type: Change["type"]): Audience {
  return type === "guest.changed" || type === "guest.removed"
    ? { kind: "insiders" }
    : { kind: "program" };
}

export function reaches(audience: Audience | null, viewer: Viewer): boolean {
  switch (audience?.kind) {
    case "program":
      return true;
    case "insiders":
      return viewer.tier === "insider";
    case "guests":
      return viewer.guestId !== null && audience.ids.includes(viewer.guestId);
    case "admins":
      return viewer.admin;
    default:
      return false;
  }
}

/**
 * A change as the log holds it: `seq` orders the log, `id` names one entry.
 * Entries written before audiences have none and go to no one.
 */
export type RecordedChange = Change & {
  seq: number;
  id: string;
  audience: Audience | null;
  commandKey: string | null;
};

export const changes = {
  sessionCreated(
    session: Session,
    { actor, at }: ChangeContext
  ): SessionCreated {
    return {
      type: "session.created",
      subjectType: "session",
      subjectId: session.id,
      eventId: session.eventId,
      actor,
      occurredAt: at,
      payload: { session },
    };
  },

  sessionChanged(
    before: Session,
    after: Session,
    { actor, at, cascade, tellAttendees }: ChangeContext
  ): SessionChanged {
    return {
      type: "session.changed",
      subjectType: "session",
      subjectId: after.id,
      eventId: after.eventId,
      actor,
      occurredAt: at,
      payload: {
        before,
        after,
        ...(cascade && { cascade }),
        ...(tellAttendees && { tellAttendees }),
      },
    };
  },

  sessionDeleted(
    session: Session,
    rsvpGuestIds: string[],
    { actor, at, cascade, tellAttendees }: ChangeContext
  ): SessionDeleted {
    return {
      type: "session.deleted",
      subjectType: "session",
      subjectId: session.id,
      eventId: session.eventId,
      actor,
      occurredAt: at,
      payload: {
        session,
        rsvpGuestIds,
        ...(cascade && { cascade }),
        ...(tellAttendees && { tellAttendees }),
      },
    };
  },

  sessionAttendanceChanged(
    session: Session,
    numRsvps: number,
    { actor, at }: ChangeContext
  ): SessionAttendanceChanged {
    return {
      type: "session.attendanceChanged",
      subjectType: "session",
      subjectId: session.id,
      eventId: session.eventId,
      actor,
      occurredAt: at,
      payload: { numRsvps },
    };
  },

  rsvpAdded(
    rsvp: Rsvp,
    eventId: string,
    { actor, at }: ChangeContext
  ): RsvpAdded {
    return {
      type: "rsvp.added",
      subjectType: "rsvp",
      subjectId: rsvp.id,
      eventId,
      actor,
      occurredAt: at,
      payload: { rsvp },
    };
  },

  rsvpRemoved(
    rsvpId: string,
    sessionId: string,
    guestId: string,
    eventId: string,
    { actor, at }: ChangeContext
  ): RsvpRemoved {
    return {
      type: "rsvp.removed",
      subjectType: "rsvp",
      subjectId: rsvpId,
      eventId,
      actor,
      occurredAt: at,
      payload: { sessionId, guestId },
    };
  },

  markSet(
    mark: SessionMark,
    eventId: string,
    { actor, at }: ChangeContext
  ): MarkSet {
    return {
      type: "mark.set",
      subjectType: "mark",
      subjectId: `${mark.guestId}:${mark.sessionId}`,
      eventId,
      actor,
      occurredAt: at,
      payload: { mark },
    };
  },

  markCleared(
    sessionId: string,
    guestId: string,
    eventId: string,
    { actor, at }: ChangeContext
  ): MarkCleared {
    return {
      type: "mark.cleared",
      subjectType: "mark",
      subjectId: `${guestId}:${sessionId}`,
      eventId,
      actor,
      occurredAt: at,
      payload: { sessionId, guestId },
    };
  },

  voteCast(
    vote: { proposalId: string; guestId: string; choice: VoteChoice },
    eventId: string,
    { actor, at }: ChangeContext
  ): VoteCast {
    return {
      type: "vote.cast",
      subjectType: "vote",
      subjectId: `${vote.proposalId}:${vote.guestId}`,
      eventId,
      actor,
      occurredAt: at,
      payload: vote,
    };
  },

  voteWithdrawn(
    proposalId: string,
    guestId: string,
    eventId: string,
    { actor, at }: ChangeContext
  ): VoteWithdrawn {
    return {
      type: "vote.withdrawn",
      subjectType: "vote",
      subjectId: `${proposalId}:${guestId}`,
      eventId,
      actor,
      occurredAt: at,
      payload: { proposalId, guestId },
    };
  },

  meetingRequested(
    meeting: Pick<Meeting, "id" | "eventId">,
    { actor, at }: ChangeContext
  ): MeetingRequested {
    return {
      type: "meeting.requested",
      subjectType: "meeting",
      subjectId: meeting.id,
      eventId: meeting.eventId,
      actor,
      occurredAt: at,
      payload: {},
    };
  },

  meetingAnswered(
    meeting: Pick<Meeting, "id" | "eventId">,
    outcome: MeetingAnswered["payload"]["outcome"],
    { actor, at }: ChangeContext
  ): MeetingAnswered {
    return {
      type: "meeting.answered",
      subjectType: "meeting",
      subjectId: meeting.id,
      eventId: meeting.eventId,
      actor,
      occurredAt: at,
      payload: { outcome },
    };
  },

  meetingNudged(
    event: { id: string },
    askerId: string,
    recipientId: string,
    { actor, at }: ChangeContext
  ): MeetingNudged {
    return {
      type: "meetingNudge.asked",
      subjectType: "meetingNudge",
      subjectId: `${event.id}:${askerId}:${recipientId}`,
      eventId: event.id,
      actor,
      occurredAt: at,
      payload: { askerId, recipientId },
    };
  },

  meetingNudgeAnswered(
    event: { id: string },
    recipientId: string,
    askerIds: string[],
    { actor, at }: ChangeContext
  ): MeetingNudgeAnswered {
    return {
      type: "meetingNudge.answered",
      subjectType: "meetingNudge",
      subjectId: `${event.id}:${recipientId}`,
      eventId: event.id,
      actor,
      occurredAt: at,
      payload: { recipientId, askerIds },
    };
  },

  sessionCohostsAdded(
    session: Pick<Session, "id" | "eventId">,
    hostIds: string[],
    { actor, at }: ChangeContext
  ): SessionCohostsAdded {
    return {
      type: "session.cohostsAdded",
      subjectType: "session",
      subjectId: session.id,
      eventId: session.eventId,
      actor,
      occurredAt: at,
      payload: { hostIds },
    };
  },

  proposalJoined(
    proposalId: string,
    eventId: string,
    joinerId: string,
    { actor, at }: ChangeContext
  ): ProposalJoined {
    return {
      type: "proposal.joined",
      subjectType: "proposal",
      subjectId: proposalId,
      eventId,
      actor,
      occurredAt: at,
      payload: { joinerId },
    };
  },

  proposalCreated(
    proposal: SessionProposal,
    { actor, at }: ChangeContext
  ): ProposalCreated {
    return proposalChange("proposal.created", proposal, actor, at);
  },

  proposalChanged(
    proposal: SessionProposal,
    { actor, at }: ChangeContext
  ): ProposalChanged {
    return proposalChange("proposal.changed", proposal, actor, at);
  },

  proposalDeleted(
    proposal: SessionProposal,
    { actor, at }: ChangeContext
  ): ProposalDeleted {
    return proposalChange("proposal.deleted", proposal, actor, at);
  },

  commentCreated(
    comment: CommentRef,
    subject: CommentCreated["payload"]["subject"],
    eventId: string | null,
    { actor, at }: ChangeContext
  ): CommentCreated {
    return {
      type: "comment.created",
      subjectType: "comment",
      subjectId: comment.id,
      eventId,
      actor,
      occurredAt: at,
      payload: {
        subject,
        comment: {
          id: comment.id,
          author: comment.author,
          createdTime: comment.createdTime,
        },
      },
    };
  },

  eventChanged(event: Event, { actor, at }: ChangeContext): EventChanged {
    return {
      type: "event.changed",
      subjectType: "event",
      subjectId: event.id,
      eventId: event.id,
      actor,
      occurredAt: at,
      payload: { event: withoutSecrets(event) },
    };
  },

  eventDeleted(event: Event, { actor, at }: ChangeContext): EventDeleted {
    return {
      type: "event.deleted",
      subjectType: "event",
      subjectId: event.id,
      eventId: event.id,
      actor,
      occurredAt: at,
      payload: { event: withoutSecrets(event) },
    };
  },

  locationChanged(
    location: Location,
    eventId: string,
    { actor, at }: ChangeContext
  ): LocationChanged {
    return {
      type: "location.changed",
      subjectType: "location",
      subjectId: location.id,
      eventId,
      actor,
      occurredAt: at,
      payload: { location },
    };
  },

  locationRemoved(
    location: Location,
    eventId: string,
    { actor, at }: ChangeContext
  ): LocationRemoved {
    return {
      type: "location.removed",
      subjectType: "location",
      subjectId: location.id,
      eventId,
      actor,
      occurredAt: at,
      payload: { location },
    };
  },

  unavailabilityAdded(
    period: LocationUnavailability,
    { actor, at }: ChangeContext
  ): UnavailabilityAdded {
    return {
      type: "unavailability.added",
      subjectType: "unavailability",
      subjectId: period.id,
      eventId: period.eventId,
      actor,
      occurredAt: at,
      payload: { period },
    };
  },

  unavailabilityRemoved(
    period: LocationUnavailability,
    { actor, at }: ChangeContext
  ): UnavailabilityRemoved {
    return {
      type: "unavailability.removed",
      subjectType: "unavailability",
      subjectId: period.id,
      eventId: period.eventId,
      actor,
      occurredAt: at,
      payload: { period },
    };
  },

  guestChanged(
    guest: Guest,
    member: boolean,
    eventId: string,
    { actor, at }: ChangeContext
  ): GuestChanged {
    return {
      type: "guest.changed",
      subjectType: "guest",
      subjectId: guest.id,
      eventId,
      actor,
      occurredAt: at,
      payload: { guest, member },
    };
  },

  guestRemoved(
    guestId: string,
    eventId: string,
    { actor, at }: ChangeContext
  ): GuestRemoved {
    return {
      type: "guest.removed",
      subjectType: "guest",
      subjectId: guestId,
      eventId,
      actor,
      occurredAt: at,
      payload: {},
    };
  },

  labelChanged(label: EventLabel, { actor, at }: ChangeContext): LabelChanged {
    return {
      type: "label.changed",
      subjectType: "label",
      subjectId: label.id,
      eventId: label.eventId,
      actor,
      occurredAt: at,
      payload: { label },
    };
  },

  labelDeleted(
    labelId: string,
    eventId: string,
    { actor, at }: ChangeContext
  ): LabelDeleted {
    return {
      type: "label.deleted",
      subjectType: "label",
      subjectId: labelId,
      eventId,
      actor,
      occurredAt: at,
      payload: {},
    };
  },

  meetingPointChanged(
    point: MeetingPoint,
    { actor, at }: ChangeContext
  ): MeetingPointChanged {
    return {
      type: "meetingPoint.changed",
      subjectType: "meetingPoint",
      subjectId: point.id,
      eventId: point.eventId,
      actor,
      occurredAt: at,
      payload: { point },
    };
  },

  meetingPointRemoved(
    point: MeetingPoint,
    { actor, at }: ChangeContext
  ): MeetingPointRemoved {
    return {
      type: "meetingPoint.removed",
      subjectType: "meetingPoint",
      subjectId: point.id,
      eventId: point.eventId,
      actor,
      occurredAt: at,
      payload: { point },
    };
  },

  meetingChanged(
    meeting: Meeting,
    { actor, at }: ChangeContext
  ): MeetingChanged {
    return {
      type: "meeting.changed",
      subjectType: "meeting",
      subjectId: meeting.id,
      eventId: meeting.eventId,
      actor,
      occurredAt: at,
      payload: { meeting },
    };
  },

  meetingDeleted(
    meeting: Meeting,
    { actor, at }: ChangeContext
  ): MeetingDeleted {
    return {
      type: "meeting.deleted",
      subjectType: "meeting",
      subjectId: meeting.id,
      eventId: meeting.eventId,
      actor,
      occurredAt: at,
      payload: { meeting },
    };
  },

  availabilityChanged(
    guestId: string,
    eventId: string,
    slotStarts: string[],
    { actor, at }: ChangeContext
  ): AvailabilityChanged {
    return {
      type: "availability.changed",
      subjectType: "availability",
      subjectId: guestId,
      eventId,
      actor,
      occurredAt: at,
      payload: { guestId, slotStarts },
    };
  },

  dayCreated(day: Day, { actor, at }: ChangeContext): DayCreated {
    return dayChange("day.created", day, actor, at);
  },

  dayChanged(day: Day, { actor, at }: ChangeContext): DayChanged {
    return dayChange("day.changed", day, actor, at);
  },

  dayDeleted(day: Day, { actor, at }: ChangeContext): DayDeleted {
    return dayChange("day.deleted", day, actor, at);
  },

  momentChanged(
    moment: SharedMoment,
    eventId: string,
    { actor, at }: ChangeContext
  ): MomentChanged {
    return momentChange("moment.changed", moment, eventId, actor, at);
  },

  momentDeleted(
    moment: SharedMoment,
    eventId: string,
    { actor, at }: ChangeContext
  ): MomentDeleted {
    return momentChange("moment.deleted", moment, eventId, actor, at);
  },
};

function proposalChange<
  Type extends
    ProposalCreated["type"] | ProposalChanged["type"] | ProposalDeleted["type"],
>(type: Type, proposal: SessionProposal, actor: Actor, occurredAt: Date) {
  const logged: LoggedProposal = {
    id: proposal.id,
    eventId: proposal.eventId,
    title: proposal.title,
    description: proposal.description,
    durationMinutes: proposal.durationMinutes,
    createdTime: proposal.createdTime,
    updatedTime: proposal.updatedTime,
    hosts: proposal.hosts,
    cohostWanted: proposal.cohostWanted,
    cohostWantedNote: proposal.cohostWantedNote,
    version: proposal.version,
  };
  return {
    type,
    subjectType: "proposal" as const,
    subjectId: proposal.id,
    eventId: proposal.eventId,
    actor,
    occurredAt,
    payload: { proposal: logged },
  };
}

function momentChange<
  Type extends MomentChanged["type"] | MomentDeleted["type"],
>(
  type: Type,
  moment: SharedMoment,
  eventId: string,
  actor: Actor,
  occurredAt: Date
) {
  return {
    type,
    subjectType: "moment" as const,
    subjectId: moment.id,
    eventId,
    actor,
    occurredAt,
    payload: { moment },
  };
}

function dayChange<
  Type extends DayCreated["type"] | DayChanged["type"] | DayDeleted["type"],
>(type: Type, day: Day, actor: Actor, occurredAt: Date) {
  return {
    type,
    subjectType: "day" as const,
    subjectId: day.id,
    eventId: day.eventId,
    actor,
    occurredAt,
    payload: { day },
  };
}
