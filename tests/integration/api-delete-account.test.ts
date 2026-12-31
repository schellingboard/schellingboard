// @module-tag 023-US8
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import { DELETE, GET } from "@/tests/helpers/v1-route";

vi.mock("@/utils/mailer", () => ({
  sendMail: vi.fn(),
  isMailerConfigured: vi.fn(() => true),
}));

import { getRepositories } from "@/db/container";
import { sendMail } from "@/utils/mailer";

import { resetTestDb, setupTestDb } from "../helpers/db";
import {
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
import { runJobs } from "../helpers/jobs";

const handlers = { GET, DELETE };

const call = (method: keyof typeof handlers, path: string, cookie?: string) =>
  handlers[method](
    new Request(`http://test/api/v1${path}`, {
      method,
      headers: cookie ? { cookie } : {},
    })
  );

const cookieOf = (token: string) => `${GUEST_COOKIE_NAME}=${token}`;
const codeOf = async (res: Response) =>
  ((await res.json()) as { code: string }).code;

async function protect(guestId: string) {
  await getRepositories().guests.setAuthProtection(guestId, {
    authProtected: true,
    passwordHash: null,
  });
}

async function signedIn(eventId: string, name = "Ada") {
  const guest = await createGuest({ eventId, name });
  await protect(guest.id);
  return { guest, cookie: cookieOf(await verifiedGuestValue(guest.id)) };
}

beforeAll(() => setupTestDb());
beforeEach(() => resetTestDb());

describe("deleting one's own account", () => {
  it("refuses an outsider with no name", async () => {
    expect((await call("GET", "/me/deletion")).status).toBe(403);
    const res = await call("DELETE", "/me");
    expect(res.status).toBe(403);
    expect(await codeOf(res)).toBe("guest.unselected");
  });

  it("refuses a member whose account has no email or password yet", async () => {
    const event = await createEvent({ identityMode: "open" });
    const guest = await createGuest({ eventId: event.id });
    const cookie = cookieOf(openGuestValue(guest.id));

    const preview = await call("GET", "/me/deletion", cookie);
    expect(preview.status).toBe(403);
    expect(await codeOf(preview)).toBe("account.unverified");
    const res = await call("DELETE", "/me", cookie);
    expect(res.status).toBe(403);
    expect(await codeOf(res)).toBe("account.unverified");
    expect(await getRepositories().guests.findById(guest.id)).toBeTruthy();
  });

  it("refuses a protected name that is only picked, not signed in", async () => {
    const event = await createEvent();
    const guest = await createGuest({ eventId: event.id });
    await protect(guest.id);

    const res = await call("DELETE", "/me", cookieOf(openGuestValue(guest.id)));

    expect(res.status).toBe(403);
    expect(await codeOf(res)).toBe("guest.protected");
    expect(await getRepositories().guests.findById(guest.id)).toBeTruthy();
  });

  it("lists what goes: what only they host, and what they leave", async () => {
    const event = await createEvent({ name: "Alpha Conf" });
    const { guest, cookie } = await signedIn(event.id);
    const other = await createGuest({ eventId: event.id });
    await createSession(event.id, { title: "Solo talk", hostIds: [guest.id] });
    await createSession(event.id, {
      title: "Panel",
      hostIds: [guest.id, other.id],
    });
    await createProposal(event.id, [guest.id], { title: "Solo idea" });
    await createProposal(event.id, [guest.id, other.id], {
      title: "Shared idea",
    });
    await createProposal(event.id, [other.id], { title: "Not mine" });

    const res = await call("GET", "/me/deletion", cookie);

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      sessions: [{ title: "Solo talk", eventName: "Alpha Conf" }],
      proposals: [{ title: "Solo idea", eventName: "Alpha Conf" }],
      leftSessions: [{ title: "Panel", eventName: "Alpha Conf" }],
      leftProposals: [{ title: "Shared idea", eventName: "Alpha Conf" }],
      comments: 0,
      meetings: 0,
    });
  });

  it("deletes a member with their comments and signs the browser out", async () => {
    const event = await createEvent();
    const { guest, cookie } = await signedIn(event.id);
    const other = await createGuest({ eventId: event.id });
    const { comments, profileComments } = getRepositories();
    await profileComments.create({
      subjectId: other.id,
      eventId: event.id,
      authorId: guest.id,
      body: "Nice to meet you",
      createdTime: new Date(),
    });

    const res = await call("DELETE", "/me", cookie);

    expect(res.status).toBe(204);
    expect(res.headers.get("set-cookie")).toContain(`${GUEST_COOKIE_NAME}=;`);
    expect(await getRepositories().guests.findById(guest.id)).toBeUndefined();
    expect(await comments.listByAuthor(guest.id)).toEqual([]);
    expect(
      (await profileComments.list(other.id, event.id)).map((c) => c.body)
    ).not.toContain("Nice to meet you");
  });

  it("deletes what a host hosts alone, tells its attendees, and leaves what others co-host", async () => {
    const event = await createEvent();
    const { guest, cookie } = await signedIn(event.id);
    const other = await createGuest({ eventId: event.id });
    const attendee = await createGuest({
      eventId: event.id,
      email: "attendee@test.example",
    });
    const repos = getRepositories();
    const solo = await createSession(event.id, {
      title: "Solo talk",
      hostIds: [guest.id],
    });
    await repos.rsvps.create({ sessionId: solo.id, guestId: attendee.id });
    const panel = await createSession(event.id, {
      hostIds: [guest.id, other.id],
    });
    const idea = await createProposal(event.id, [guest.id]);
    const shared = await createProposal(event.id, [guest.id, other.id]);
    const own = {
      eventId: event.id,
      authorId: guest.id,
      createdTime: new Date(),
    };
    const comments = [
      await repos.sessionComments.create({
        ...own,
        subjectId: solo.id,
        body: "a",
      }),
      await repos.proposalComments.create({
        ...own,
        subjectId: idea.id,
        body: "b",
      }),
    ];
    const meeting = await repos.meetings.create({
      eventId: event.id,
      requesterId: guest.id,
      recipientId: other.id,
      slotStart: new Date("2030-05-01T10:00:00Z"),
      slotEnd: new Date("2030-05-01T10:30:00Z"),
      meetingPoint: "",
      message: "",
      createdAt: new Date(),
    });
    await runJobs();
    vi.mocked(sendMail).mockReset();

    const preview = await call("GET", "/me/deletion", cookie);
    expect(await preview.json()).toMatchObject({ comments: 2, meetings: 1 });
    expect((await call("DELETE", "/me", cookie)).status).toBe(204);

    expect(await repos.sessions.findById(solo.id)).toBeUndefined();
    expect(
      (await repos.sessions.findById(panel.id))?.hosts.map((h) => h.id)
    ).toEqual([other.id]);
    expect(await repos.sessionProposals.findById(idea.id)).toBeUndefined();
    expect(
      (await repos.sessionProposals.findById(shared.id))?.hosts.map((h) => h.id)
    ).toEqual([other.id]);
    expect(await repos.meetings.findById(meeting.id)).toBeUndefined();
    for (const { id } of comments)
      expect(await repos.comments.findById(id)).toBeUndefined();
    await runJobs();
    const told = vi
      .mocked(sendMail)
      .mock.calls.filter(([m]) => m.to === "attendee@test.example");
    expect(told.map(([m]) => m.subject)).toEqual([
      "Session deleted: Solo talk",
    ]);
  });

  it("refuses the last site admin and lets an admin go when another is left", async () => {
    const event = await createEvent();
    const { guest: admin, cookie } = await signedIn(event.id, "Admin");
    const { guests } = getRepositories();
    await guests.setSiteAdmin(admin.id, true);

    const refused = await call("DELETE", "/me", cookie);
    expect(refused.status).toBe(409);
    expect(await codeOf(refused)).toBe("siteAdmin.last");

    const second = await createGuest();
    await guests.setSiteAdmin(second.id, true);
    expect((await call("DELETE", "/me", cookie)).status).toBe(204);
    expect(await guests.findById(admin.id)).toBeUndefined();
  });
});
