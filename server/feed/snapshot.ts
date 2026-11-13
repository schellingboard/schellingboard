import type { Snapshot } from "@schellingboard/contracts/snapshot";
import type { Viewer } from "@schellingboard/domain/change";

import { actingGuest } from "@/server/kernel/acting-guest";
import type { Actor } from "@/server/kernel/actor";
import { newestSeq } from "@/server/kernel/change-log";
import { notFound, ok, type Result } from "@/server/kernel/result";
import type { UnitOfWork } from "@/server/kernel/unit-of-work";
import {
  eventScheduleBySlug,
  toDayView,
  toEventView,
  toMomentView,
} from "@/server/modules/events/module";
import {
  eventMeetings,
  toMeetingPointView,
  toMeetingView,
} from "@/server/modules/meetings/module";
import {
  eventGuests,
  eventLabels,
  toEventGuestView,
} from "@/server/modules/people/module";
import {
  eventLoggedProposals,
  guestVotes,
  toSnapshotProposalView,
} from "@/server/modules/proposals/module";
import {
  eventSessions,
  toSnapshotSessionView,
  toUnavailabilityView,
} from "@/server/modules/sessions/module";
import { eventLocations, toLocationView } from "@/server/modules/venue/module";

type SnapshotReads = Parameters<typeof eventScheduleBySlug>[0] &
  Parameters<typeof eventSessions>[0] &
  Parameters<typeof eventLocations>[0] &
  Parameters<typeof eventGuests>[0] &
  Parameters<typeof eventMeetings>[0] &
  Parameters<typeof eventLoggedProposals>[0] &
  Parameters<typeof guestVotes>[0] &
  Parameters<typeof eventLabels>[0] &
  Parameters<typeof newestSeq>[0];

/**
 * The event's schedule as `actor` may see it (ADR 0014 section 7), read on one
 * view with the `seq` the feed resumes after. The API and the SSR layout share
 * it, so both apply one rule for whose `me` a cookie gets.
 */
export function snapshotFor(
  uow: UnitOfWork,
  actor: Actor,
  slug: string,
  now: Date,
  tier: Viewer["tier"]
): Promise<Result<Snapshot>> {
  return uow.read(async (q) => {
    const snapshot = await assemble(q, actor, slug, now, tier);
    return snapshot
      ? ok(snapshot)
      : notFound("event.notFound", "Event not found");
  });
}

/** Program-only viewers get host names, not profiles or the member list. */
function visibleGuests(
  guests: Awaited<ReturnType<typeof eventGuests>>,
  tier: Viewer["tier"],
  hostIds: string[]
) {
  const hosts = new Set(hostIds);
  return guests
    .filter((g) => tier === "insider" || hosts.has(g.id))
    .map((g) => {
      const view = { ...toEventGuestView(g), member: g.member };
      return tier === "insider"
        ? view
        : {
            ...view,
            member: false,
            authProtected: false,
            avatarUrl: null,
            aboutMe: null,
          };
    });
}

async function assemble(
  q: SnapshotReads,
  actor: Actor,
  slug: string,
  now: Date,
  tier: Viewer["tier"]
): Promise<Snapshot | undefined> {
  const schedule = await eventScheduleBySlug(q, slug);
  if (!schedule) return undefined;
  const viewer = await actingGuest(
    actor,
    q.guests,
    schedule.event.identityMode
  );
  const viewerId = viewer.ok ? viewer.value : null;
  const eventId = schedule.event.id;
  const [seq, sessions, locations, guests, meetings, proposals, votes, labels] =
    await Promise.all([
      newestSeq(q),
      eventSessions(q, eventId, viewerId),
      eventLocations(q, eventId),
      eventGuests(q, eventId),
      eventMeetings(q, eventId, viewerId),
      eventLoggedProposals(q, eventId),
      viewerId ? guestVotes(q, viewerId, eventId) : [],
      tier === "insider" ? eventLabels(q, eventId) : [],
    ]);
  return {
    seq,
    now: now.toISOString(),
    event: toEventView(schedule.event),
    days: schedule.days.map(toDayView),
    moments: schedule.moments.map(toMomentView),
    locations: locations.map(toLocationView),
    unavailability: sessions.unavailability.map(toUnavailabilityView),
    guests: visibleGuests(guests, tier, [
      ...sessions.sessions.flatMap((s) => s.hosts.map((h) => h.id)),
      ...proposals.flatMap((p) => p.hosts.map((h) => h.id)),
    ]),
    labels,
    sessions: sessions.sessions.map(toSnapshotSessionView),
    counts: Object.fromEntries(
      sessions.sessions.map((s) => [s.id, s.numRsvps])
    ),
    proposals: proposals.map(toSnapshotProposalView),
    meetingPoints: meetings.meetingPoints.map(toMeetingPointView),
    me: viewerId
      ? {
          guestId: viewerId,
          rsvps: sessions.rsvps.map(({ id, sessionId, guestId }) => ({
            id,
            sessionId,
            guestId,
          })),
          marks: sessions.marks.map(({ sessionId, kind }) => ({
            sessionId,
            kind,
          })),
          votes: votes.map(({ proposalId, choice }) => ({
            proposalId,
            choice,
          })),
          meetings: meetings.meetings.map(toMeetingView),
          meetingGuests: meetings.partners.map(toEventGuestView),
          availability: meetings.availability.map((d) => d.toISOString()),
        }
      : null,
  };
}
