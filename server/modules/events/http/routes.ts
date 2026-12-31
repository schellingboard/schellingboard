import { createRoute } from "@hono/zod-openapi";
import {
  adminEventViewSchema,
  dayBodySchema,
  dayUpdateBodySchema,
  dayViewSchema,
  eventDeletionPreviewSchema,
  eventDetailSchema,
  eventListSchema,
  eventPhasesUpdateBodySchema,
  eventSettingsBodySchema,
  eventUpdateBodySchema,
  momentBodySchema,
  momentCreateBodySchema,
  momentViewSchema,
  rotateLinkBodySchema,
} from "@schellingboard/contracts/event";
import { z } from "zod";

import { readableEventAccess } from "@/server/http/event-access";
import { idempotencyHeaders } from "@/server/http/idempotency";
import {
  problem,
  problemDefault,
  versionConflictResponse,
} from "@/server/http/problem";
import {
  type App,
  body,
  idParam,
  json,
  noContent,
} from "@/server/http/route-parts";

import type { EventUseCases } from "../application/use-cases";
import { toAdminEventView, toDayView, toEventView, toMomentView } from "./view";

const tags = ["admin"];
const dates = <T extends Record<string, string | null>>(fields: T) =>
  Object.fromEntries(
    Object.entries(fields).map(([k, v]) => [k, v ? new Date(v) : undefined])
  ) as { [K in keyof T]: Date | undefined };

const listEvents = createRoute({
  method: "get",
  path: "/events",
  tags: ["events"],
  responses: {
    200: json(eventListSchema, "Every event, past ones included"),
    ...problemDefault,
  },
});

const getEvent = createRoute({
  method: "get",
  path: "/events/{id}",
  tags: ["events"],
  description: "The event's settings, phase dates and days.",
  request: { params: idParam },
  responses: {
    200: json(eventDetailSchema, "The event and its days"),
    ...problemDefault,
  },
});

const getAdminEvent = createRoute({
  method: "get",
  path: "/admin/events/{id}",
  tags,
  description: "The event with its link and kiosk tokens.",
  request: { params: idParam },
  responses: {
    200: json(adminEventViewSchema, "The event"),
    ...problemDefault,
  },
});

const createEvent = createRoute({
  method: "post",
  path: "/admin/events",
  tags,
  description: "Creates an event; its URL slug is derived from the name.",
  request: { headers: idempotencyHeaders, body: body(eventSettingsBodySchema) },
  responses: {
    201: json(adminEventViewSchema, "The new event"),
    ...problemDefault,
  },
});

const updateEvent = createRoute({
  method: "put",
  path: "/admin/events/{id}",
  tags,
  description:
    "Replaces the event's settings; phase dates, 1-on-1 settings and the slug stay, and so does the proposal help when omitted. A new slot increment clears declared 1-on-1 availability.",
  request: {
    headers: idempotencyHeaders,
    params: idParam,
    body: body(eventUpdateBodySchema),
  },
  responses: {
    200: json(adminEventViewSchema, "The updated event"),
    ...versionConflictResponse(adminEventViewSchema),
    ...problemDefault,
  },
});

const updatePhases = createRoute({
  method: "put",
  path: "/admin/events/{id}/phases",
  tags,
  request: {
    headers: idempotencyHeaders,
    params: idParam,
    body: body(eventPhasesUpdateBodySchema),
  },
  responses: {
    200: json(adminEventViewSchema, "The updated event"),
    ...versionConflictResponse(adminEventViewSchema),
    ...problemDefault,
  },
});

const rotateLink = createRoute({
  method: "post",
  path: "/admin/events/{id}/rotate-link",
  tags,
  description:
    "Replaces the event link or the kiosk link with a new secret. Everyone holding the old one loses access.",
  request: {
    headers: idempotencyHeaders,
    params: idParam,
    body: body(rotateLinkBodySchema),
  },
  responses: {
    200: json(adminEventViewSchema, "The event with its new link"),
    ...problemDefault,
  },
});

