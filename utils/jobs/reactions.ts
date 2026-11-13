import type { Actor, RecordedChange } from "@schellingboard/domain/change";

import { getRepositories } from "@/db/container";
import {
  notifyCohostsAdded,
  notifyMeetingNudgeAnswered,
  notifyMeetingNudged,
  notifyMeetingOutcome,
  notifyMeetingRequested,
  notifyProfileCommented,
  notifyProposalCommented,
  notifyProposalJoined,
  notifySessionChanged,
  notifySessionCommented,
  notifySessionDeleted,
  notifySessionLostHost,
} from "@/utils/notifications";

import { CHANGE_NOTIFICATIONS, type Job, PRUNE_CHANGES } from "./job";

const BATCH = 50;
const RETENTION_MS = 7 * 24 * 60 * 60 * 1000;

// The cursor advances after each change, so a crash repeats that one change;
// a failed email is the deliveries job's to retry.
function reaction(
  name: string,
  handle: (change: RecordedChange) => Promise<void>
): Job {
  return {
    name,
    run: async () => {
      const { changes, jobs } = getRepositories();
      const batch = await changes.listAfter(await jobs.cursor(name), BATCH);
      for (const change of batch) {
        await handle(change);
        await jobs.setCursor(name, change.seq);
      }
      return batch.length;
    },
  };
}

function guestId(actor: Actor): string | null {
  return actor.type === "guest" ? actor.id : null;
}

export const changeNotifications = reaction(
  CHANGE_NOTIFICATIONS,
  async (change) => {
    const changedById = guestId(change.actor);
    // Dated by the clock of whoever made the change, so the dev fake clock
    // reaches the notice (ADR 0004).
    const now = change.occurredAt;
    if (change.type === "session.cohostsAdded") {
      const session = await getRepositories().sessions.findById(
        change.subjectId
      );
      if (!session) return;
      await notifyCohostsAdded({
        session,
        addedIds: change.payload.hostIds,
        now,
      });
      return;
    }
    if (
      change.type === "meeting.requested" ||
      change.type === "meeting.answered"
    ) {
      const meeting = await getRepositories().meetings.findById(
        change.subjectId
      );
      if (!meeting) return;
      if (change.type === "meeting.requested") {
        if (meeting.status === "pending")
          await notifyMeetingRequested({ meeting, now });
      } else if (changedById)
        await notifyMeetingOutcome({
          meeting,
          outcome: change.payload.outcome,
          actorId: changedById,
          now,
        });
      return;
    }
    if (change.type === "meetingNudge.asked") {
      await notifyMeetingNudged({
        eventId: change.eventId!,
        askerId: change.payload.askerId,
        recipientId: change.payload.recipientId,
        now,
      });
      return;
    }
    if (change.type === "meetingNudge.answered") {
      await notifyMeetingNudgeAnswered({
        eventId: change.eventId!,
        recipientId: change.payload.recipientId,
        askerIds: change.payload.askerIds,
        now,
      });
      return;
    }
    if (change.type === "proposal.joined") {
      await notifyProposalJoined({
        proposalId: change.subjectId,
        joinerId: change.payload.joinerId,
        now,
      });
      return;
    }
    if (change.type === "comment.created") {
      const { subject, comment } = change.payload;
      if (subject.kind === "proposal")
        await notifyProposalCommented({ proposalId: subject.id, comment, now });
      else if (subject.kind === "session")
        await notifySessionCommented({ sessionId: subject.id, comment, now });
      else if (change.eventId)
        await notifyProfileCommented({
          profileId: subject.id,
          eventId: change.eventId,
          comment,
          now,
        });
      return;
    }
    if (change.type !== "session.changed" && change.type !== "session.deleted")
      return;
    if (change.type === "session.changed") {
      const { before, after } = change.payload;
      await notifySessionLostHost({ before, after, now });
    }
    const { cascade, tellAttendees } = change.payload;
    if (cascade && !tellAttendees) return;
    if (change.type === "session.changed") {
      const { before, after } = change.payload;
      await notifySessionChanged({
        before,
        after,
        changedById,
        now,
      });
    } else {
      const { session, rsvpGuestIds } = change.payload;
      await notifySessionDeleted({
        session,
        rsvpGuestIds,
        changedById,
        now,
      });
    }
  }
);

export const REACTIONS = [changeNotifications];

// Long enough to answer "who moved this session", short enough not to keep
// guests' names around.
export const pruneChanges: Job = {
  name: PRUNE_CHANGES,
  run: async (now) => {
    const { changes, jobs } = getRepositories();
    const handled = Math.min(
      ...(await Promise.all(REACTIONS.map((r) => jobs.cursor(r.name))))
    );
    await changes.deleteUpTo(handled, new Date(now.getTime() - RETENTION_MS));
    return 0;
  },
};
