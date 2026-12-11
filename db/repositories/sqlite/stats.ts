import {
  DEFAULT_EMAIL_SETTINGS,
  type EmailSettings,
} from "@schellingboard/domain/guest";
import { meetingSlotsForDay } from "@schellingboard/domain/meeting-slots";
import type { EventFacts } from "@schellingboard/domain/stats/facts";
import { and, eq, inArray, isNotNull, or } from "drizzle-orm";
import type { BetterSQLite3Database } from "drizzle-orm/better-sqlite3";

import * as schema from "../../schema";
import type { StatsRepository } from "../interfaces";

const EMAIL_SETTINGS = Object.keys(
  DEFAULT_EMAIL_SETTINGS
) as (keyof EmailSettings)[];

type DB = BetterSQLite3Database<typeof schema>;

function grouped<K, V>(pairs: [K, V][]): Map<K, V[]> {
  const map = new Map<K, V[]>();
  for (const [key, value] of pairs) {
    const list = map.get(key);
    if (list) list.push(value);
    else map.set(key, [value]);
  }
  return map;
}

export class SqliteStatsRepository implements StatsRepository {
  constructor(private readonly db: DB) {}

  async getEventFacts(eventId: string): Promise<EventFacts | null> {
    const { db } = this;
    const event = db
      .select({
        id: schema.events.id,
        name: schema.events.name,
        slug: schema.events.slug,
        timezone: schema.events.timezone,
        breakMinutes: schema.events.breakMinutes,
        breakPlacement: schema.events.breakPlacement,
        slotIncrementMinutes: schema.events.slotIncrementMinutes,
        meetingsEnabled: schema.events.meetingsEnabled,
      })
      .from(schema.events)
      .where(eq(schema.events.id, eventId))
      .get();
    if (!event) return null;
    const {
      timezone,
      breakMinutes,
      breakPlacement,
      slotIncrementMinutes,
      meetingsEnabled,
      ...eventIdentity
    } = event;

    const members = db
      .select({ id: schema.eventGuests.guestId })
      .from(schema.eventGuests)
      .where(eq(schema.eventGuests.eventId, eventId))
      .all()
      .map((r) => r.id);

    const locationRows = db
      .select({
        id: schema.locations.id,
        name: schema.locations.name,
        capacity: schema.locations.capacity,
        bookable: schema.locations.bookable,
      })
      .from(schema.eventLocations)
      .innerJoin(
        schema.locations,
        eq(schema.eventLocations.locationId, schema.locations.id)
      )
      .where(eq(schema.eventLocations.eventId, eventId))
      .all();

    const days = db
      .select({
        startBookings: schema.days.startBookings,
        endBookings: schema.days.endBookings,
      })
      .from(schema.days)
      .where(eq(schema.days.eventId, eventId))
      .all();
    const unavailability = db
      .select({
        locationId: schema.locationUnavailability.locationId,
        start: schema.locationUnavailability.start,
        end: schema.locationUnavailability.end,
      })
      .from(schema.locationUnavailability)
      .where(eq(schema.locationUnavailability.eventId, eventId))
      .all();

    const locations = locationRows.map(({ id, name }) => ({ id, name }));
    const locationDetails = locationRows.map(({ id, capacity, bookable }) => ({
      id,
      capacity,
      bookable,
    }));

    const proposalRows = db
      .select({
        id: schema.sessionProposals.id,
        title: schema.sessionProposals.title,
        createdTime: schema.sessionProposals.createdTime,
        durationMinutes: schema.sessionProposals.durationMinutes,
        cohostWanted: schema.sessionProposals.cohostWanted,
      })
      .from(schema.sessionProposals)
      .where(eq(schema.sessionProposals.eventId, eventId))
      .all();
    const proposalHostRows = db
      .select({
        proposalId: schema.proposalHosts.proposalId,
        guestId: schema.proposalHosts.guestId,
        name: schema.guests.name,
      })
      .from(schema.proposalHosts)
      .innerJoin(
        schema.sessionProposals,
        eq(schema.proposalHosts.proposalId, schema.sessionProposals.id)
      )
      .innerJoin(
        schema.guests,
        eq(schema.proposalHosts.guestId, schema.guests.id)
      )
      .where(eq(schema.sessionProposals.eventId, eventId))
      .all();
    const proposalHosts = grouped(
      proposalHostRows.map((r) => [r.proposalId, r.guestId] as [string, string])
    );
    const proposalHostNames = [
      ...new Map(proposalHostRows.map((r) => [r.guestId, r.name])),
    ].map(([id, name]) => ({ id, name }));

    const votes = db
      .select({
        proposalId: schema.votes.proposalId,
        guestId: schema.votes.guestId,
        choice: schema.votes.choice,
      })
      .from(schema.votes)
      .innerJoin(
        schema.sessionProposals,
        eq(schema.votes.proposalId, schema.sessionProposals.id)
      )
      .where(eq(schema.sessionProposals.eventId, eventId))
      .all();

    const sessionRows = db
      .select({
        id: schema.sessions.id,
        title: schema.sessions.title,
        startTime: schema.sessions.startTime,
        endTime: schema.sessions.endTime,
        capacity: schema.sessions.capacity,
        closed: schema.sessions.closed,
        attendeeCount: schema.sessions.attendeeCount,
        blocker: schema.sessions.blocker,
        proposalId: schema.sessions.proposalId,
        adminManaged: schema.sessions.adminManaged,
      })
      .from(schema.sessions)
      .where(eq(schema.sessions.eventId, eventId))
      .all();
    const followedUp = new Set(
      db
        .select({ sessionId: schema.sessionReminders.sessionId })
        .from(schema.sessionReminders)
        .innerJoin(
          schema.sessions,
          eq(schema.sessionReminders.sessionId, schema.sessions.id)
        )
        .where(
          and(
            eq(schema.sessions.eventId, eventId),
            eq(schema.sessionReminders.kind, "followUp"),
            or(
              isNotNull(schema.sessionReminders.sentAt),
              isNotNull(schema.sessionReminders.notifiedAt)
            )
          )
        )
        .all()
        .map((r) => r.sessionId)
    );
    const sessionHosts = grouped(
      db
        .select({
          sessionId: schema.sessionHosts.sessionId,
          guestId: schema.sessionHosts.guestId,
        })
        .from(schema.sessionHosts)
        .innerJoin(
          schema.sessions,
          eq(schema.sessionHosts.sessionId, schema.sessions.id)
        )
        .where(eq(schema.sessions.eventId, eventId))
        .all()
        .map((r) => [r.sessionId, r.guestId] as [string, string])
    );
    const sessionLocations = grouped(
      db
        .select({
          sessionId: schema.sessionLocations.sessionId,
          locationId: schema.sessionLocations.locationId,
        })
        .from(schema.sessionLocations)
        .innerJoin(
          schema.sessions,
          eq(schema.sessionLocations.sessionId, schema.sessions.id)
        )
        .where(eq(schema.sessions.eventId, eventId))
        .all()
        .map((r) => [r.sessionId, r.locationId] as [string, string])
    );

    const rsvps = db
      .select({
        sessionId: schema.rsvps.sessionId,
        guestId: schema.rsvps.guestId,
      })
      .from(schema.rsvps)
      .innerJoin(
        schema.sessions,
        eq(schema.rsvps.sessionId, schema.sessions.id)
      )
      .where(eq(schema.sessions.eventId, eventId))
      .all();

    const proposalCommenters = db
      .select({
        id: schema.comments.authorId,
        proposalId: schema.proposalComments.proposalId,
      })
      .from(schema.proposalComments)
      .innerJoin(
        schema.comments,
        eq(schema.proposalComments.commentId, schema.comments.id)
      )
      .innerJoin(
        schema.sessionProposals,
        eq(schema.proposalComments.proposalId, schema.sessionProposals.id)
      )
      .where(
        and(
          eq(schema.sessionProposals.eventId, eventId),
          eq(schema.comments.deleted, false)
        )
      )
      .all();
    const sessionCommenters = db
      .select({
        id: schema.comments.authorId,
        sessionId: schema.sessionComments.sessionId,
      })
      .from(schema.sessionComments)
      .innerJoin(
        schema.comments,
        eq(schema.sessionComments.commentId, schema.comments.id)
      )
      .innerJoin(
        schema.sessions,
        eq(schema.sessionComments.sessionId, schema.sessions.id)
      )
      .where(
        and(
          eq(schema.sessions.eventId, eventId),
          eq(schema.comments.deleted, false)
        )
      )
      .all();

    const proposalCommentCounts = new Map<string, number>();
    for (const c of proposalCommenters)
      proposalCommentCounts.set(
        c.proposalId,
        (proposalCommentCounts.get(c.proposalId) ?? 0) + 1
      );
    const commentCounts = new Map<string, number>();
    for (const c of sessionCommenters)
      commentCounts.set(c.sessionId, (commentCounts.get(c.sessionId) ?? 0) + 1);

    const offeredSlots = new Set(
      db
        .select({ start: schema.days.start, end: schema.days.end })
        .from(schema.days)
        .where(eq(schema.days.eventId, eventId))
        .all()
        .flatMap((day) =>
          meetingSlotsForDay(
            { start: new Date(day.start), end: new Date(day.end) },
            slotIncrementMinutes
          ).map((slot) => slot.start.toISOString())
        )
    );
    const slotCounts = [
      ...db
        .select({
          guestId: schema.meetingAvailability.guestId,
          slotStart: schema.meetingAvailability.slotStart,
        })
        .from(schema.meetingAvailability)
        .where(eq(schema.meetingAvailability.eventId, eventId))
        .all()
        .filter((r) => offeredSlots.has(new Date(r.slotStart).toISOString()))
        .reduce(
          (counts, r) =>
            counts.set(r.guestId, (counts.get(r.guestId) ?? 0) + 1),
          new Map<string, number>()
        ),
    ].map(([guestId, slots]) => ({ guestId, slots }));
    const meetingPoints = db
      .select({ name: schema.meetingPoints.name })
      .from(schema.meetingPoints)
      .where(eq(schema.meetingPoints.eventId, eventId))
      .orderBy(schema.meetingPoints.sortIndex)
      .all()
      .map((r) => r.name);
    const meetings = db
      .select({
        requesterId: schema.meetings.requesterId,
        recipientId: schema.meetings.recipientId,
        status: schema.meetings.status,
        slotStart: schema.meetings.slotStart,
        slotEnd: schema.meetings.slotEnd,
        createdAt: schema.meetings.createdAt,
        respondedAt: schema.meetings.respondedAt,
        meetingPoint: schema.meetings.meetingPoint,
      })
      .from(schema.meetings)
      .where(eq(schema.meetings.eventId, eventId))
      .all();

    const memberProfiles = db
      .select({
        guestId: schema.guests.id,
        avatarUrl: schema.guests.avatarUrl,
        aboutMe: schema.guests.aboutMe,
        pronouns: schema.guests.pronouns,
        basedIn: schema.guests.basedIn,
        languages: schema.guests.languages,
        prompts: schema.guests.prompts,
        contacts: schema.guests.contacts,
        email: schema.guests.email,
        rsvpChange: schema.guests.emailOnRsvpChange,
        hostChange: schema.guests.emailOnHostChange,
        cohostAdd: schema.guests.emailOnCohostAdd,
        proposalJoin: schema.guests.emailOnProposalJoin,
        proposalComment: schema.guests.emailOnProposalComment,
        sessionComment: schema.guests.emailOnSessionComment,
        profileComment: schema.guests.emailOnProfileComment,
        commentThread: schema.guests.emailOnCommentThread,
        meetingRequest: schema.guests.emailOnMeetingRequest,
        meetingResponse: schema.guests.emailOnMeetingResponse,
        sessionHeadsUp: schema.guests.emailOnSessionHeadsUp,
        attendeeCountReminder: schema.guests.emailOnAttendeeCountReminder,
      })
      .from(schema.eventGuests)
      .innerJoin(
        schema.guests,
        eq(schema.eventGuests.guestId, schema.guests.id)
      )
      .where(eq(schema.eventGuests.eventId, eventId))
      .all();
    const filled = (text: string | null) => (text ?? "").trim() !== "";
    const profiles = memberProfiles.map((g) => ({
      guestId: g.guestId,
      photo: filled(g.avatarUrl),
      aboutMe: filled(g.aboutMe),
      pronouns: filled(g.pronouns),
      basedIn: (g.basedIn ?? "").trim(),
      languages: (g.languages ?? []).filter(filled),
      prompts: (g.prompts ?? []).filter((p) => filled(p.answer)).length,
      contactTypes: (g.contacts ?? [])
        .filter((c) => filled(c.value))
        .map((c) => c.type),
    }));
    const emailSettings = memberProfiles.map((g) => ({
      guestId: g.guestId,
      hasEmail: filled(g.email),
      on: EMAIL_SETTINGS.filter((key) => g[key]),
    }));

    const commentFields = {
      id: schema.comments.id,
      authorId: schema.comments.authorId,
      parentId: schema.comments.parentId,
      createdTime: schema.comments.createdTime,
      editedTime: schema.comments.editedTime,
      deleted: schema.comments.deleted,
    };
    const commentRows = [
      ...db
        .select({
          ...commentFields,
          targetId: schema.proposalComments.proposalId,
        })
        .from(schema.proposalComments)
        .innerJoin(
          schema.comments,
          eq(schema.proposalComments.commentId, schema.comments.id)
        )
        .innerJoin(
          schema.sessionProposals,
          eq(schema.proposalComments.proposalId, schema.sessionProposals.id)
        )
        .where(eq(schema.sessionProposals.eventId, eventId))
        .all()
        .map((r) => ({ ...r, kind: "proposal" as const })),
      ...db
        .select({
          ...commentFields,
          targetId: schema.sessionComments.sessionId,
        })
        .from(schema.sessionComments)
        .innerJoin(
          schema.comments,
          eq(schema.sessionComments.commentId, schema.comments.id)
        )
        .innerJoin(
          schema.sessions,
          eq(schema.sessionComments.sessionId, schema.sessions.id)
        )
        .where(eq(schema.sessions.eventId, eventId))
        .all()
        .map((r) => ({ ...r, kind: "session" as const })),
      ...db
        .select({
          ...commentFields,
          targetId: schema.profileComments.profileId,
        })
        .from(schema.profileComments)
        .innerJoin(
          schema.comments,
          eq(schema.profileComments.commentId, schema.comments.id)
        )
        .innerJoin(
          schema.eventGuests,
          and(
            eq(schema.eventGuests.guestId, schema.profileComments.profileId),
            eq(schema.eventGuests.eventId, eventId)
          )
        )
        .all()
        .map((r) => ({ ...r, kind: "profile" as const })),
    ];
    const likers = new Map<string, string[]>();
    const commentIds = commentRows.map((r) => r.id);
    for (let i = 0; i < commentIds.length; i += 500)
      for (const like of db
        .select({
          commentId: schema.commentLikes.commentId,
          guestId: schema.commentLikes.guestId,
        })
        .from(schema.commentLikes)
        .where(
          inArray(schema.commentLikes.commentId, commentIds.slice(i, i + 500))
        )
        .all())
        likers.set(like.commentId, [
          ...(likers.get(like.commentId) ?? []),
          like.guestId,
        ]);
    const comments = commentRows.map((r) => ({
      kind: r.kind,
      targetId: r.targetId,
      authorId: r.authorId,
      replyTo: r.parentId,
      createdTime: r.createdTime,
      edited: r.editedTime !== null,
      deleted: r.deleted,
      likerIds: likers.get(r.id) ?? [],
    }));

    const pushGuestIds = db
      .selectDistinct({ id: schema.pushSubscriptions.guestId })
      .from(schema.pushSubscriptions)
      .innerJoin(
        schema.eventGuests,
        and(
          eq(schema.eventGuests.guestId, schema.pushSubscriptions.guestId),
          eq(schema.eventGuests.eventId, eventId)
        )
      )
      .all()
      .map((r) => r.id);
    const notifications = db
      .select({
        guestId: schema.notifications.guestId,
        type: schema.notifications.type,
        readAt: schema.notifications.readAt,
      })
      .from(schema.notifications)
      .innerJoin(
        schema.eventGuests,
        and(
          eq(schema.eventGuests.guestId, schema.notifications.guestId),
          eq(schema.eventGuests.eventId, eventId)
        )
      )
      .all()
      .map((r) => ({
        guestId: r.guestId,
        type: r.type,
        read: r.readAt !== null,
      }));

    const hosts = db
      .selectDistinct({ id: schema.guests.id, name: schema.guests.name })
      .from(schema.sessionHosts)
      .innerJoin(
        schema.sessions,
        eq(schema.sessionHosts.sessionId, schema.sessions.id)
      )
      .innerJoin(
        schema.guests,
        eq(schema.sessionHosts.guestId, schema.guests.id)
      )
      .where(eq(schema.sessions.eventId, eventId))
      .all();

    return {
      event: eventIdentity,
      timezone,
      breakMinutes,
      breakPlacement,
      slotIncrementMinutes,
      meetingsEnabled,
      days,
      unavailability,
      locationDetails,
      members,
      locations,
      hosts,
      proposalHosts: proposalHostNames,
      proposals: proposalRows.map((p) => ({
        ...p,
        commentCount: proposalCommentCounts.get(p.id) ?? 0,
        hostIds: proposalHosts.get(p.id) ?? [],
      })),
      votes,
      sessions: sessionRows.map((s) => ({
        id: s.id,
        title: s.title,
        startTime: s.startTime,
        endTime: s.endTime,
        capacity: s.capacity,
        closed: s.closed,
        attendeeCount: s.attendeeCount,
        followUpSent: followedUp.has(s.id),
        commentCount: commentCounts.get(s.id) ?? 0,
        blocker: s.blocker,
        proposalId: s.proposalId,
        adminManaged: s.adminManaged,
        hostIds: sessionHosts.get(s.id) ?? [],
        locationIds: sessionLocations.get(s.id) ?? [],
      })),
      rsvps,
      commenterIds: [...proposalCommenters, ...sessionCommenters]
        .map((r) => r.id)
        .filter((id): id is string => id !== null),
      meetingSlotCounts: slotCounts,
      profiles,
      comments,
      emailSettings,
      pushGuestIds,
      notifications,
      meetingPoints,
      meetings,
    };
  }
}