const eventDeletion = createRoute({
  method: "get",
  path: "/admin/events/{id}/deletion",
  tags,
  description:
    "What deleting the event would remove: its content, the members who are in no other event and are not site admins, and the locations no other event uses.",
  request: { params: idParam },
  responses: {
    200: json(eventDeletionPreviewSchema, "The counts"),
    ...problemDefault,
  },
});

const deleteEvent = createRoute({
  method: "delete",
  path: "/admin/events/{id}",
  tags,
  description:
    "Deletes the event with its days, proposals, sessions and everything attached, and the members who are in no other event unless they are site admins. Locations stay unless `keepLocations` is `false`; then those no other event uses go too. There is no undo.",
  request: {
    headers: idempotencyHeaders,
    params: idParam,
    query: z.object({
      keepLocations: z
        .enum(["true", "false"])
        .optional()
        .describe("Default `true`"),
    }),
  },
  responses: { 204: noContent("Deleted"), ...problemDefault },
});

const createDay = createRoute({
  method: "post",
  path: "/admin/events/{id}/days",
  tags,
  request: {
    headers: idempotencyHeaders,
    params: idParam,
    body: body(dayBodySchema),
  },
  responses: { 201: json(dayViewSchema, "The new day"), ...problemDefault },
});

const updateDay = createRoute({
  method: "put",
  path: "/admin/days/{id}",
  tags,
  description:
    "Refused while a session scheduled in the day would fall outside it.",
  request: {
    headers: idempotencyHeaders,
    params: idParam,
    body: body(dayUpdateBodySchema),
  },
  responses: {
    200: json(dayViewSchema, "The updated day"),
    ...versionConflictResponse(dayViewSchema),
    ...problemDefault,
  },
});

const deleteDay = createRoute({
  method: "delete",
  path: "/admin/days/{id}",
  tags,
  description: "Deletes the day and every session overlapping it.",
  request: { headers: idempotencyHeaders, params: idParam },
  responses: { 204: noContent("Deleted"), ...problemDefault },
});

const createMoments = createRoute({
  method: "post",
  path: "/admin/events/{id}/moments",
  tags,
  description:
    "Makes one shared moment on each of the days. A moment paints a band across every room and blocks nothing. Nothing is made if one day refuses the times.",
  request: {
    headers: idempotencyHeaders,
    params: idParam,
    body: body(momentCreateBodySchema),
  },
  responses: {
    201: json(z.array(momentViewSchema), "The new moments, one per day"),
    ...problemDefault,
  },
});

const updateMoment = createRoute({
  method: "put",
  path: "/admin/moments/{id}",
  tags,
  request: {
    headers: idempotencyHeaders,
    params: idParam,
    body: body(momentBodySchema),
  },
  responses: {
    200: json(momentViewSchema, "The updated moment"),
    ...problemDefault,
  },
});

const deleteMoment = createRoute({
  method: "delete",
  path: "/admin/moments/{id}",
  tags,
  request: { headers: idempotencyHeaders, params: idParam },
  responses: { 204: noContent("Deleted"), ...problemDefault },
});

export function addEventReadRoutes(app: App, events: () => EventUseCases) {
  app.openapi(listEvents, async (c) => {
    const result = await events().listEvents();
    if (!result.ok) return problem(result.error);
    const tiers = await readableEventAccess(c.req.raw);
    return c.json(
      {
        events: result.value.flatMap((e) => {
          const access = tiers.get(e.id);
          return access ? [{ ...toEventView(e), access }] : [];
        }),
        now: c.var.now.toISOString(),
      },
      200
    );
  });

  app.openapi(getEvent, async (c) => {
    const result = await events().getEvent(c.var.actor, c.req.valid("param"));
    if (!result.ok) return problem(result.error);
    const { event, days, moments } = result.value;
    return c.json(
      {
        event: toEventView(event),
        days: days.map(toDayView),
        moments: moments.map(toMomentView),
      },
      200
    );
  });
}

