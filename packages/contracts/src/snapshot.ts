import { z } from "zod";

import { dayViewSchema, eventViewSchema, momentViewSchema } from "./event";
import { eventLabelViewSchema } from "./event-label";
import { locationViewSchema, unavailabilityViewSchema } from "./location";
import { meetingPointSchema, meetingSchema } from "./meeting";
import { snapshotProposalSchema } from "./proposal";
import { rsvpViewSchema } from "./rsvp";
import { sessionViewSchema } from "./session";
import { sessionMarkSchema } from "./session-mark";
import { ownVoteSchema } from "./vote";

const instant = z.iso.datetime({ offset: true });

export const snapshotSessionSchema = sessionViewSchema
  .omit({ hosts: true, locations: true, numRsvps: true })
  .extend({ hostIds: z.array(z.string()), locationIds: z.array(z.string()) })
  .meta({ id: "SnapshotSession" });

export const snapshotLocationSchema = locationViewSchema
  .omit({ eventIds: true, sessionCount: true })
  .meta({ id: "SnapshotLocation" });

export const eventGuestSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    avatarUrl: z.string().nullable(),
    aboutMe: z.string().nullable(),
    authProtected: z.boolean(),
    profileVersion: z.number().int(),
  })
  .meta({ id: "EventGuest" });

export const snapshotGuestSchema = eventGuestSchema
  .extend({ member: z.boolean().describe("false for a host who is not one") })
  .meta({ id: "SnapshotGuest" });

export const snapshotSchema = z
  .object({
    seq: z.number().int().describe("Resume the feed after this"),
    now: instant.describe("The server's clock, the dev fake clock included"),
    event: eventViewSchema,
    days: z.array(dayViewSchema),
    moments: z.array(momentViewSchema),
    locations: z.array(snapshotLocationSchema),
    unavailability: z.array(unavailabilityViewSchema),
    guests: z.array(snapshotGuestSchema).describe("Members and session hosts"),
    labels: z
      .array(eventLabelViewSchema)
      .describe("The event's labels and who wears them; empty without people"),
    sessions: z.array(snapshotSessionSchema),
    counts: z.record(z.string(), z.number().int()).describe("RSVPs by session"),
    proposals: z
      .array(snapshotProposalSchema)
      .describe(
        "Fields every viewer sees; the tally and the vote breakdown are not here"
      ),
    meetingPoints: z.array(meetingPointSchema),
    me: z
      .object({
        guestId: z.string(),
        rsvps: z.array(rsvpViewSchema),
        marks: z
          .array(sessionMarkSchema)
          .describe("Private bookmarks and hidden sessions"),
        votes: z.array(ownVoteSchema),
        meetings: z.array(meetingSchema),
        meetingGuests: z
          .array(eventGuestSchema)
          .describe("The other party of each own meeting"),
        availability: z.array(instant),
      })
      .nullable(),
  })
  .meta({ id: "Snapshot" });

export type Snapshot = z.infer<typeof snapshotSchema>;
