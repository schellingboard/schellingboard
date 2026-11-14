import type { ApiClient } from "@schellingboard/api-client";
import type {
  dayBodySchema,
  eventPhasesBodySchema,
  eventSettingsBodySchema,
  momentBodySchema,
  momentCreateBodySchema,
} from "@schellingboard/contracts/event";
import type { adminSessionUpdateSchema } from "@schellingboard/contracts/session";

import { fetchEmailEnabled } from "../queries/email-enabled";

export type EventSettingsBody = (typeof eventSettingsBodySchema)["_input"];
export type DayBody = (typeof dayBodySchema)["_input"];
export type MomentBody = (typeof momentBodySchema)["_input"];
export type MomentCreateBody = (typeof momentCreateBodySchema)["_input"];
export type AdminSessionBody = Omit<
  (typeof adminSessionUpdateSchema)["_input"],
  "expectedVersion"
>;
export type EventPhasesBody = (typeof eventPhasesBodySchema)["_input"];

/** The admin events screens' calls; they wait for each answer, so none is a command. */
export function adminEventCalls(api: ApiClient) {
  return {
    emailEnabled: () => fetchEmailEnabled(api),
    create: (body: EventSettingsBody, key: string) =>
      api.POST("/api/v1/admin/events", {
        body,
        headers: { "Idempotency-Key": key },
      }),
    update: (
      id: string,
      body: EventSettingsBody,
      expectedVersion: number,
      key: string
    ) =>
      api.PUT("/api/v1/admin/events/{id}", {
        params: { path: { id } },
        body: { ...body, expectedVersion },
        headers: { "Idempotency-Key": key },
      }),
    updatePhases: (
      id: string,
      body: EventPhasesBody,
      expectedVersion: number,
      key: string
    ) =>
      api.PUT("/api/v1/admin/events/{id}/phases", {
        params: { path: { id } },
        body: { ...body, expectedVersion },
        headers: { "Idempotency-Key": key },
      }),
    links: (id: string) =>
      api.GET("/api/v1/admin/events/{id}", { params: { path: { id } } }),
    rotateLink: (id: string, kind: "link" | "kiosk", key: string) =>
      api.POST("/api/v1/admin/events/{id}/rotate-link", {
        params: { path: { id } },
        body: { kind },
        headers: { "Idempotency-Key": key },
      }),
    deletionPreview: (id: string) =>
      api.GET("/api/v1/admin/events/{id}/deletion", {
        params: { path: { id } },
      }),
    remove: (id: string, keepLocations: boolean, key: string) =>
      api.DELETE("/api/v1/admin/events/{id}", {
        params: {
          path: { id },
          query: { keepLocations: keepLocations ? "true" : "false" },
        },
        headers: { "Idempotency-Key": key },
      }),
    updateMeetings: (
      id: string,
      body: { meetingsEnabled: boolean; maxOpenMeetingRequests?: number },
      expectedVersion: number,
      key: string
    ) =>
      api.PUT("/api/v1/admin/events/{id}/meetings", {
        params: { path: { id } },
        body: { ...body, expectedVersion },
        headers: { "Idempotency-Key": key },
      }),
    createPoint: (
      eventId: string,
      body: { name: string; description: string },
      key: string
    ) =>
      api.POST("/api/v1/admin/events/{id}/meeting-points", {
        params: { path: { id: eventId } },
        body,
        headers: { "Idempotency-Key": key },
      }),
    updatePoint: (
      eventId: string,
      id: string,
      body: { name: string; description: string },
      expectedVersion: number,
      key: string
    ) =>
      api.PUT("/api/v1/admin/events/{eventId}/meeting-points/{id}", {
        params: { path: { eventId, id } },
        body: { ...body, expectedVersion },
        headers: { "Idempotency-Key": key },
      }),
    deletePoint: (eventId: string, id: string, key: string) =>
      api.DELETE("/api/v1/admin/events/{eventId}/meeting-points/{id}", {
        params: { path: { eventId, id } },
        headers: { "Idempotency-Key": key },
      }),
    createDay: (eventId: string, body: DayBody, key: string) =>
      api.POST("/api/v1/admin/events/{id}/days", {
        params: { path: { id: eventId } },
        body,
        headers: { "Idempotency-Key": key },
      }),
    updateDay: (
      id: string,
      body: DayBody,
      expectedVersion: number,
      key: string
    ) =>
      api.PUT("/api/v1/admin/days/{id}", {
        params: { path: { id } },
        body: { ...body, expectedVersion },
        headers: { "Idempotency-Key": key },
      }),
    assignGuests: (eventId: string, guestIds: string[], key: string) =>
      api.POST("/api/v1/admin/events/{id}/guests/assign", {
        params: { path: { id: eventId } },
        body: { guestIds },
        headers: { "Idempotency-Key": key },
      }),
    removeGuests: (eventId: string, guestIds: string[], key: string) =>
      api.POST("/api/v1/admin/events/{id}/guests/remove", {
        params: { path: { id: eventId } },
        body: { guestIds },
        headers: { "Idempotency-Key": key },
      }),
    createJoinLink: (eventId: string, guestId: string) =>
      api.POST("/api/v1/admin/events/{id}/guests/{guestId}/join-link", {
        params: { path: { id: eventId, guestId } },
      }),
    mailJoinLinks: (
      eventId: string,
      guestIds: string[] | undefined,
      key: string
    ) =>
      api.POST("/api/v1/admin/events/{id}/join-links/mail", {
        params: { path: { id: eventId } },
        body: guestIds ? { guestIds } : {},
        headers: { "Idempotency-Key": key },
      }),
    assignLocations: (eventId: string, locationIds: string[], key: string) =>
      api.POST("/api/v1/admin/events/{id}/locations/assign", {
        params: { path: { id: eventId } },
        body: { locationIds },
        headers: { "Idempotency-Key": key },
      }),
    removeLocations: (eventId: string, locationIds: string[], key: string) =>
      api.POST("/api/v1/admin/events/{id}/locations/remove", {
        params: { path: { id: eventId } },
        body: { locationIds },
        headers: { "Idempotency-Key": key },
      }),
    addUnavailability: (
      eventId: string,
      body: { locationIds: string[]; start: string; end: string },
      key: string
    ) =>
      api.POST("/api/v1/admin/events/{id}/location-unavailability", {
        params: { path: { id: eventId } },
        body,
        headers: { "Idempotency-Key": key },
      }),
    deleteUnavailability: (id: string, key: string) =>
      api.DELETE("/api/v1/admin/location-unavailability/{id}", {
        params: { path: { id } },
        headers: { "Idempotency-Key": key },
      }),
    updateProposal: (
      id: string,
      body: {
        title: string;
        description: string;
        durationMinutes: number | null;
        hostIds: string[];
        addToEvent?: boolean;
      },
      expectedVersion: number,
      key: string
    ) =>
      api.PUT("/api/v1/admin/proposals/{id}", {
        params: { path: { id } },
        body: { ...body, expectedVersion },
        headers: { "Idempotency-Key": key },
      }),
    deleteProposal: (id: string, key: string) =>
      api.DELETE("/api/v1/admin/proposals/{id}", {
        params: { path: { id } },
        headers: { "Idempotency-Key": key },
      }),
    createSession: (
      body: AdminSessionBody & { eventId: string; proposalId?: string },
      key: string
    ) =>
      api.POST("/api/v1/admin/sessions", {
        body,
        headers: { "Idempotency-Key": key },
      }),
    updateSession: (
      id: string,
      body: AdminSessionBody,
      expectedVersion: number,
      key: string
    ) =>
      api.PUT("/api/v1/admin/sessions/{id}", {
        params: { path: { id } },
        body: { ...body, expectedVersion },
        headers: { "Idempotency-Key": key },
      }),
    deleteSession: (id: string, key: string) =>
      api.DELETE("/api/v1/admin/sessions/{id}", {
        params: { path: { id } },
        headers: { "Idempotency-Key": key },
      }),
    removeRsvp: (sessionId: string, guestId: string, key: string) =>
      api.DELETE("/api/v1/admin/sessions/{id}/rsvps/{guestId}", {
        params: { path: { id: sessionId, guestId } },
        headers: { "Idempotency-Key": key },
      }),
    createMoments: (eventId: string, body: MomentCreateBody, key: string) =>
      api.POST("/api/v1/admin/events/{id}/moments", {
        params: { path: { id: eventId } },
        body,
        headers: { "Idempotency-Key": key },
      }),
    updateMoment: (id: string, body: MomentBody, key: string) =>
      api.PUT("/api/v1/admin/moments/{id}", {
        params: { path: { id } },
        body,
        headers: { "Idempotency-Key": key },
      }),
    deleteMoment: (id: string, key: string) =>
      api.DELETE("/api/v1/admin/moments/{id}", {
        params: { path: { id } },
        headers: { "Idempotency-Key": key },
      }),
    deleteDay: (id: string, key: string) =>
      api.DELETE("/api/v1/admin/days/{id}", {
        params: { path: { id } },
        headers: { "Idempotency-Key": key },
      }),
  };
}

export type AdminEventCalls = ReturnType<typeof adminEventCalls>;
