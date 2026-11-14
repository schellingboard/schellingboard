import type { StoredEvent } from "@schellingboard/domain/event";
import type { Context } from "hono";
import { createMiddleware } from "hono/factory";

import { getRepositories } from "@/db/container";

import type { ApiEnv } from "./actor";
import { type EventAccess, eventAccessOf } from "./event-access";
import { problemResponse } from "./problem";

type Tier = Exclude<EventAccess, "none">;
type Match = RegExpMatchArray;
type Query = URLSearchParams;

/** The events a path is about; undefined when what it names does not exist. */
type Scope = (
  m: Match,
  q: Query,
  body?: () => Promise<unknown>
) => Promise<StoredEvent[] | undefined>;

const eventById = async (id: string | null) => {
  const event = id ? await getRepositories().events.findById(id) : undefined;
  return event ? [event] : undefined;
};
const eventBySlug = async (slug: string) => {
  const event = await getRepositories().events.findBySlug(slug);
  return event ? [event] : undefined;
};
const ofSession: Scope = async (m) =>
  eventById((await getRepositories().sessions.findById(m[1]))?.eventId ?? null);
const ofProposal: Scope = async (m) =>
  eventById(
    (await getRepositories().sessionProposals.findById(m[1]))?.eventId ?? null
  );
const ofQuery: Scope = (_m, q) => eventById(q.get("eventId"));
const ofGuest: Scope = async (m) => {
  const { guests, events } = getRepositories();
  if (!(await guests.findById(m[1]))) return undefined;
  const ids = new Set(await guests.listShownEventIds(m[1]));
  return (await events.list()).filter((e) => ids.has(e.id));
};
const allEvents: Scope = () => getRepositories().events.list();

// The program is for anyone the read setting lets in; people (profiles,
// contacts, RSVP lists, comments, who is free) are for insiders (ADR 0022).
const RULES: {
  path: RegExp;
  tier: Tier;
  scope: Scope;
  self?: boolean;
}[] = [
  {
    path: /^\/events\/([^/]+)\/(?:snapshot|feed)$/,
    tier: "program",
    scope: (m) => eventBySlug(m[1]),
  },
  {
    path: /^\/events\/([^/]+)$/,
    tier: "program",
    scope: (m) => eventById(m[1]),
  },
  { path: /^\/sessions$/, tier: "program", scope: ofQuery },
  { path: /^\/sessions\/([^/]+)$/, tier: "program", scope: ofSession },
  { path: /^\/proposals$/, tier: "program", scope: ofQuery },
  { path: /^\/proposals\/([^/]+)$/, tier: "program", scope: ofProposal },
  {
    path: /^\/sessions\/([^/]+)\/(?:rsvps|comments)$/,
    tier: "insider",
    scope: ofSession,
  },
  {
    path: /^\/proposals\/([^/]+)\/comments$/,
    tier: "insider",
    scope: ofProposal,
  },
  {
    path: /^\/events\/([^/]+)\/people(?:\/[^/]+(?:\/(?:activity|comments))?)?$/,
    tier: "insider",
    scope: (m) => eventBySlug(m[1]),
  },
  { path: /^\/guests$/, tier: "insider", scope: ofQuery },
  {
    path: /^\/(?:meeting-candidates|host-clashes)$/,
    tier: "insider",
    scope: ofQuery,
  },
  {
    path: /^\/attendees$/,
    tier: "insider",
    scope: allEvents,
  },
  {
    path: /^\/guests\/([^/]+)(?:\/(?:activity|votes))?$/,
    tier: "insider",
    scope: ofGuest,
    self: true,
  },
];

const eventOfBody =
  (field: "eventId" | "dayId"): Scope =>
  async (_m, _q, body) => {
    const parsed = (await body?.()) as Record<string, unknown> | null;
    const id = parsed?.[field];
    if (typeof id !== "string") return undefined;
    if (field === "eventId") return eventById(id);
    return eventById(
      (await getRepositories().days.findById(id))?.eventId ?? null
    );
  };
const ofComment: Scope = async (m) => {
  const {
    sessionComments,
    proposalComments,
    profileComments,
    sessions,
    sessionProposals,
  } = getRepositories();
  const sessionId = await sessionComments.findSubjectId(m[1]);
  if (sessionId)
    return eventById((await sessions.findById(sessionId))?.eventId ?? null);
  const proposalId = await proposalComments.findSubjectId(m[1]);
  if (proposalId)
    return eventById(
      (await sessionProposals.findById(proposalId))?.eventId ?? null
    );
  return eventById((await profileComments.eventOf(m[1])) ?? null);
};
const ofMeeting: Scope = async (m) =>
  eventById((await getRepositories().meetings.findById(m[1]))?.eventId ?? null);

// Writes never reach an event the viewer is not an insider of: the write use
// cases check membership, but a name picked on an open event is not proof.
const WRITE_RULES: { path: RegExp; scope: Scope }[] = [
  { path: /^\/sessions$/, scope: eventOfBody("dayId") },
  { path: /^\/sessions\/([^/]+)(?:\/.*)?$/, scope: ofSession },
  { path: /^\/proposals$/, scope: eventOfBody("eventId") },
  { path: /^\/proposals\/([^/]+)(?:\/.*)?$/, scope: ofProposal },
  { path: /^\/comments\/([^/]+)(?:\/like)?$/, scope: ofComment },
  { path: /^\/meetings$/, scope: eventOfBody("eventId") },
  { path: /^\/meetings\/([^/]+)\/.*$/, scope: ofMeeting },
  { path: /^\/meeting-availability$/, scope: eventOfBody("eventId") },
  {
    path: /^\/guests\/[^/]+\/open-up-requests$/,
    scope: eventOfBody("eventId"),
  },
  {
    path: /^\/events\/([^/]+)\/people\/[^/]+\/comments$/,
    scope: (m) => eventBySlug(m[1]),
  },
];

const REFUSAL = {
  none: { status: 403, code: "event.noAccess" },
  program: { status: 403, code: "event.peopleHidden" },
} as const;

async function refusalFor(
  c: Context<ApiEnv>,
  scope: StoredEvent[] | undefined,
  tier: Tier
) {
  if (!scope || (scope.length === 0 && c.var.actor.admin)) return null;
  const accessOf = eventAccessOf(c.req.raw);
  let best: EventAccess = "none";
  for (const event of scope) {
    const access = await accessOf(event);
    if (access === "insider" || (access === "program" && best === "none"))
      best = access;
  }
  if (best === "insider" || (best === "program" && tier === "program"))
    return null;
  return problemResponse(REFUSAL[best]);
}

/** Turns away what the viewer's event access does not cover (ADR 0022). */
export const eventGate = createMiddleware<ApiEnv>(async (c, next) => {
  const path = c.req.path.replace(/^\/api\/v1/, "");
  if (c.req.method !== "GET" && c.req.method !== "HEAD") {
    for (const rule of WRITE_RULES) {
      const m = path.match(rule.path);
      if (!m) continue;
      const body = () =>
        c.req.raw
          .clone()
          .json()
          .catch(() => null) as Promise<unknown>;
      const refusal = await refusalFor(
        c,
        await rule.scope(m, new URL(c.req.url).searchParams, body),
        "insider"
      );
      return refusal ?? next();
    }
    return next();
  }
  const url = new URL(c.req.url);
  for (const rule of RULES) {
    const m = path.match(rule.path);
    if (!m) continue;
    if (rule.self && c.var.actor.guest?.id === m[1]) return next();
    const refusal = await refusalFor(
      c,
      await rule.scope(m, url.searchParams),
      rule.tier
    );
    return refusal ?? next();
  }
  return next();
});
