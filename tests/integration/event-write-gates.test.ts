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
import {
  GUEST_COOKIE_NAME,
  openGuestValue,
  verifiedGuestValue,
} from "../helpers/guest-cookie";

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

const world = async (
  readAccess: ReadAccess,
  identityMode: "open" | "verified" = "verified"
) => {
  const created = await createEvent({ identityMode });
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
  return { roles, writes, member, event };
};

const gateCodes = ["event.noAccess", "event.peopleHidden"];

describe("event gates on writes", { tags: ["023-US7"] }, () => {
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

describe("a name picked on a link event", { tags: ["023-US7"] }, () => {
  it("does not let the browser write or take a member's name without the link", async () => {
    const { roles, writes, member, event } = await world("link", "open");
    const picked = `${GUEST_COOKIE_NAME}=${openGuestValue(member.id)}`;
    for (const write of writes) {
      const { status, code } = await send(write, picked);
      expect([write.path, status]).toEqual([write.path, 403]);
      expect(gateCodes).toContain(code);
    }

    const pick = (cookie: string) =>
      send(
        { method: "PUT", path: "/me/identity", body: { guestId: member.id } },
        cookie
      );
    expect(await pick(roles.outsider)).toEqual({
      status: 403,
      code: "event.noAccess",
    });
    const link = `${eventLinkCookieName(event.id)}=${event.linkToken}`;
    expect((await pick(link)).status).toBe(200);
  });

  it("lets anyone pick a name on a public, open event", async () => {
    const { roles, member } = await world("public", "open");
    const { status } = await send(
      { method: "PUT", path: "/me/identity", body: { guestId: member.id } },
      roles.outsider
    );
    expect(status).toBe(200);
  });

  const pickMember = (readAccess: ReadAccess) =>
    world(readAccess, "open").then(({ roles, member }) => ({
      member,
      pick: (cookie: string) =>
        send(
          { method: "PUT", path: "/me/identity", body: { guestId: member.id } },
          cookie
        ),
      roles,
    }));

  it.each(["link", "participants"] as const)(
    "turns away an outsider, a stranger and the kiosk picking a member's name on a %s event",
    async (readAccess) => {
      const { roles, pick } = await pickMember(readAccess);
      for (const role of ["outsider", "stranger", "kiosk"])
        expect([role, await pick(roles[role])]).toEqual([
          role,
          { status: 403, code: "event.noAccess" },
        ]);
    }
  );

  it.each(["member", "host", "admin"])(
    "lets %s pick a member's name on a link event",
    async (role) => {
      const { roles, pick } = await pickMember("link");
      const { status } = await pick(roles[role]);
      expect(status).toBe(200);
    }
  );

  it("refuses a name shared with an event the caller cannot read as an insider", async () => {
    const { roles, event } = await world("public", "open");
    const hidden = await createEvent();
    await getRepositories().events.update(hidden.id, { readAccess: "link" });
    const shared = await createGuest({ eventId: event.id });
    await getRepositories().guests.assignToEvent(hidden.id, [shared.id]);
    const { status } = await send(
      { method: "PUT", path: "/me/identity", body: { guestId: shared.id } },
      roles.outsider
    );
    expect(status).toBe(403);
  });

  it("lets a protected name through to the login, and a caller keep their own name", async () => {
    const { roles, event } = await world("public", "open");
    const hidden = await createEvent();
    await getRepositories().events.update(hidden.id, { readAccess: "link" });
    const shared = await createGuest({ eventId: event.id });
    await getRepositories().guests.assignToEvent(hidden.id, [shared.id]);
    const pick = (cookie: string) =>
      send(
        { method: "PUT", path: "/me/identity", body: { guestId: shared.id } },
        cookie
      );
    expect((await pick(roles.outsider)).code).toBe("event.noAccess");

    await getRepositories().guests.setAuthProtection(shared.id, {
      authProtected: true,
      passwordHash: null,
    });
    expect((await pick(roles.outsider)).code).toBe("guest.protected");
    const own = `${GUEST_COOKIE_NAME}=${await verifiedGuestValue(shared.id)}`;
    expect((await pick(own)).status).toBe(200);
  });

  it("leaves a person in no event to site admins", async () => {
    const { roles } = await world("public", "open");
    const loner = await createGuest();
    const pick = (cookie: string) =>
      send(
        { method: "PUT", path: "/me/identity", body: { guestId: loner.id } },
        cookie
      );
    expect((await pick(roles.outsider)).status).toBe(403);
    expect((await pick(roles.admin)).status).toBe(200);
  });
});
