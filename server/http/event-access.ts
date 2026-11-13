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

export async function eventAccess(
  req: Request,
  event: StoredEvent
): Promise<EventAccess> {
  const cookies = parse(req.headers.get("cookie") ?? "");
  const linkHeld =
    event.readAccess === "link" &&
    matches(cookies[eventLinkCookieName(event.id)], event.linkToken);
  if (linkHeld) return "insider";

  const actor = await actorOf({
    get: (name) =>
      cookies[name] === undefined ? undefined : { value: cookies[name] },
  });
  if (actor.admin) return "insider";
  // A claimed session is a picked name: it proves membership only where the
  // event is public and open. On a link event the link itself must be held.
  const trusted =
    actor.guest &&
    (actor.guest.level === "verified" ||
      (event.identityMode === "open" && event.readAccess === "public"));
  if (
    actor.guest &&
    trusted &&
    (await getRepositories().guests.listShownEventIds(actor.guest.id)).includes(
      event.id
    )
  )
    return "insider";

  if (
    event.readAccess === "public" ||
    matches(cookies[eventLinkCookieName(event.id, "kiosk")], event.kioskToken)
  )
    return "program";
  return "none";
}
