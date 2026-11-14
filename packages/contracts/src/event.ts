import { IDENTITY_MODES, READ_ACCESS } from "@schellingboard/domain/event";
import { EVENT_ICON_NAMES } from "@schellingboard/domain/event-icons";
import {
  BREAK_PLACEMENTS,
  SLOT_INCREMENT_OPTIONS,
} from "@schellingboard/domain/slots";
import { z } from "zod";

import { expectedVersion } from "./session";

export const STALE_EVENT_MESSAGE =
  "Someone changed this event while you edited it. Copy your edits somewhere safe: reloading the page discards them.";

const instant = z.iso.datetime({ offset: true });

export const eventSettingsBodySchema = z.object({
  name: z.string(),
  description: z.string().default(""),
  website: z.string().default(""),
  proposalHelp: z
    .string()
    .optional()
    .describe(
      "Markdown help for people who don't know what to propose; empty restores the default. Omitted: unchanged on edit, default on create"
    ),
  timezone: z
    .string()
    .default("UTC")
    .describe("IANA time zone the event's times are shown in"),
  maxSessionDuration: z.number().int().describe("Minutes"),
  breakMinutes: z.number().int().describe("Break between sessions, in minutes"),
  breakPlacement: z
    .enum(BREAK_PLACEMENTS)
    .optional()
    .describe(
      "Whether a slot's break comes before or after the session booked into it. Omitted: unchanged on edit, before on create"
    ),
  slotIncrementMinutes: z
    .number()
    .int()
    .describe(`One of ${SLOT_INCREMENT_OPTIONS.join(", ")}`),
  rsvpCapacityHardLimit: z.boolean().default(false),
  icon: z.enum(EVENT_ICON_NAMES).nullable().optional(),
  proxyJoins: z
    .boolean()
    .optional()
    .describe(
      "People who sign in through the proxy join this event. Omitted: unchanged on edit, off on create"
    ),
  identityMode: z
    .enum(IDENTITY_MODES)
    .optional()
    .describe(
      "open: picking a name is enough to act; verified: a checked login is needed. Omitted: unchanged on edit, verified on create"
    ),
  readAccess: z
    .enum(READ_ACCESS)
    .optional()
    .describe(
      "public: anyone reads the program; link: only holders of the event link; participants: only signed-in members. People are for insiders in every case. participants cannot go with open identity. Omitted: unchanged on edit, public on create"
    ),
});

const phaseDate = instant.nullable().describe("null clears it");

export const eventPhasesBodySchema = z.object({
  proposalPhaseStart: phaseDate,
  proposalPhaseEnd: phaseDate,
  votingPhaseStart: phaseDate,
  votingPhaseEnd: phaseDate,
  schedulingPhaseStart: phaseDate,
  schedulingPhaseEnd: phaseDate,
});

export const eventViewSchema = z
  .object({
    id: z.string(),
    slug: z.string(),
    name: z.string(),
    description: z.string(),
    website: z.string(),
    proposalHelp: z.string().describe("Empty means the default text applies"),
    timezone: z.string(),
    maxSessionDuration: z.number().int(),
    breakMinutes: z.number().int(),
    breakPlacement: z.enum(BREAK_PLACEMENTS),
    slotIncrementMinutes: z.number().int(),
    rsvpCapacityHardLimit: z.boolean(),
    icon: z.string().nullable(),
    proxyJoins: z.boolean(),
    identityMode: z.enum(IDENTITY_MODES),
    readAccess: z.enum(READ_ACCESS),
    meetingsEnabled: z.boolean(),
    maxOpenMeetingRequests: z.number().int(),
    firstDayStart: instant.nullable(),
    lastDayStart: instant.nullable(),
    ...eventPhasesBodySchema.shape,
    version: z.number().int(),
  })
  .meta({ id: "Event" });

export const adminEventViewSchema = eventViewSchema
  .extend({
    linkToken: z.string().describe("Secret in the event link"),
    kioskToken: z
      .string()
      .describe("Secret in the kiosk link, which reads the program only"),
  })
  .meta({ id: "AdminEvent" });

export const eventDeletionPreviewSchema = z
  .object({
    days: z.number().int(),
    sessions: z.number().int(),
    proposals: z.number().int(),
    members: z.number().int(),
    membersDeleted: z
      .number()
      .int()
      .describe("Members in no other event and not site admins: deleted too"),
    locationsDeleted: z
      .number()
      .int()
      .describe("Locations no other event uses, deleted unless kept"),
  })
  .meta({ id: "EventDeletionPreview" });

export const rotateLinkBodySchema = z.object({
  kind: z
    .enum(["link", "kiosk"])
    .describe("link: the event link; kiosk: the program-only kiosk link"),
});

export const eventUpdateBodySchema = eventSettingsBodySchema.extend({
  expectedVersion,
});

export const eventPhasesUpdateBodySchema = eventPhasesBodySchema.extend({
  expectedVersion,
});

const listedEventSchema = eventViewSchema
  .extend({
    access: z
      .enum(["program", "insider"])
      .describe(
        "What the viewer reads of this event: the program only, or the people too"
      ),
  })
  .meta({ id: "ListedEvent" });

export const eventListSchema = z.object({
  events: z.array(listedEventSchema),
  now: instant.describe("The server's clock, the dev fake clock included"),
});

export const dayBodySchema = z.object({
  start: instant,
  end: instant,
  startBookings: instant.describe("When sessions may start"),
  endBookings: instant.describe("When sessions must end"),
});

export const dayUpdateBodySchema = dayBodySchema.extend({ expectedVersion });

export const dayViewSchema = dayBodySchema.extend({
  id: z.string(),
  eventId: z.string(),
  version: z.number().int(),
});

const timeOfDay = z
  .string()
  .regex(/^\d{2}:\d{2}$/)
  .describe("HH:mm in the event's time zone, on the moment's day");

export const momentBodySchema = z.object({
  title: z.string().max(100),
  description: z.string().max(200).default(""),
  startTime: timeOfDay,
  endTime: timeOfDay,
});

export const momentCreateBodySchema = momentBodySchema.extend({
  dayIds: z
    .array(z.string())
    .describe("One moment is made on each of these days"),
});

export const momentViewSchema = z.object({
  id: z.string(),
  dayId: z.string(),
  title: z.string(),
  description: z.string(),
  start: instant,
  end: instant,
});

export const eventDetailSchema = z.object({
  event: eventViewSchema,
  days: z.array(dayViewSchema),
  moments: z.array(momentViewSchema),
});
