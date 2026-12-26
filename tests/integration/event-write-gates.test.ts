import type { ReadAccess } from "@schellingboard/domain/event";
import { beforeAll, beforeEach, describe, expect, it } from "vitest";

import { getRepositories } from "@/db/container";
import { api } from "@/server/http/app";
import { eventLinkCookieName } from "@/server/http/event-access";

import { createAdminAuthCookie } from "../helpers/admin-cookie";
import { resetTestDb, setupTestDb } from "../helpers/db";
import {
  createDay,
  createEvent,
  createGuest,
  createProposal,
  createSession,
} from "../helpers/factories";
import { GUEST_COOKIE_NAME, verifiedGuestValue } from "../helpers/guest-cookie";

beforeAll(() => setupTestDb());
beforeEach(() => resetTestDb());

type Write = { method: string; path: string; body?: unknown };

const send = async (write: Write, cookie: string) => {
  const res = await api.fetch(
    new Request(`http://test/api/v1${write.path}`, {
      method: write.method,
      headers: {
        ...(cookie ? { cookie } : {}),
        "content-type": "application/json",
      },
      body: write.body === undefined ? undefined : JSON.stringify(write.body),
    })
  );
  const code = ((await res.json().catch(() => ({}))) as { code?: string }).code;
  return { status: res.status, code };
};

const world = async (readAccess: ReadAccess) => {
  const created = await createEvent({ identityMode: "verified" });
  const { events, sessionComments } = getRepositories();
  await events.update(created.id, { readAccess });
  const event = (await events.findById(created.id))!;
  const member = await createGuest({ eventId: event.id });
  const other = await createGuest({ eventId: event.id });
  const host = await createGuest();
  const session = await createSession(event.id, { hostIds: [host.id] });
  const proposal = await createProposal(event.id, [member.id]);
  const day = await createDay(event.id);
  const comment = await sessionComments.create({
    subjectId: session.id,
    authorId: member.id,
    body: "hi",
    createdTime: new Date(),
  });
  const admin = await createAdminAuthCookie();
  const as = async (id: string) =>
    `${GUEST_COOKIE_NAME}=${await verifiedGuestValue(id)}`;
  const roles: Record<string, string> = {
    outsider: "",
    stranger: await as((await createGuest()).id),
    kiosk: `${eventLinkCookieName(event.id, "kiosk")}=${event.kioskToken}`,
    member: await as(member.id),
    host: await as(host.id),
    admin: `${admin.name}=${admin.value}`,
  };
  const writes: Write[] = [
    { method: "PUT", path: `/sessions/${session.id}/rsvps/${member.id}` },
    {
      method: "POST",
      path: `/sessions/${session.id}/comments`,
      body: { body: "x" },
    },
    {
      method: "PUT",
      path: `/proposals/${proposal.id}/votes/${member.id}`,
      body: { choice: "yes" },
    },
    {
      method: "POST",
      path: `/proposals/${proposal.id}/comments`,
      body: { body: "x" },
    },
    { method: "PUT", path: `/comments/${comment.id}/like` },
    { method: "PUT", path: `/comments/${comment.id}`, body: { body: "y" } },
    { method: "POST", path: "/sessions", body: { dayId: day.id } },
    { method: "POST", path: "/proposals", body: { eventId: event.id } },
    {
      method: "POST",
      path: "/meetings",
      body: { eventId: event.id, recipientId: other.id },
    },
    {
      method: "PUT",
      path: "/meeting-availability",
      body: { eventId: event.id, slots: [] },
    },
    {
      method: "POST",
      path: `/guests/${other.id}/open-up-requests`,
      body: { eventId: event.id },
    },
    {
      method: "POST",
      path: `/events/${event.slug}/people/${other.id}/comments`,
      body: { body: "x" },
    },
  ];
  return { roles, writes };
};

const gateCodes = ["event.noAccess", "event.peopleHidden"];

describe("event gates on writes", { tags: ["023-US3"] }, () => {
  it.each(["link", "participants", "public"] as const)(
    "turn away an outsider, a stranger and the kiosk on a %s event",
    async (readAccess) => {
      const { roles, writes } = await world(readAccess);
      for (const role of ["outsider", "stranger", "kiosk"])
        for (const write of writes) {
          const { status, code } = await send(write, roles[role]);
          expect([role, write.method, write.path, status]).toEqual([
            role,
            write.method,
            write.path,
            403,
          ]);
          expect(gateCodes).toContain(code);
        }
    }
  );

  it.each(["member", "host", "admin"])(
    "leave %s's writes to the use cases",
    async (role) => {
      const { roles, writes } = await world("link");
      for (const write of writes) {
        const { code } = await send(write, roles[role]);
        expect([write.path, gateCodes.includes(code ?? "")]).toEqual([
          write.path,
          false,
        ]);
      }
    }
  );
});
