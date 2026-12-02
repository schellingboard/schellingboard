import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import { getRepositories } from "@/db/container";
import { eventLinkCookieName } from "@/server/http/event-access";
import { POST, PUT } from "@/tests/helpers/v1-route";

import { createAdminAuthCookie } from "../helpers/admin-cookie";
import { resetTestDb, setupTestDb } from "../helpers/db";
import {
  createEvent,
  createGuest,
  createProposal,
  createSession,
} from "../helpers/factories";
import { GUEST_COOKIE_NAME, verifiedGuestValue } from "../helpers/guest-cookie";

beforeAll(() => setupTestDb());
beforeEach(() => {
  resetTestDb();
  vi.stubEnv("AUTH_SECRET", "0123456789abcdef0123456789abcdef");
  vi.stubEnv("SITE_PASSWORD", "");
});
afterEach(() => vi.unstubAllEnvs());

const send = async (
  handler: typeof POST,
  method: string,
  path: string,
  body: unknown,
  cookie: string
) => {
  const res = await handler(
    new Request(`http://test/api/v1${path}`, {
      method,
      headers: { "content-type": "application/json", cookie },
      body: JSON.stringify(body),
    })
  );
  const text = await res.text();
  return {
    status: res.status,
    body: (text ? JSON.parse(text) : undefined) as unknown,
  };
};

const world = async () => {
  const event = await createEvent({ identityMode: "verified" });
  const member = await createGuest({ eventId: event.id });
  const stranger = await createGuest({ name: "Stranger" });
  const admin = await createAdminAuthCookie();
  const cookies = {
    member: `${GUEST_COOKIE_NAME}=${await verifiedGuestValue(member.id)}`,
    admin: `${admin.name}=${admin.value}`,
  };
  const members = async () =>
    (await getRepositories().guests.listByEvent(event.id)).map((g) => g.id);
  return { event, member, stranger, cookies, members };
};

const sessionBody = (eventId: string, hostIds: string[], more = {}) => ({
  eventId,
  title: "Talk",
  hostIds,
  startTime: null,
  endTime: null,
  ...more,
});

describe("hosts are members", { tags: ["023-US4"] }, () => {
  it("refuses a non-member host of a new session without addToEvent", async () => {
    const { event, stranger, cookies, members } = await world();
    const res = await send(
      POST,
      "POST",
      "/admin/sessions",
      sessionBody(event.id, [stranger.id]),
      cookies.admin
    );
    expect(res.status).toBe(400);
    expect(res.body).toMatchObject({
      code: "host.notMember",
      errors: [{ path: stranger.id, message: "Stranger" }],
    });
    expect(await members()).not.toContain(stranger.id);
  });

  it("adds a non-member host of a new session on addToEvent", async () => {
    const { event, stranger, cookies, members } = await world();
    const res = await send(
      POST,
      "POST",
      "/admin/sessions",
      sessionBody(event.id, [stranger.id], { addToEvent: true }),
      cookies.admin
    );
    expect(res.status).toBe(201);
    expect(await members()).toContain(stranger.id);
  });

  it("accepts a member host without addToEvent", async () => {
    const { event, member, cookies } = await world();
    const res = await send(
      POST,
      "POST",
      "/admin/sessions",
      sessionBody(event.id, [member.id]),
      cookies.admin
    );
    expect(res.status).toBe(201);
  });

  it("applies the rule to a session update", async () => {
    const { event, stranger, cookies, members } = await world();
    const session = await createSession(event.id);
    const body = {
      title: "Talk",
      description: "",
      startTime: null,
      endTime: null,
      capacity: 0,
      adminManaged: false,
      blocker: false,
      closed: false,
      hostIds: [stranger.id],
      locationIds: [],
      expectedVersion: session.version,
    };
    const refused = await send(
      PUT,
      "PUT",
      `/admin/sessions/${session.id}`,
      body,
      cookies.admin
    );
    expect(refused.body).toMatchObject({ code: "host.notMember" });
    const added = await send(
      PUT,
      "PUT",
      `/admin/sessions/${session.id}`,
      { ...body, addToEvent: true },
      cookies.admin
    );
    expect(added.status).toBe(200);
    expect(await members()).toContain(stranger.id);
  });

  it("applies the rule to proposals", async () => {
    const { event, stranger, cookies, members } = await world();
    const refused = await send(
      POST,
      "POST",
      "/admin/proposals",
      { eventId: event.id, title: "Idea", hostIds: [stranger.id] },
      cookies.admin
    );
    expect(refused.body).toMatchObject({ code: "host.notMember" });
    const proposal = await createProposal(event.id, []);
    const body = {
      title: "Idea",
      hostIds: [stranger.id],
      expectedVersion: proposal.version,
    };
    const stillRefused = await send(
      PUT,
      "PUT",
      `/admin/proposals/${proposal.id}`,
      body,
      cookies.admin
    );
    expect(stillRefused.body).toMatchObject({ code: "host.notMember" });
    const added = await send(
      PUT,
      "PUT",
      `/admin/proposals/${proposal.id}`,
      { ...body, addToEvent: true },
      cookies.admin
    );
    expect(added.status).toBe(200);
    expect(await members()).toContain(stranger.id);
  });

  it("refuses removing a member who hosts a session or a proposal", async () => {
    const { event, member, cookies, members } = await world();
    const other = await createGuest({ eventId: event.id });
    await createSession(event.id, { hostIds: [member.id] });
    await createProposal(event.id, [other.id]);
    for (const guestId of [member.id, other.id]) {
      const res = await send(
        POST,
        "POST",
        `/admin/events/${event.id}/guests/remove`,
        { guestIds: [guestId] },
        cookies.admin
      );
      expect(res.body).toMatchObject({ code: "host.stillHosts" });
    }
    expect(await members()).toEqual(
      expect.arrayContaining([member.id, other.id])
    );
  });

  it("refuses leaving an event through the guest form while hosting there", async () => {
    const { event, member, cookies } = await world();
    await createSession(event.id, { hostIds: [member.id] });
    const guest = (await getRepositories().guests.findById(member.id))!;
    const res = await send(
      PUT,
      "PUT",
      `/admin/guests/${member.id}`,
      {
        name: guest.name,
        email: "m@test.example",
        eventIds: [],
        expectedVersion: guest.version,
      },
      cookies.admin
    );
    expect(res.body).toMatchObject({ code: "host.stillHosts" });
  });

  it("removes a member who hosts nothing", async () => {
    const { event, member, cookies, members } = await world();
    const res = await send(
      POST,
      "POST",
      `/admin/events/${event.id}/guests/remove`,
      { guestIds: [member.id] },
      cookies.admin
    );
    expect(res.status).toBeLessThan(300);
    expect(await members()).not.toContain(member.id);
  });

  it.each(["member", "host", "kiosk", "outsider"] as const)(
    "leaves the choice to admins: %s is refused",
    async (role) => {
      const { event, member, stranger, cookies } = await world();
      await createSession(event.id, { hostIds: [member.id] });
      const stored = (await getRepositories().events.findById(event.id))!;
      const roles = {
        member: cookies.member,
        host: cookies.member,
        kiosk: `${eventLinkCookieName(event.id, "kiosk")}=${stored.kioskToken}`,
        outsider: "",
      };
      const res = await send(
        POST,
        "POST",
        "/admin/sessions",
        sessionBody(event.id, [stranger.id], { addToEvent: true }),
        roles[role]
      );
      expect(res.status).toBeGreaterThanOrEqual(401);
      expect(res.status).toBeLessThanOrEqual(403);
    }
  );
});