export function addAdminEventRoutes(app: App, events: () => EventUseCases) {
  app.openapi(getAdminEvent, async (c) => {
    const result = await events().getEventAsAdmin(
      c.var.actor,
      c.req.valid("param")
    );
    if (!result.ok) return problem(result.error);
    return c.json(toAdminEventView(result.value), 200);
  });

  app.openapi(createEvent, async (c) => {
    const result = await events().createEvent(c.var.actor, c.req.valid("json"));
    if (!result.ok) return problem(result.error);
    return c.json(toAdminEventView(result.value), 201);
  });

  app.openapi(updateEvent, async (c) => {
    const result = await events().updateEvent(
      c.var.actor,
      {
        ...c.req.valid("json"),
        id: c.req.valid("param").id,
      },
      c.var.now
    );
    if (!result.ok) return problem(result.error, toAdminEventView);
    return c.json(toAdminEventView(result.value), 200);
  });

  app.openapi(updatePhases, async (c) => {
    const { expectedVersion, ...phases } = c.req.valid("json");
    const result = await events().updateEventPhases(
      c.var.actor,
      {
        ...dates(phases),
        expectedVersion,
        id: c.req.valid("param").id,
      },
      c.var.now
    );
    if (!result.ok) return problem(result.error, toAdminEventView);
    return c.json(toAdminEventView(result.value), 200);
  });

  app.openapi(rotateLink, async (c) => {
    const result = await events().rotateEventLink(
      c.var.actor,
      { ...c.req.valid("param"), ...c.req.valid("json") },
      c.var.now
    );
    if (!result.ok) return problem(result.error);
    return c.json(toAdminEventView(result.value), 200);
  });

  app.openapi(eventDeletion, async (c) => {
    const result = await events().eventDeletionPreview(
      c.var.actor,
      c.req.valid("param")
    );
    if (!result.ok) return problem(result.error);
    return c.json(result.value, 200);
  });

  app.openapi(deleteEvent, async (c) => {
    const result = await events().deleteEvent(
      c.var.actor,
      {
        ...c.req.valid("param"),
        keepLocations: c.req.valid("query").keepLocations !== "false",
      },
      c.var.now
    );
    if (!result.ok) return problem(result.error);
    return c.body(null, 204);
  });

  app.openapi(createDay, async (c) => {
    const result = await events().createDay(
      c.var.actor,
      {
        ...dates(c.req.valid("json")),
        eventId: c.req.valid("param").id,
      },
      c.var.now
    );
    if (!result.ok) return problem(result.error);
    return c.json(toDayView(result.value), 201);
  });

  app.openapi(updateDay, async (c) => {
    const { expectedVersion, ...window } = c.req.valid("json");
    const result = await events().updateDay(
      c.var.actor,
      {
        ...dates(window),
        expectedVersion,
        id: c.req.valid("param").id,
      },
      c.var.now
    );
    if (!result.ok) return problem(result.error, toDayView);
    return c.json(toDayView(result.value), 200);
  });

  app.openapi(deleteDay, async (c) => {
    const result = await events().deleteDay(
      c.var.actor,
      c.req.valid("param"),
      c.var.now
    );
    if (!result.ok) return problem(result.error);
    return c.body(null, 204);
  });

  app.openapi(createMoments, async (c) => {
    const result = await events().createMoments(
      c.var.actor,
      { ...c.req.valid("json"), eventId: c.req.valid("param").id },
      c.var.now
    );
    if (!result.ok) return problem(result.error);
    return c.json(result.value.map(toMomentView), 201);
  });

  app.openapi(updateMoment, async (c) => {
    const result = await events().updateMoment(
      c.var.actor,
      { ...c.req.valid("json"), id: c.req.valid("param").id },
      c.var.now
    );
    if (!result.ok) return problem(result.error);
    return c.json(toMomentView(result.value), 200);
  });

  app.openapi(deleteMoment, async (c) => {
    const result = await events().deleteMoment(
      c.var.actor,
      c.req.valid("param"),
      c.var.now
    );
    if (!result.ok) return problem(result.error);
    return c.body(null, 204);
  });
}
