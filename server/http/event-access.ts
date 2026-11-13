import { timingSafeEqual } from "node:crypto";

import type { StoredEvent } from "@schellingboard/domain/event";
import { parse } from "hono/utils/cookie";

import { getRepositories } from "@/db/container";
import { actorOf } from "@/server/kernel/session-actor";
import { isPasswordProtectionEnabled } from "@/utils/auth";

import { hasSiteCookie } from "./gates";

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

  // Until the site password is retired the password is the link to every event.
  const siteHeld = () =>
    isPasswordProtectionEnabled() ? hasSiteCookie(req) : false;
  return async (event: StoredEvent): Promise<EventAccess> => {
    const linkHeld =
      event.readAccess === "link" &&
      (matches(cookies[eventLinkCookieName(event.id)], event.linkToken) ||
        (await siteHeld()));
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
