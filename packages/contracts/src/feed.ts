import { z } from "zod";

import { dayViewSchema, eventViewSchema, momentViewSchema } from "./event";
import { eventLabelViewSchema } from "./event-label";
import { unavailabilityViewSchema } from "./location";
import { meetingPointSchema, meetingSchema } from "./meeting";
import { snapshotProposalSchema } from "./proposal";
import { rsvpViewSchema } from "./rsvp";
import { sessionMarkSchema } from "./session-mark";
import {
  snapshotGuestSchema,
  snapshotLocationSchema,
  snapshotSessionSchema,
} from "./snapshot";
import { ownVoteSchema } from "./vote";

const common = {
  seq: z.number().int(),
  commandKey: z
    .string()
    .nullable()
    .describe("The Idempotency-Key of your own request that made it"),
};

export const feedMessageSchema = z
  .discriminatedUnion("type", [
    z.object({
      ...common,
      type: z.literal("event.changed"),
      event: eventViewSchema,
    }),
    z.object({ ...common, type: z.literal("event.deleted") }),
    z.object({
      ...common,
      type: z.literal("day.created"),
      day: dayViewSchema,
    }),
    z.object({
      ...common,
      type: z.literal("day.changed"),
      day: dayViewSchema,
    }),
    z.object({
      ...common,
      type: z.literal("day.deleted"),
      dayId: z.string(),
    }),
    z.object({
      ...common,
      type: z.literal("moment.changed"),
      moment: momentViewSchema,
    }),
    z.object({
      ...common,
      type: z.literal("moment.deleted"),
      momentId: z.string(),
    }),
    z.object({
      ...common,
      type: z.literal("location.changed"),
      location: snapshotLocationSchema,
    }),
    z.object({
      ...common,
      type: z.literal("location.removed"),
      locationId: z.string(),
    }),
    z.object({
      ...common,
      type: z.literal("unavailability.added"),
      period: unavailabilityViewSchema,
    }),
    z.object({
      ...common,
      type: z.literal("unavailability.removed"),
      periodId: z.string(),
    }),
    z.object({
      ...common,
      type: z.literal("guest.changed"),
      guest: snapshotGuestSchema,
    }),
    z.object({
      ...common,
      type: z.literal("guest.removed"),
      guestId: z.string(),
    }),
    z.object({
      ...common,
      type: z.literal("label.changed"),
      label: eventLabelViewSchema,
    }),
    z.object({
      ...common,
      type: z.literal("label.deleted"),
      labelId: z.string(),
    }),
    z.object({
      ...common,
      type: z.literal("meetingPoint.changed"),
      meetingPoint: meetingPointSchema,
    }),
    z.object({
      ...common,
      type: z.literal("meetingPoint.removed"),
      meetingPointId: z.string(),
    }),
    z.object({
      ...common,
      type: z.literal("meeting.changed"),
      meeting: meetingSchema,
    }),
    z.object({
      ...common,
      type: z.literal("meeting.deleted"),
      meetingId: z.string(),
    }),
    z.object({
      ...common,
      type: z.literal("availability.changed"),
      slotStarts: z.array(z.iso.datetime({ offset: true })),
    }),
    z.object({
      ...common,
      type: z.literal("proposal.created"),
      proposal: snapshotProposalSchema,
    }),
    z.object({
      ...common,
      type: z.literal("proposal.changed"),
      proposal: snapshotProposalSchema,
    }),
    z.object({
      ...common,
      type: z.literal("proposal.deleted"),
      proposalId: z.string(),
    }),
    z.object({
      ...common,
      type: z.literal("session.created"),
      session: snapshotSessionSchema,
    }),
    z.object({
      ...common,
      type: z.literal("session.changed"),
      session: snapshotSessionSchema,
    }),
    z.object({
      ...common,
      type: z.literal("session.deleted"),
      sessionId: z.string(),
    }),
    z.object({
      ...common,
      type: z.literal("session.attendanceChanged"),
      sessionId: z.string(),
      numRsvps: z.number().int(),
    }),
    z.object({
      ...common,
      type: z.literal("rsvp.added"),
      rsvp: rsvpViewSchema,
    }),
    z.object({
      ...common,
      type: z.literal("rsvp.removed"),
      sessionId: z.string(),
      guestId: z.string(),
    }),
    z.object({
      ...common,
      type: z.literal("mark.set"),
      mark: sessionMarkSchema,
    }),
    z.object({
      ...common,
      type: z.literal("mark.cleared"),
      sessionId: z.string(),
    }),
    z.object({
      ...common,
      type: z.literal("vote.cast"),
      vote: ownVoteSchema,
    }),
    z.object({
      ...common,
      type: z.literal("vote.withdrawn"),
      proposalId: z.string(),
    }),
  ])
  .meta({ id: "FeedMessage" });

export type FeedMessage = z.infer<typeof feedMessageSchema>;

// The server ends each stream on purpose and tells the browser to reconnect
// after 1 s (`retry:`); that gap must not flash "Reconnecting…".
export const RECONNECT_GRACE_MS = 2_000;
