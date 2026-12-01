import { usernameSchema } from "@schellingboard/contracts/auth";
import { eventSettingsBodySchema } from "@schellingboard/contracts/event";
import { LOCATION_COLOR_NAMES } from "@schellingboard/domain/location-colors";
import { z } from "zod";

import { normalizeWebsiteUrl } from "@/utils/utils";

const text = z.string().trim();
const name = text.min(1, { message: "Name is required" });
const key = z.string().regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/, {
  message: "Use letters, digits, dashes and underscores in a key",
});
const instant = z.iso
  .datetime({ offset: true })
  .transform((value) => new Date(value));
const phaseDate = instant.optional();

const { icon, identityMode, readAccess } = eventSettingsBodySchema.shape;

// A phase date left out is cleared, unlike every other field.
const phases = z
  .strictObject({
    proposalPhaseStart: phaseDate,
    proposalPhaseEnd: phaseDate,
    votingPhaseStart: phaseDate,
    votingPhaseEnd: phaseDate,
    schedulingPhaseStart: phaseDate,
    schedulingPhaseEnd: phaseDate,
  })
  .transform((dates) => ({
    proposalPhaseStart: dates.proposalPhaseStart,
    proposalPhaseEnd: dates.proposalPhaseEnd,
    votingPhaseStart: dates.votingPhaseStart,
    votingPhaseEnd: dates.votingPhaseEnd,
    schedulingPhaseStart: dates.schedulingPhaseStart,
    schedulingPhaseEnd: dates.schedulingPhaseEnd,
  }));

const day = z.strictObject({
  start: instant,
  end: instant,
  startBookings: instant.optional(),
  endBookings: instant.optional(),
});

const event = z.strictObject({
  name,
  description: text.optional(),
  website: text.transform(normalizeWebsiteUrl).optional(),
  proposalHelp: text.optional(),
  timezone: text.min(1).optional(),
  maxSessionDuration: z.int().optional(),
  breakMinutes: z.int().optional(),
  slotIncrementMinutes: z.int().optional(),
  rsvpCapacityHardLimit: z.boolean().optional(),
  icon: z.preprocess((value) => (value === "" ? null : value), icon),
  identityMode,
  readAccess,
  phases: phases.optional(),
  meetings: z
    .strictObject({
      enabled: z.boolean().optional(),
      maxOpenRequests: z.int().optional(),
    })
    .default({}),
  locations: z.array(key).default([]),
  days: z.record(key, day).default({}),
});

const location = z.strictObject({
  name,
  description: text.optional(),
  areaDescription: text.optional(),
  capacity: z.int().min(0).optional(),
  color: z.enum(LOCATION_COLOR_NAMES).optional(),
  bookable: z.boolean().optional(),
  order: z.int().default(0),
});

const person = z.strictObject({
  name,
  email: text
    .transform((value) => value || null)
    .pipe(z.email({ pattern: /^\S+@\S+\.\S+$/ }).nullable())
    .optional(),
  username: usernameSchema.optional(),
  initialPasswordFile: text.min(1).optional(),
  siteAdmin: z.boolean().optional(),
  events: z.array(z.string()).default([]),
});

const declaredConfigSchema = z
  .strictObject({
    site: z
      .strictObject({ title: text.min(1), description: text })
      .partial()
      .default({}),
    locations: z.record(key, location).default({}),
    events: z.record(z.string().min(1), event).default({}),
    people: z.record(key, person).default({}),
  })
  .superRefine(({ locations, events, people }, ctx) => {
    const refuse = (path: string[], message: string) =>
      ctx.addIssue({ code: "custom", path, message });
    for (const [slug, { locations: used }] of Object.entries(events))
      for (const id of used)
        if (!Object.hasOwn(locations, id))
          refuse(["events", slug, "locations"], `No location "${id}"`);
    const emails = new Set<string>();
    for (const [id, { email, events: joined }] of Object.entries(people)) {
      for (const slug of joined)
        if (!Object.hasOwn(events, slug))
          refuse(["people", id, "events"], `No event "${slug}"`);
      if (!email) continue;
      if (emails.has(email.toLowerCase()))
        refuse(["people", id, "email"], "Someone else has this email");
      emails.add(email.toLowerCase());
    }
  });

export type DeclaredConfig = z.infer<typeof declaredConfigSchema>;

export class DeclaredConfigError extends Error {}

const isObject = (value: unknown): value is object =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function merge(base: unknown, over: unknown): unknown {
  if (!isObject(base) || !isObject(over)) return over;
  const merged = new Map<string, unknown>(Object.entries(base));
  for (const [key, value] of Object.entries(over))
    merged.set(key, merge(merged.get(key), value));
  return Object.fromEntries(merged);
}

/** Objects of later files are merged into earlier ones; all else replaces. */
export function parseDeclaredConfig(sources: unknown[]): DeclaredConfig {
  const parsed = declaredConfigSchema.safeParse(
    sources.reduce<unknown>(merge, {})
  );
  if (parsed.success) return parsed.data;
  throw new DeclaredConfigError(
    parsed.error.issues
      .map((issue) => `${issue.path.join(".") || "config"}: ${issue.message}`)
      .join("\n")
  );
}
