import {
  CONTACT_TYPES,
  type EmailSettings,
  MAX_CONTACTS,
  MAX_LANGUAGES,
} from "@schellingboard/domain/guest";
import { LOCALES } from "@schellingboard/domain/locales";
import { z } from "zod";

import { usernameSchema } from "./auth";
import { pageSchema } from "./cursor-page";
import { expectedVersion } from "./session";

export const emailSettingsSchema = z.object({
  rsvpChange: z.boolean(),
  hostChange: z.boolean(),
  cohostAdd: z.boolean(),
  proposalJoin: z.boolean(),
  proposalComment: z.boolean(),
  sessionComment: z.boolean(),
  profileComment: z.boolean(),
  commentThread: z.boolean(),
  meetingRequest: z.boolean(),
  meetingResponse: z.boolean(),
  sessionHeadsUp: z.boolean(),
  attendeeCountReminder: z.boolean(),
} satisfies Record<keyof EmailSettings, z.ZodBoolean>);

export const localeBodySchema = z.object({
  locale: z
    .enum(LOCALES)
    .nullable()
    .describe("A language of the app; null follows the browser"),
});

// Length caps are sanity limits only a malicious user would hit.
const promptEntrySchema = z.object({
  prompt: z.string().trim().min(1).max(100),
  answer: z.string().trim().max(500, {
    message: "Keep prompt answers under 500 characters",
  }),
});

const contactEntrySchema = z
  .object({
    type: z.enum(CONTACT_TYPES),
    label: z
      .string()
      .trim()
      .max(40, { message: "Keep contact labels under 40 characters" })
      .optional(),
    value: z.string().trim().max(200, {
      message: "Keep contact entries under 200 characters",
    }),
  })
  .refine((c) => c.type !== "other" || c.value === "" || !!c.label, {
    message: "Give this contact a label",
    path: ["label"],
  });

// The edit form pre-seeds rows the attendee may leave blank, so blank
// entries are dropped rather than rejected; an empty list is stored as null.
function dropBlank<T>(isBlank: (entry: T) => boolean) {
  return (entries: T[] | null): T[] | null => {
    const filled = (entries ?? []).filter((entry) => !isBlank(entry));
    return filled.length > 0 ? filled : null;
  };
}

export const profileSchema = z.object({
  name: z.string().trim().min(1, { message: "Name is required" }),
  aboutMe: z.string().trim().nullable().optional().default(null),
  avatar: z.instanceof(Blob).nullable().optional(),
  pronouns: z.string().trim().nullable().optional().default(null),
  basedIn: z
    .string()
    .trim()
    .max(100, { message: "Keep this under 100 characters" })
    .nullable()
    .optional()
    .default(null)
    .transform((value) => value || null),
  prompts: z
    .array(promptEntrySchema)
    .nullable()
    .optional()
    .default(null)
    .transform(dropBlank((p) => p.answer === ""))
    // The UI never repeats a prompt, but the profile page keys sections by
    // prompt text, so a crafted payload must not produce duplicates.
    .transform((ps) => {
      if (!ps) return ps;
      const seen = new Set<string>();
      return ps.filter((p) => {
        if (seen.has(p.prompt)) return false;
        seen.add(p.prompt);
        return true;
      });
    })
    // The UI can't produce more than the prompt pool; this only stops abuse.
    .refine((ps) => (ps?.length ?? 0) <= 100, {
      message: "At most 100 prompts",
    }),
  languages: z
    .array(
      z.string().trim().max(50, {
        message: "Keep language names under 50 characters",
      })
    )
    .nullable()
    .optional()
    .default(null)
    .transform(dropBlank((l) => l === ""))
    .refine((ls) => (ls?.length ?? 0) <= MAX_LANGUAGES, {
      message: `At most ${MAX_LANGUAGES} languages`,
    }),
  contacts: z
    .array(contactEntrySchema)
    .nullable()
    .optional()
    .default(null)
    .transform(dropBlank((c) => c.value === ""))
    // The form keeps a label in state even after the type is switched away
    // from "other"; only "other" contacts actually use one.
    .transform(
      (cs) =>
        cs &&
        cs.map((c) =>
          c.type === "other" ? c : { type: c.type, value: c.value }
        )
    )
    .refine((cs) => (cs?.length ?? 0) <= MAX_CONTACTS, {
      message: `At most ${MAX_CONTACTS} contacts`,
    }),
});

// Blank means no email: a site that sends none has guests without one.
const optionalEmail = z
  .string()
  .trim()
  .nullish()
  .transform((value) => value || null)
  .pipe(z.email({ pattern: /^\S+@\S+\.\S+$/ }).nullable());

export const isEmail = (value: string) =>
  z.email({ pattern: /^\S+@\S+\.\S+$/ }).safeParse(value).success;

export const MAX_NAME_LENGTH = 100;

const eventIdsField = z
  .array(z.string())
  .optional()
  .describe(
    "The events the guest belongs to. On an edit it replaces the guest's events; omit it to keep them"
  );

export const createGuestSchema = z.object({
  eventIds: eventIdsField,
  email: optionalEmail,
  name: z.string().trim().min(1, { message: "Name is required" }),
  username: z.preprocess(
    (value) => (typeof value === "string" && !value.trim() ? null : value),
    usernameSchema.nullish()
  ),
});

