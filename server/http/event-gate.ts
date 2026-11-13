import type { StoredEvent } from "@schellingboard/domain/event";
import { createMiddleware } from "hono/factory";

import { getRepositories } from "@/db/container";

import type { ApiEnv } from "./actor";
import { type EventAccess, eventAccessOf } from "./event-access";
import { problemResponse } from "./problem";

type Tier = Exclude<EventAccess, "none">;
type Match = RegExpMatchArray;
type Query = URLSearchParams;

/** The events a path is about; undefined when what it names does not exist. */
type Scope = (m: Match, q: Query) => Promise<StoredEvent[] | undefined>;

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

const REFUSAL = {
  none: { status: 403, code: "event.noAccess" },
  program: { status: 403, code: "event.peopleHidden" },
} as const;

/** Turns away reads the viewer's event access does not cover (ADR 0022). */
export const eventGate = createMiddleware<ApiEnv>(async (c, next) => {
  if (c.req.method !== "GET" && c.req.method !== "HEAD") return next();
  const url = new URL(c.req.url);
  const path = c.req.path.replace(/^\/api\/v1/, "");
  for (const rule of RULES) {
    const m = path.match(rule.path);
    if (!m) continue;
    if (rule.self && c.var.actor.guest?.id === m[1]) return next();
    const scope = await rule.scope(m, url.searchParams);
    if (!scope || (scope.length === 0 && c.var.actor.admin)) return next();
    const accessOf = eventAccessOf(c.req.raw);
    let best: EventAccess = "none";
    for (const event of scope) {
      const access = await accessOf(event);
      if (access === "insider" || (access === "program" && best === "none"))
        best = access;
    }
    if (best === "insider" || (best === "program" && rule.tier === "program"))
      return next();
    return problemResponse(REFUSAL[best]);
  }
  return next();
});
