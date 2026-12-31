import type { Hono } from "hono";

import {
  isDevToolsEnabled,
  nowWithOffset,
  parseTimeOffset,
  readTimeOffsetCookie,
} from "@/utils/dev-clock";

import { isTrustedOrigin } from "./gates";
import { problemResponse } from "./problem";

export function addDevRoutes(
  web: Hono,
  dispatch: (now: Date) => Promise<{ sent: number }>
) {
  web.post("/api/dev/reminders", async (c) => {
    if (!isDevToolsEnabled())
      return problemResponse({ status: 404, code: "route.notFound" });
    if (!isTrustedOrigin(c.req.raw))
      return problemResponse({ status: 403, code: "request.crossSite" });
    const now = nowWithOffset(parseTimeOffset(readTimeOffsetCookie(c.req.raw)));
    return c.json({ sent: (await dispatch(now)).sent });
  });
}
