import type { Hono } from "hono";
import { setCookie } from "hono/cookie";

import { getRepositories } from "@/db/container";
import { cookieOptions } from "@/utils/auth-cookies";

import { eventLinkCookieName } from "./event-access";
import { problemResponse } from "./problem";

const LINK_COOKIE_MAX_AGE_SEC = 400 * 24 * 60 * 60;

/** Opens before any login: the link is what lets a visitor in. */
export function addEventLinkRoute(app: Hono) {
  app.get("/e/:token", async (c) => {
    const found = await getRepositories().events.findByToken(
      c.req.param("token")
    );
    if (!found) return problemResponse({ status: 404, code: "route.notFound" });
    setCookie(
      c,
      eventLinkCookieName(found.event.id, found.kind),
      c.req.param("token"),
      cookieOptions(LINK_COOKIE_MAX_AGE_SEC)
    );
    c.header("cache-control", "no-store");
    return c.redirect(`/${found.event.slug}`, 302);
  });
}
