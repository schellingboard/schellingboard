import { timingSafeEqual } from "node:crypto";

import type { StoredEvent } from "@schellingboard/domain/event";
import { parse } from "hono/utils/cookie";

import { getRepositories } from "@/db/container";
import { actorOf } from "@/server/kernel/session-actor";

/** What a request may read of an event: nothing, the program, or the people too. */
export type EventAccess = "none" | "program" | "insider";

export const eventLinkCookieName = (
  eventId: string,
  kind: "link" | "kiosk" = "link"
) => (kind === "link" ? `event-${eventId}` : `event-kiosk-${eventId}`);

const matches = (given: string | undefined, token: string) => {
  if (given === undefined) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
};

/** Resolves access per event for one request; the actor and memberships load once. */
export function eventAccessOf(req: Request) {
  const cookies = parse(req.headers.get("cookie") ?? "");
  let who:
    | Promise<{
        admin: boolean;
        guest: NonNullable<Awaited<ReturnType<typeof actorOf>>["guest"]>;
        shown: string[];
      } | null>
    | undefined;
  const actor = () =>
    (who ??= actorOf({
      get: (name) =>
        cookies[name] === undefined ? undefined : { value: cookies[name] },
    }).then(async (a) =>
      a.guest
        ? {
            admin: a.admin,
            guest: a.guest,
            shown: await getRepositories().guests.listShownEventIds(a.guest.id),
          }
        : null
    ));

  return async (event: StoredEvent): Promise<EventAccess> => {
    const linkHeld =
      event.readAccess === "link" &&
      matches(cookies[eventLinkCookieName(event.id)], event.linkToken);
    if (linkHeld) return "insider";

    // Anyone can pick any name on a public, open event and so become a member.
    if (event.readAccess === "public" && event.identityMode === "open")
      return "insider";

    const me = await actor();
    if (me?.admin) return "insider";
    // A claimed session is a picked name: it proves membership only where the
    // event is public and open. On a link event the link itself must be held.
    const trusted =
      me?.guest.level === "verified" ||
      (event.identityMode === "open" && event.readAccess === "public");
    if (me && trusted && me.shown.includes(event.id)) return "insider";

    if (
      event.readAccess === "public" ||
      matches(cookies[eventLinkCookieName(event.id, "kiosk")], event.kioskToken)
    )
      return "program";
    return "none";
  };
}

export const eventAccess = (req: Request, event: StoredEvent) =>
  eventAccessOf(req)(event);

/** The tier of every event the request may read at all. */
export async function readableEventAccess(
  req: Request
): Promise<Map<string, Exclude<EventAccess, "none">>> {
  const accessOf = eventAccessOf(req);
  const tiers = new Map<string, Exclude<EventAccess, "none">>();
  for (const event of await getRepositories().events.list()) {
    const access = await accessOf(event);
    if (access !== "none") tiers.set(event.id, access);
  }
  return tiers;
}

export async function readableEventIds(req: Request): Promise<Set<string>> {
  return new Set((await readableEventAccess(req)).keys());
}

const actorOfRequest = (req: Request) => {
  const cookies = parse(req.headers.get("cookie") ?? "");
  return actorOf({
    get: (name) =>
      cookies[name] === undefined ? undefined : { value: cookies[name] },
  });
};

/**
 * A name may be taken only by someone who reads every one of its events as an
 * insider: the profile is shared across them. A person in no event is for
 * site admins only. Keeping one's own name, and a protected name (which the
 * login path decides), are never refused here.
 */
export async function mayTakeName(
  req: Request,
  guestId: string
): Promise<boolean> {
  const repos = getRepositories();
  const actor = await actorOfRequest(req);
  if (actor.guest?.id === guestId) return true;
  const credentials = await repos.guests.getAuthCredentials(guestId);
  if (credentials?.authProtected) return true;
  const shown = await repos.guests.listShownEventIds(guestId);
  if (shown.length === 0) return actor.admin;
  const tiers = await readableEventAccess(req);
  return shown.every((id) => tiers.get(id) === "insider");
}