export const updateGuestSchema = createGuestSchema.extend({
  id: z.string().nonempty(),
  expectedVersion,
});

export const confirmNameBodySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Name is required" })
    .max(MAX_NAME_LENGTH),
});

export const profileBodySchema = profileSchema
  .omit({ avatar: true })
  .extend({ expectedVersion });

const nullableList = <T extends z.ZodType>(item: T) => z.array(item).nullable();

// What other people may see on a profile: never the email or
// the email settings, which are the guest's own.
export const publicProfileSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    aboutMe: z.string().nullable(),
    avatarUrl: z.string().nullable(),
    pronouns: z.string().nullable(),
    basedIn: z.string().nullable(),
    prompts: nullableList(z.object({ prompt: z.string(), answer: z.string() })),
    languages: nullableList(z.string()),
    contacts: nullableList(
      z.object({
        type: z.enum(CONTACT_TYPES),
        label: z.string().optional(),
        value: z.string(),
      })
    ),
    profileUpdatedAt: z.iso.datetime({ offset: true }).nullable(),
    version: z.number().int(),
  })
  .meta({ id: "PublicProfile" });

// A directory entry: the public profile plus what the list filters on.
export const attendeeViewSchema = publicProfileSchema
  .extend({
    isHost: z.boolean().describe("Hosts a session at any event"),
    openToMeetings: z
      .boolean()
      .describe("Can be asked for a 1-on-1 at some event"),
    authProtected: z
      .boolean()
      .describe("Taking this name asks for a password or an emailed code"),
  })
  .meta({ id: "Attendee" });

export const attendeeListSchema = pageSchema(attendeeViewSchema);

const activityItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  eventSlug: z.string().describe("The address segment of the item's event"),
});

export const profileActivitySchema = z
  .object({
    hosting: z.array(activityItemSchema).describe("Sessions, at any event"),
    proposals: z.array(activityItemSchema).describe("Proposals, at any event"),
  })
  .meta({ id: "ProfileActivity" });

export const adminGuestBodySchema = z.object({
  eventIds: eventIdsField,
  name: z.string(),
  email: z
    .string()
    .nullish()
    .describe("Omit, null or blank for a guest without an email"),
  username: z
    .string()
    .nullish()
    .describe(
      "The sign-in name, unique; null clears it, and an edit that omits it keeps it"
    ),
});

export const adminGuestUpdateBodySchema = adminGuestBodySchema.extend({
  expectedVersion,
});

// What an organizer sees of a guest: never the password hash.
export const adminGuestViewSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    email: z.string().nullable(),
    username: z.string().nullable(),
    authProtected: z.boolean(),
    siteAdmin: z.boolean(),
    hasPassword: z.boolean(),
    eventIds: z.array(z.string()),
    version: z.number().int(),
  })
  .meta({ id: "AdminGuest" });

export const adminGuestListSchema = pageSchema(adminGuestViewSchema);

export const eventGuestsBodySchema = z.object({
  guestIds: z.array(z.string()),
});

export const guestImportBodySchema = z.object({
  csv: z
    .string()
    .describe(
      "A header row naming `name` and `email` columns, then one guest per row; a blank email is a guest without one"
    ),
  eventIds: z.array(z.string()),
});

export const guestImportResultSchema = z.object({
  created: z.number().int(),
  existing: z
    .number()
    .int()
    .describe(
      "Rows matching a guest by email, or by exact name when blank, left unchanged but assigned"
    ),
});

export const siteAdminBodySchema = z.object({
  siteAdmin: z.boolean(),
  resetPassword: z
    .boolean()
    .optional()
    .describe(
      "While granting the role to someone not yet a site admin: removes the password and ends the guest's sessions, so only a password link or an emailed code lets them in"
    ),
});

export const passwordLinkViewSchema = z.object({
  token: z
    .string()
    .describe(
      "Shown once; put it in `/auth/reset?guest={id}&token={token}`. Works once, for 24 hours, and ends the earlier link."
    ),
});

export const joinLinkViewSchema = z.object({
  token: z
    .string()
    .describe("Shown once; put it in `/join/{token}`. Ends the earlier link."),
});

export const mailJoinLinksBodySchema = z.object({
  guestIds: z
    .array(z.string())
    .optional()
    .describe("Omit to mail every guest of the event"),
});

export const mailJoinLinksResultSchema = z.object({
  sent: z.number().int(),
  withoutEmail: z.number().int(),
  failed: z.number().int(),
});

const accountItemSchema = z.object({
  title: z.string(),
  eventName: z.string(),
});

export const accountDeletionPreviewSchema = z
  .object({
    sessions: z
      .array(accountItemSchema)
      .describe("Sessions the person hosts alone: deleted"),
    proposals: z
      .array(accountItemSchema)
      .describe("Proposals the person hosts alone: deleted"),
    leftSessions: z
      .array(accountItemSchema)
      .describe("Sessions with other hosts: they keep them"),
    leftProposals: z
      .array(accountItemSchema)
      .describe("Proposals with other hosts: they keep them"),
    comments: z.number().int(),
    meetings: z.number().int(),
  })
  .meta({ id: "AccountDeletionPreview" });
