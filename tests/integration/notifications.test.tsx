// @module-tag 013-US1
import type { ReactElement } from "react";
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

vi.mock("@/utils/mailer", () => ({
  sendMail: vi.fn(),
}));

import { render } from "@react-email/render";
import { DEFAULT_EMAIL_SETTINGS } from "@schellingboard/domain/guest";

import { getRepositories } from "@/db/container";
import { buildEmail, type EmailRecipe } from "@/emails/registry";
import { translatorFor } from "@/server/kernel/translator";
import { sendMail } from "@/utils/mailer";
import {
  notifyCohostsAdded,
  notifyGuest,
  notifyMeetingOutcome,
  notifyMeetingRequested,
  notifyProfileCommented,
  notifyProposalCommented,
  notifySessionChanged,
  notifySessionCommented,
  notifySessionDeleted,
  notifySessionLostHost,
} from "@/utils/notifications";

import {
  BY_TEST,
  deleteLoggedSession,
  updateLoggedSession,
} from "../helpers/changes";
import { resetTestDb, setupTestDb } from "../helpers/db";
import {
  createEvent,
  createGuest,
  createLocation,
  createProposal,
  createSession,
} from "../helpers/factories";
import { deliverQueued } from "../helpers/jobs";

const MESSAGE: EmailRecipe = {
  template: "proposalJoined",
  props: {
    title: "Workshop",
    joinerName: "Ari",
    proposalUrl: "https://site.example/e/proposals/p1",
  },
};

const NOW = new Date("2026-08-01T12:00:00.000Z");

const updateSession = async (...args: Parameters<typeof updateLoggedSession>) =>
  (await updateLoggedSession(...args))!;

const IN_APP = {
  notice: { id: "moved", message: "Your session moved" },
  url: "/e?viewSession=s1",
  at: NOW,
};

// React separates adjacent text nodes with `<!-- -->` comments in the
// rendered html, which would break substring assertions.
async function renderWithoutComments(body: ReactElement): Promise<string> {
  return (await render(body)).replaceAll("<!-- -->", "");
}

describe("notifyGuest", () => {
  beforeAll(() => setupTestDb());

  beforeEach(() => {
    resetTestDb();
    vi.mocked(sendMail).mockReset();
  });

  it("sends the email when the guest has the setting on", async () => {
    const guest = await createGuest({
      email: "on@test.example",
      emailSettings: { rsvpChange: true, hostChange: false, cohostAdd: false },
    });
    await notifyGuest(guest.id, "rsvpChange", MESSAGE, IN_APP);
    await deliverQueued();
    expect(sendMail).toHaveBeenCalledExactlyOnceWith({
      to: "on@test.example",
      ...buildEmail(MESSAGE, translatorFor(null)),
    });
  });

  it("does not send when the guest has the setting off", async () => {
    const guest = await createGuest({
      emailSettings: { rsvpChange: false, hostChange: true, cohostAdd: true },
    });
    await notifyGuest(guest.id, "rsvpChange", MESSAGE, IN_APP);
    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("consults the specific setting, not the others", async () => {
    const guest = await createGuest({
      email: "cohost@test.example",
      emailSettings: { rsvpChange: false, hostChange: false, cohostAdd: true },
    });
    await notifyGuest(guest.id, "cohostAdd", MESSAGE, IN_APP);
    await deliverQueued();
    expect(sendMail).toHaveBeenCalledExactlyOnceWith({
      to: "cohost@test.example",
      ...buildEmail(MESSAGE, translatorFor(null)),
    });
  });

  it("does nothing for an unknown guest id", async () => {
    await expect(
      notifyGuest("does-not-exist", "rsvpChange", MESSAGE, IN_APP)
    ).resolves.toBeUndefined();
    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
  });

  // The email settings govern the mail only: opting out of being emailed is
  // not a request to be uninformed inside the app.
  it("records the in-app notification even with the email setting off", async () => {
    const guest = await createGuest({ emailSettings: { rsvpChange: false } });

    await notifyGuest(guest.id, "rsvpChange", MESSAGE, IN_APP);

    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
    const listed = await getRepositories().notifications.listByGuest(guest.id);
    expect(listed).toHaveLength(1);
    expect(listed[0].type).toBe("rsvpChange");
    expect(listed[0].text).toBe("Your session moved");
    expect(listed[0].url).toBe("/e?viewSession=s1");
    expect(listed[0].readAt).toBeUndefined();
    // The caller's clock, not the wall clock: this is what the notification
    // and the thing it announces agree on when the dev clock is offset.
    expect(listed[0].createdAt).toEqual(NOW);
  });

  it("records it once and mails it too when the setting is on", async () => {
    const guest = await createGuest({ emailSettings: { rsvpChange: true } });

    await notifyGuest(guest.id, "rsvpChange", MESSAGE, IN_APP);

    await deliverQueued();
    expect(sendMail).toHaveBeenCalledOnce();
    expect(
      await getRepositories().notifications.listByGuest(guest.id)
    ).toHaveLength(1);
  });

  it("records nothing for an unknown guest id", async () => {
    await notifyGuest("does-not-exist", "rsvpChange", MESSAGE, IN_APP);

    expect(
      await getRepositories().notifications.listByGuest("does-not-exist")
    ).toHaveLength(0);
  });
});

describe("notifySessionChanged", () => {
  beforeAll(() => setupTestDb());

  beforeEach(() => {
    resetTestDb();
    vi.mocked(sendMail).mockReset();
    vi.stubEnv("SITE_URL", "https://site.example");
  });

  afterEach(() => vi.unstubAllEnvs());

  // A scheduled session in "Room A", Saturday 1 August 10:00–11:00 UTC, with
  // one RSVP'd guest.
  async function setup() {
    const event = await createEvent({ phase: "scheduling" });
    const roomA = await createLocation({ name: "Room A" });
    const roomB = await createLocation({ name: "Room B" });
    const guest = await createGuest({ email: "rsvper@test.example" });
    const session = await createSession(event.id, {
      title: "Fun Workshop",
      description: "A *hands-on* session.",
      locationIds: [roomA.id],
      startTime: new Date("2026-08-01T10:00:00Z"),
      endTime: new Date("2026-08-01T11:00:00Z"),
    });
    await getRepositories().rsvps.create({
      sessionId: session.id,
      guestId: guest.id,
    });
    return { event, roomA, roomB, guest, session };
  }

  it("emails RSVP'd guests the new and old time when the time changes", async () => {
    const { event, session } = await setup();
    const after = await updateSession(
      session.id,
      {
        startTime: new Date("2026-08-01T15:00:00Z"),
        endTime: new Date("2026-08-01T16:00:00Z"),
      },
      BY_TEST
    );

    await notifySessionChanged({
      before: session,
      after,
      changedById: null,
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).toHaveBeenCalledOnce();
    const message = vi.mocked(sendMail).mock.calls[0][0];
    expect(message.to).toBe("rsvper@test.example");
    expect(message.subject).toContain("Fun Workshop");
    const html = await renderWithoutComments(message.body);
    expect(html).toContain("Fun Workshop");
    expect(html).toContain("A session you RSVP’d to");
    // The description is not re-sent over email; the link is enough.
    expect(html).not.toContain("hands-on");
    expect(html).toContain("Saturday 1 August, 15:00–16:00");
    expect(html).toContain("(was Saturday 1 August, 10:00–11:00)");
    expect(html).toContain("Room A");
    // The location did not change, so no old location is given.
    expect(html.match(/\(was /g)).toHaveLength(1);
    // Links to the session, prefixed with SITE_URL.
    expect(html).toContain(
      `href="https://site.example/${event.slug}/sessions/${session.id}"`
    );
  });

  it("sends nothing when SITE_URL is not set (email is disabled then too)", async () => {
    vi.stubEnv("SITE_URL", "");
    const { session } = await setup();
    const after = await updateSession(
      session.id,
      {
        startTime: new Date("2026-08-01T15:00:00Z"),
        endTime: new Date("2026-08-01T16:00:00Z"),
      },
      BY_TEST
    );

    await notifySessionChanged({
      before: session,
      after,
      changedById: null,
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("does not throw, and sends nothing, when SITE_URL is invalid", async () => {
    vi.stubEnv("SITE_URL", "not-a-valid-url");
    const { session } = await setup();
    const after = await updateSession(
      session.id,
      {
        startTime: new Date("2026-08-01T15:00:00Z"),
        endTime: new Date("2026-08-01T16:00:00Z"),
      },
      BY_TEST
    );

    await expect(
      notifySessionChanged({
        before: session,
        after,
        changedById: null,
        now: NOW,
      })
    ).resolves.toBeUndefined();

    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
  });

  // The slot that just freed up is the useful half: someone told their session
  // moved may want to attend something else in the old slot, or host in it.
  it("names the old time as well as the new one in the app", async () => {
    const { session } = await setup();
    const host = await createGuest({ email: "host@test.example" });
    const withHost = await updateSession(
      session.id,
      {
        hostIds: [host.id],
      },
      BY_TEST
    );
    const after = await updateSession(
      session.id,
      {
        startTime: new Date("2026-08-01T15:00:00Z"),
        endTime: new Date("2026-08-01T16:00:00Z"),
      },
      BY_TEST
    );

    await notifySessionChanged({
      before: withHost,
      after,
      changedById: null,
      now: NOW,
    });

    const [notification] = await getRepositories().notifications.listByGuest(
      host.id
    );
    expect(notification.text).toMatch(/^Your session ".*" moved to /);
    expect(notification.text).toMatch(/\(was .+\)$/);
  });

  it("emails hosts, addressing them as hosts", async () => {
    const { session } = await setup();
    const host = await createGuest({ email: "host@test.example" });
    const withHost = await updateSession(
      session.id,
      {
        hostIds: [host.id],
      },
      BY_TEST
    );
    const after = await updateSession(
      session.id,
      {
        startTime: new Date("2026-08-01T15:00:00Z"),
        endTime: new Date("2026-08-01T16:00:00Z"),
      },
      BY_TEST
    );

    await notifySessionChanged({
      before: withHost,
      after,
      changedById: null,
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).toHaveBeenCalledTimes(2);
    const messages = vi.mocked(sendMail).mock.calls.map((call) => call[0]);
    const hostMessage = messages.find((m) => m.to === "host@test.example");
    const rsvperMessage = messages.find((m) => m.to === "rsvper@test.example");
    expect(hostMessage).toBeDefined();
    expect(rsvperMessage).toBeDefined();
    expect(await renderWithoutComments(hostMessage!.body)).toContain(
      "A session you’re hosting"
    );
    expect(await renderWithoutComments(rsvperMessage!.body)).toContain(
      "A session you RSVP’d to"
    );
  });

  it("gates host emails on hostChange, not rsvpChange", async () => {
    const { session } = await setup();
    const host = await createGuest({
      email: "host@test.example",
      emailSettings: { rsvpChange: false, cohostAdd: true, hostChange: true },
    });
    const withHost = await updateSession(
      session.id,
      {
        hostIds: [host.id],
      },
      BY_TEST
    );
    const after = await updateSession(
      session.id,
      {
        startTime: new Date("2026-08-01T15:00:00Z"),
        endTime: new Date("2026-08-01T16:00:00Z"),
      },
      BY_TEST
    );

    await notifySessionChanged({
      before: withHost,
      after,
      changedById: null,
      now: NOW,
    });

    // Host has rsvpChange off but hostChange on: they're still emailed.
    await deliverQueued();
    const recipients = vi.mocked(sendMail).mock.calls.map((c) => c[0].to);
    expect(recipients).toContain("host@test.example");
  });

  it("does not email a host who opted out of hostChange", async () => {
    const { session } = await setup();
    const host = await createGuest({
      email: "host@test.example",
      emailSettings: { rsvpChange: true, cohostAdd: true, hostChange: false },
    });
    const withHost = await updateSession(
      session.id,
      {
        hostIds: [host.id],
      },
      BY_TEST
    );
    const after = await updateSession(
      session.id,
      {
        startTime: new Date("2026-08-01T15:00:00Z"),
        endTime: new Date("2026-08-01T16:00:00Z"),
      },
      BY_TEST
    );

    await notifySessionChanged({
      before: withHost,
      after,
      changedById: null,
      now: NOW,
    });

    await deliverQueued();
    const recipients = vi.mocked(sendMail).mock.calls.map((c) => c[0].to);
    expect(recipients).not.toContain("host@test.example");
  });

  it("does not email the guest who made the change", async () => {
    const { session } = await setup();
    const host = await createGuest({ email: "host@test.example" });
    const withHost = await updateSession(
      session.id,
      {
        hostIds: [host.id],
      },
      BY_TEST
    );
    const after = await updateSession(
      session.id,
      {
        startTime: new Date("2026-08-01T15:00:00Z"),
        endTime: new Date("2026-08-01T16:00:00Z"),
      },
      BY_TEST
    );

    await notifySessionChanged({
      before: withHost,
      after,
      changedById: host.id,
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).toHaveBeenCalledOnce();
    expect(vi.mocked(sendMail).mock.calls[0][0].to).toBe("rsvper@test.example");
  });

  it("emails the new and old location when only the location changes", async () => {
    const { roomB, session } = await setup();
    const after = await updateSession(
      session.id,
      {
        locationIds: [roomB.id],
      },
      BY_TEST
    );

    await notifySessionChanged({
      before: session,
      after,
      changedById: null,
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).toHaveBeenCalledOnce();
    const html = await renderWithoutComments(
      vi.mocked(sendMail).mock.calls[0][0].body
    );
    expect(html).toContain("Room B");
    expect(html).toContain("(was Room A)");
    // The time did not change, so no old time is given.
    expect(html.match(/\(was /g)).toHaveLength(1);
  });

  it("does not email when neither time nor location changed", async () => {
    const { session } = await setup();
    const after = await updateSession(
      session.id,
      {
        title: "Renamed Workshop",
      },
      BY_TEST
    );

    await notifySessionChanged({
      before: session,
      after,
      changedById: null,
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("skips guests who opted out of session change emails", async () => {
    const { session } = await setup();
    const optedOut = await createGuest({
      email: "opted-out@test.example",
      emailSettings: { rsvpChange: false, hostChange: true, cohostAdd: true },
    });
    await getRepositories().rsvps.create({
      sessionId: session.id,
      guestId: optedOut.id,
    });
    const after = await updateSession(
      session.id,
      {
        startTime: new Date("2026-08-01T15:00:00Z"),
        endTime: new Date("2026-08-01T16:00:00Z"),
      },
      BY_TEST
    );

    await notifySessionChanged({
      before: session,
      after,
      changedById: null,
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).toHaveBeenCalledOnce();
    expect(vi.mocked(sendMail).mock.calls[0][0].to).toBe("rsvper@test.example");
  });

  it("sends the change email to hosts added by the same change too", async () => {
    const { session } = await setup();
    const newHost = await createGuest({ email: "new-host@test.example" });
    const after = await updateSession(
      session.id,
      {
        hostIds: [newHost.id],
        startTime: new Date("2026-08-01T15:00:00Z"),
        endTime: new Date("2026-08-01T16:00:00Z"),
      },
      BY_TEST
    );

    await notifySessionChanged({
      before: session,
      after,
      changedById: null,
      now: NOW,
    });

    await deliverQueued();
    const recipients = vi.mocked(sendMail).mock.calls.map((c) => c[0].to);
    expect(recipients.sort()).toEqual([
      "new-host@test.example",
      "rsvper@test.example",
    ]);
  });
});

describe("notifySessionDeleted", () => {
  beforeAll(() => setupTestDb());

  beforeEach(() => {
    resetTestDb();
    vi.mocked(sendMail).mockReset();
    vi.stubEnv("SITE_URL", "https://site.example");
  });

  afterEach(() => vi.unstubAllEnvs());

  it("emails hosts and RSVP'd attendees that the session was deleted", async () => {
    const event = await createEvent({ phase: "scheduling" });
    const room = await createLocation({ name: "Room A" });
    const host = await createGuest({ email: "host@test.example" });
    const attendee = await createGuest({ email: "attendee@test.example" });
    const session = await createSession(event.id, {
      title: "Fun Workshop",
      description: "A *hands-on* session.",
      hostIds: [host.id],
      locationIds: [room.id],
      startTime: new Date("2026-08-01T10:00:00Z"),
      endTime: new Date("2026-08-01T11:00:00Z"),
    });

    await notifySessionDeleted({
      session,
      rsvpGuestIds: [attendee.id],
      changedById: null,
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).toHaveBeenCalledTimes(2);
    const messages = vi.mocked(sendMail).mock.calls.map((call) => call[0]);
    const hostMessage = messages.find((m) => m.to === "host@test.example");
    const attendeeMessage = messages.find(
      (m) => m.to === "attendee@test.example"
    );
    expect(hostMessage?.subject).toBe("Session deleted: Fun Workshop");
    expect(attendeeMessage?.subject).toBe("Session deleted: Fun Workshop");

    const hostHtml = await renderWithoutComments(hostMessage!.body);
    const attendeeHtml = await renderWithoutComments(attendeeMessage!.body);
    expect(hostHtml).toContain("A session you");
    expect(hostHtml).toContain("hosting");
    expect(attendeeHtml).toContain("A session you RSVP");
    expect(hostHtml).toContain("has been deleted");
    expect(attendeeHtml).toContain("has been deleted");
    expect(hostHtml).not.toContain("hands-on");
    expect(hostHtml).toContain("Saturday 1 August, 10:00");
    expect(hostHtml).toContain("Room A");
    expect(hostHtml).toContain(
      `href="https://site.example/${event.slug}/schedule"`
    );
  });

  it("uses hostChange and rsvpChange settings for deletion recipients", async () => {
    const event = await createEvent({ phase: "scheduling" });
    const optedOutHost = await createGuest({
      email: "host-off@test.example",
      emailSettings: {
        hostChange: false,
        rsvpChange: true,
        cohostAdd: true,
      },
    });
    const optedOutAttendee = await createGuest({
      email: "rsvp-off@test.example",
      emailSettings: {
        hostChange: true,
        rsvpChange: false,
        cohostAdd: true,
      },
    });
    const optedInAttendee = await createGuest({
      email: "rsvp-on@test.example",
      emailSettings: {
        hostChange: false,
        rsvpChange: true,
        cohostAdd: false,
      },
    });
    const session = await createSession(event.id, {
      hostIds: [optedOutHost.id],
    });

    await notifySessionDeleted({
      session,
      rsvpGuestIds: [optedOutAttendee.id, optedInAttendee.id],
      changedById: null,
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).toHaveBeenCalledOnce();
    expect(vi.mocked(sendMail).mock.calls[0][0].to).toBe(
      "rsvp-on@test.example"
    );
  });
});

describe("notifyCohostsAdded", () => {
  beforeAll(() => setupTestDb());

  beforeEach(() => {
    resetTestDb();
    vi.mocked(sendMail).mockReset();
    vi.stubEnv("SITE_URL", "https://site.example");
  });

  afterEach(() => vi.unstubAllEnvs());

  // Same shape as the notifySessionChanged setup: a scheduled session in
  // "Room A" with one RSVP'd guest, plus a guest just added as co-host.
  async function setupWithCohost() {
    const event = await createEvent({ phase: "scheduling" });
    const roomA = await createLocation({ name: "Room A" });
    const rsvper = await createGuest({ email: "rsvper@test.example" });
    const cohost = await createGuest({ email: "cohost@test.example" });
    const owner = await createGuest({ email: "owner@test.example" });
    const session = await createSession(event.id, {
      title: "Fun Workshop",
      description: "A *hands-on* session.",
      locationIds: [roomA.id],
      startTime: new Date("2026-08-01T10:00:00Z"),
      endTime: new Date("2026-08-01T11:00:00Z"),
      hostIds: [owner.id, cohost.id],
    });
    await getRepositories().rsvps.create({
      sessionId: session.id,
      guestId: rsvper.id,
    });
    return { event, cohost, session };
  }

  it("does not throw, and sends nothing, when SITE_URL is invalid", async () => {
    vi.stubEnv("SITE_URL", "not-a-valid-url");
    const { cohost, session } = await setupWithCohost();

    await expect(
      notifyCohostsAdded({
        session,
        addedIds: [cohost.id],
        now: NOW,
      })
    ).resolves.toBeUndefined();

    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("emails newly added co-hosts the session details", async () => {
    const { event, cohost, session } = await setupWithCohost();

    await notifyCohostsAdded({
      session,
      addedIds: [cohost.id],
      now: NOW,
    });

    // Only the new co-host; RSVP'd guests are not involved.
    await deliverQueued();
    expect(sendMail).toHaveBeenCalledOnce();
    const message = vi.mocked(sendMail).mock.calls[0][0];
    expect(message.to).toBe("cohost@test.example");
    expect(message.subject).toContain("Fun Workshop");
    const html = await renderWithoutComments(message.body);
    expect(html).toContain("co-host");
    expect(html).not.toContain("hands-on");
    expect(html).toContain("Saturday 1 August, 10:00–11:00");
    expect(html).toContain("Room A");
    expect(html).toContain(
      `href="https://site.example/${event.slug}/sessions/${session.id}"`
    );
  });

  it("tells a sole host they are now the host, not a co-host", async () => {
    const { event, cohost } = await setupWithCohost();
    const session = await createSession(event.id, {
      title: "Fun Workshop",
      hostIds: [cohost.id],
    });

    await notifyCohostsAdded({
      session,
      addedIds: [cohost.id],
      now: NOW,
    });

    await deliverQueued();
    const message = vi.mocked(sendMail).mock.calls[0][0];
    expect(message.subject).toBe("You are now the host of: Fun Workshop");
    const html = await renderWithoutComments(message.body);
    expect(html).toContain("added as the host");
    expect(html).not.toContain("co-host");
    const [notification] = await getRepositories().notifications.listByGuest(
      cohost.id
    );
    expect(notification.text).toBe(
      'You were added as the host of "Fun Workshop"'
    );
  });

  it("does not email guests who were hosts already", async () => {
    const { session } = await setupWithCohost();

    await notifyCohostsAdded({
      session,
      addedIds: [],
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("skips guests who opted out of co-host emails", async () => {
    const { session } = await setupWithCohost();
    const optedOut = await createGuest({
      email: "opted-out@test.example",
      emailSettings: { rsvpChange: true, hostChange: true, cohostAdd: false },
    });
    const after = await updateSession(
      session.id,
      {
        hostIds: [optedOut.id],
      },
      BY_TEST
    );

    await notifyCohostsAdded({
      session: after,
      addedIds: [optedOut.id],
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
  });
});

describe("notifySessionLostHost", { tags: ["013-US4"] }, () => {
  beforeAll(() => setupTestDb());

  beforeEach(() => {
    resetTestDb();
    vi.mocked(sendMail).mockReset();
    vi.stubEnv("SITE_URL", "https://site.example");
  });

  afterEach(() => vi.unstubAllEnvs());

  async function setup() {
    const event = await createEvent({ phase: "scheduling" });
    const host = await createGuest({ email: "host@test.example" });
    const rsvper = await createGuest({ email: "rsvper@test.example" });
    const session = await createSession(event.id, {
      title: "Fun Workshop",
      hostIds: [host.id],
    });
    await getRepositories().rsvps.create({
      sessionId: session.id,
      guestId: rsvper.id,
    });
    return { event, host, rsvper, session };
  }

  it("tells RSVPers the session has no host now", async () => {
    const { event, rsvper, session } = await setup();
    const after = await updateSession(session.id, { hostIds: [] }, BY_TEST);

    await notifySessionLostHost({ before: session, after, now: NOW });

    await deliverQueued();
    expect(sendMail).toHaveBeenCalledOnce();
    const message = vi.mocked(sendMail).mock.calls[0][0];
    expect(message.to).toBe("rsvper@test.example");
    expect(message.subject).toBe("No host for: Fun Workshop");
    const html = await renderWithoutComments(message.body);
    expect(html).toContain("has no host");
    expect(html).toContain("cancelled");
    expect(html).toContain(
      `href="https://site.example/${event.slug}/sessions/${session.id}"`
    );
    const [notification] = await getRepositories().notifications.listByGuest(
      rsvper.id
    );
    expect(notification.text).toBe('"Fun Workshop" has no host now');
  });

  it("says nothing while a host is left, or if there was none", async () => {
    const { session } = await setup();
    const co = await createGuest();
    const both = await updateSession(
      session.id,
      { hostIds: [...session.hosts.map((h) => h.id), co.id] },
      BY_TEST
    );
    const one = await updateSession(session.id, { hostIds: [co.id] }, BY_TEST);
    const none = await updateSession(session.id, { hostIds: [] }, BY_TEST);

    await notifySessionLostHost({ before: session, after: both, now: NOW });
    await notifySessionLostHost({ before: both, after: one, now: NOW });
    await notifySessionLostHost({ before: none, after: none, now: NOW });

    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("says nothing about a session that is over", async () => {
    const { rsvper, session } = await setup();
    const over = await updateSession(
      session.id,
      {
        startTime: new Date("2026-07-01T10:00:00Z"),
        endTime: new Date("2026-07-01T11:00:00Z"),
      },
      BY_TEST
    );
    const after = await updateSession(over.id, { hostIds: [] }, BY_TEST);

    await notifySessionLostHost({ before: over, after, now: NOW });

    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
    expect(
      await getRepositories().notifications.listByGuest(rsvper.id)
    ).toEqual([]);
  });

  it("says nothing when someone has taken the session over meanwhile", async () => {
    const { session } = await setup();

    await notifySessionLostHost({
      before: session,
      after: { ...session, hosts: [] },
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("follows the RSVP-change preference", async () => {
    const { rsvper, session } = await setup();
    const quiet = await createGuest({
      email: "quiet@test.example",
      emailSettings: { rsvpChange: false },
    });
    await getRepositories().rsvps.create({
      sessionId: session.id,
      guestId: quiet.id,
    });
    await getRepositories().rsvps.deleteBySessionAndGuest(
      session.id,
      rsvper.id
    );
    const after = await updateSession(session.id, { hostIds: [] }, BY_TEST);

    await notifySessionLostHost({ before: session, after, now: NOW });

    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
  });
});

describe("notifyProposalCommented", () => {
  beforeAll(() => setupTestDb());

  beforeEach(() => {
    resetTestDb();
    vi.mocked(sendMail).mockReset();
    vi.stubEnv("SITE_URL", "https://site.example");
  });

  afterEach(() => vi.unstubAllEnvs());

  // A proposal hosted by host@test.example, already carrying one comment by
  // earlier@test.example.
  async function setup() {
    const event = await createEvent({ phase: "proposal" });
    const host = await createGuest({ email: "host@test.example" });
    const earlier = await createGuest({ email: "earlier@test.example" });
    const proposal = await createProposal(event.id, [host.id], {
      title: "Fun Workshop",
    });
    await addComment(proposal.id, earlier.id, "Sounds good");
    return { event, host, earlier, proposal };
  }

  async function addComment(
    proposalId: string,
    authorId: string,
    body: string
  ) {
    return getRepositories().proposalComments.create({
      subjectId: proposalId,
      authorId,
      body,
      createdTime: new Date("2026-08-01T10:00:00Z"),
    });
  }

  async function optIntoThread(guestId: string) {
    await getRepositories().guests.updateEmailSettings(guestId, {
      ...DEFAULT_EMAIL_SETTINGS,
      commentThread: true,
    });
  }

  it("emails the proposal's hosts and the opted-in earlier commenters", async () => {
    const { event, earlier, proposal } = await setup();
    await optIntoThread(earlier.id);
    const commenter = await createGuest({
      name: "Rosa Diaz",
      email: "commenter@test.example",
    });
    const posted = await addComment(
      proposal.id,
      commenter.id,
      "A *great* idea"
    );

    await notifyProposalCommented({
      proposalId: proposal.id,
      comment: posted,
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).toHaveBeenCalledTimes(2);
    const messages = vi.mocked(sendMail).mock.calls.map((call) => call[0]);
    const hostMessage = messages.find((m) => m.to === "host@test.example");
    const earlierMessage = messages.find(
      (m) => m.to === "earlier@test.example"
    );
    expect(hostMessage?.subject).toBe("New comment on: Fun Workshop");
    expect(earlierMessage).toBeDefined();

    const hostHtml = await renderWithoutComments(hostMessage!.body);
    expect(hostHtml).toContain("Rosa Diaz");
    expect(hostHtml).toContain("proposal you");
    // The comment itself is not re-sent over email; the link is enough.
    expect(hostHtml).not.toContain("great");
    expect(hostHtml).toContain(
      `href="https://site.example/${event.slug}/proposals/${proposal.id}#comment-${posted.id}"`
    );

    const earlierHtml = await renderWithoutComments(earlierMessage!.body);
    expect(earlierHtml).toContain("commented on");
  });

  it("does not email the guest who wrote the comment", async () => {
    const { host, proposal } = await setup();
    const posted = await addComment(proposal.id, host.id, "My own thoughts");

    await notifyProposalCommented({
      proposalId: proposal.id,
      comment: posted,
      now: NOW,
    });

    await deliverQueued();
    const recipients = vi.mocked(sendMail).mock.calls.map((c) => c[0].to);
    expect(recipients).not.toContain("host@test.example");
  });

  it("leaves earlier commenters alone by default", async () => {
    const { proposal } = await setup();
    const commenter = await createGuest({ email: "commenter@test.example" });
    const posted = await addComment(proposal.id, commenter.id, "Hello");

    await notifyProposalCommented({
      proposalId: proposal.id,
      comment: posted,
      now: NOW,
    });

    await deliverQueued();
    const recipients = vi.mocked(sendMail).mock.calls.map((c) => c[0].to);
    expect(recipients).toEqual(["host@test.example"]);
  });

  it("skips a host who opted out of proposal comment emails", async () => {
    const event = await createEvent({ phase: "proposal" });
    const host = await createGuest({
      email: "host-off@test.example",
      emailSettings: { proposalComment: false },
    });
    const proposal = await createProposal(event.id, [host.id]);
    const commenter = await createGuest({ email: "commenter@test.example" });
    const posted = await addComment(proposal.id, commenter.id, "Hello");

    await notifyProposalCommented({
      proposalId: proposal.id,
      comment: posted,
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("emails a host once, even when they also commented earlier", async () => {
    const { host, proposal } = await setup();
    await optIntoThread(host.id);
    await addComment(proposal.id, host.id, "Looking forward to it");
    const commenter = await createGuest({ email: "commenter@test.example" });
    const posted = await addComment(proposal.id, commenter.id, "Hello");

    await notifyProposalCommented({
      proposalId: proposal.id,
      comment: posted,
      now: NOW,
    });

    await deliverQueued();
    const recipients = vi.mocked(sendMail).mock.calls.map((c) => c[0].to);
    expect(recipients.filter((to) => to === "host@test.example")).toHaveLength(
      1
    );
  });

  it("sends nothing when SITE_URL is not set", async () => {
    vi.stubEnv("SITE_URL", "");
    const { proposal } = await setup();
    const commenter = await createGuest({ email: "commenter@test.example" });
    const posted = await addComment(proposal.id, commenter.id, "Hello");

    await notifyProposalCommented({
      proposalId: proposal.id,
      comment: posted,
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("does not throw when the proposal is gone", async () => {
    const { proposal } = await setup();
    const commenter = await createGuest({ email: "commenter@test.example" });
    const posted = await addComment(proposal.id, commenter.id, "Hello");
    await getRepositories().sessionProposals.delete(proposal.id);

    await expect(
      notifyProposalCommented({
        proposalId: proposal.id,
        comment: posted,
        now: NOW,
      })
    ).resolves.toBeUndefined();
    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
  });
});

describe("notifySessionCommented", () => {
  beforeAll(() => setupTestDb());

  beforeEach(() => {
    resetTestDb();
    vi.mocked(sendMail).mockReset();
    vi.stubEnv("SITE_URL", "https://site.example");
  });

  afterEach(() => vi.unstubAllEnvs());

  // A session hosted by host@test.example, already carrying one comment by
  // earlier@test.example.
  async function setup() {
    const event = await createEvent({ phase: "scheduling" });
    const host = await createGuest({ email: "host@test.example" });
    const earlier = await createGuest({ email: "earlier@test.example" });
    const session = await createSession(event.id, {
      title: "Hallway Track",
      hostIds: [host.id],
    });
    await addComment(session.id, earlier.id, "See you there");
    return { event, host, earlier, session };
  }

  async function addComment(sessionId: string, authorId: string, body: string) {
    return getRepositories().sessionComments.create({
      subjectId: sessionId,
      authorId,
      body,
      createdTime: new Date("2026-08-01T10:00:00Z"),
    });
  }

  it("emails the session's hosts and the opted-in earlier commenters", async () => {
    const { event, earlier, session } = await setup();
    await getRepositories().guests.updateEmailSettings(earlier.id, {
      ...DEFAULT_EMAIL_SETTINGS,
      commentThread: true,
    });
    const commenter = await createGuest({
      name: "Rosa Diaz",
      email: "commenter@test.example",
    });
    const posted = await addComment(session.id, commenter.id, "A *great* room");

    await notifySessionCommented({
      sessionId: session.id,
      comment: posted,
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).toHaveBeenCalledTimes(2);
    const messages = vi.mocked(sendMail).mock.calls.map((call) => call[0]);
    const hostMessage = messages.find((m) => m.to === "host@test.example");
    expect(hostMessage?.subject).toBe("New comment on: Hallway Track");

    const hostHtml = await render(hostMessage!.body);
    expect(hostHtml).toContain("Rosa Diaz");
    expect(hostHtml).toContain("session you");
    expect(hostHtml).not.toContain("great");
    expect(hostHtml).toContain(
      `href="https://site.example/${event.slug}/sessions/${session.id}#comment-${posted.id}"`
    );
  });

  it("does not email the guest who wrote the comment", async () => {
    const { host, session } = await setup();
    const posted = await addComment(session.id, host.id, "My own thoughts");

    await notifySessionCommented({
      sessionId: session.id,
      comment: posted,
      now: NOW,
    });

    await deliverQueued();
    const recipients = vi.mocked(sendMail).mock.calls.map((c) => c[0].to);
    expect(recipients).not.toContain("host@test.example");
  });

  // In-app notifications are stored site-relative, so they survive the site
  // moving and still work where SITE_URL is unset — which is exactly the
  // instance that has no email either.
  it("stores the in-app link as a path, not an absolute URL", async () => {
    const { event, host, session } = await setup();
    const commenter = await createGuest({ name: "Rosa Diaz" });
    const posted = await addComment(session.id, commenter.id, "Nice");

    await notifySessionCommented({
      sessionId: session.id,
      comment: posted,
      now: NOW,
    });

    const [notification] = await getRepositories().notifications.listByGuest(
      host.id
    );
    expect(notification.url).toBe(
      `/${event.slug}/sessions/${session.id}#comment-${posted.id}`
    );
    expect(notification.text).toBe('Rosa Diaz commented on "Hallway Track"');
  });

  it("still notifies in-app when SITE_URL is unset, where email cannot go", async () => {
    vi.stubEnv("SITE_URL", "");
    const { host, session } = await setup();
    const commenter = await createGuest({ name: "Rosa Diaz" });
    const posted = await addComment(session.id, commenter.id, "Nice");

    await notifySessionCommented({
      sessionId: session.id,
      comment: posted,
      now: NOW,
    });

    const listed = await getRepositories().notifications.listByGuest(host.id);
    expect(listed).toHaveLength(1);
    expect(listed[0].url).toMatch(/^\//);
  });

  it("leaves earlier commenters alone by default", async () => {
    const { session } = await setup();
    const commenter = await createGuest({ email: "commenter@test.example" });
    const posted = await addComment(session.id, commenter.id, "Hello");

    await notifySessionCommented({
      sessionId: session.id,
      comment: posted,
      now: NOW,
    });

    await deliverQueued();
    const recipients = vi.mocked(sendMail).mock.calls.map((c) => c[0].to);
    expect(recipients).toEqual(["host@test.example"]);
  });

  it("skips a host who opted out of session comment emails", async () => {
    const event = await createEvent({ phase: "scheduling" });
    const host = await createGuest({
      email: "host-off@test.example",
      emailSettings: { sessionComment: false },
    });
    const session = await createSession(event.id, { hostIds: [host.id] });
    const commenter = await createGuest({ email: "commenter@test.example" });
    const posted = await addComment(session.id, commenter.id, "Hello");

    await notifySessionCommented({
      sessionId: session.id,
      comment: posted,
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("does not throw when the session is gone", async () => {
    const { session } = await setup();
    const commenter = await createGuest({ email: "commenter@test.example" });
    const posted = await addComment(session.id, commenter.id, "Hello");
    await deleteLoggedSession(session.id, BY_TEST);

    await expect(
      notifySessionCommented({
        sessionId: session.id,
        comment: posted,
        now: NOW,
      })
    ).resolves.toBeUndefined();
    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
  });
});

describe("notifyProfileCommented", () => {
  beforeAll(() => setupTestDb());

  beforeEach(() => {
    resetTestDb();
    vi.mocked(sendMail).mockReset();
    vi.stubEnv("SITE_URL", "https://site.example");
  });

  afterEach(() => vi.unstubAllEnvs());

  // owner@test.example's profile, already carrying one comment by
  // earlier@test.example.
  async function setup() {
    const event = await createEvent();
    inEvent = event.id;
    inSlug = event.slug;
    const owner = await createGuest({
      eventId: event.id,
      name: "Amy Santiago",
      email: "owner@test.example",
    });
    const earlier = await createGuest({ email: "earlier@test.example" });
    await addComment(owner.id, earlier.id, "Nice to meet you");
    return { owner, earlier };
  }

  let inEvent = "";
  let inSlug = "";

  async function addComment(profileId: string, authorId: string, body: string) {
    return getRepositories().profileComments.create({
      subjectId: profileId,
      eventId: inEvent,
      authorId,
      body,
      createdTime: new Date("2026-08-01T10:00:00Z"),
    });
  }

  it("emails the profile's owner and the opted-in earlier commenters", async () => {
    const { owner, earlier } = await setup();
    await getRepositories().guests.updateEmailSettings(earlier.id, {
      ...DEFAULT_EMAIL_SETTINGS,
      commentThread: true,
    });
    const commenter = await createGuest({
      name: "Rosa Diaz",
      email: "commenter@test.example",
    });
    const posted = await addComment(owner.id, commenter.id, "Say *hi*");

    await notifyProfileCommented({
      profileId: owner.id,
      eventId: inEvent,
      comment: posted,
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).toHaveBeenCalledTimes(2);
    const messages = vi.mocked(sendMail).mock.calls.map((call) => call[0]);
    const ownerMessage = messages.find((m) => m.to === "owner@test.example");
    expect(ownerMessage?.subject).toBe("New comment on your profile");

    const ownerHtml = await render(ownerMessage!.body);
    expect(ownerHtml).toContain("Rosa Diaz");
    expect(ownerHtml).not.toContain("Say");
    expect(ownerHtml).toContain(
      `href="https://site.example/${inSlug}/people/${owner.id}#comment-${posted.id}"`
    );

    const earlierMessage = messages.find(
      (m) => m.to === "earlier@test.example"
    );
    expect(earlierMessage?.subject).toBe(
      "New comment on: Amy Santiago's profile"
    );
  });

  it("does not email the guest who wrote the comment", async () => {
    const { owner } = await setup();
    const posted = await addComment(owner.id, owner.id, "A note to myself");

    await notifyProfileCommented({
      profileId: owner.id,
      eventId: inEvent,
      comment: posted,
      now: NOW,
    });

    await deliverQueued();
    const recipients = vi.mocked(sendMail).mock.calls.map((c) => c[0].to);
    expect(recipients).not.toContain("owner@test.example");
  });

  it("leaves earlier commenters alone by default", async () => {
    const { owner } = await setup();
    const commenter = await createGuest({ email: "commenter@test.example" });
    const posted = await addComment(owner.id, commenter.id, "Hello");

    await notifyProfileCommented({
      profileId: owner.id,
      eventId: inEvent,
      comment: posted,
      now: NOW,
    });

    await deliverQueued();
    const recipients = vi.mocked(sendMail).mock.calls.map((c) => c[0].to);
    expect(recipients).toEqual(["owner@test.example"]);
  });

  it("skips an owner who opted out of profile comment emails", async () => {
    const event = await createEvent();
    inEvent = event.id;
    const owner = await createGuest({
      eventId: event.id,
      email: "owner-off@test.example",
      emailSettings: { profileComment: false },
    });
    const commenter = await createGuest({ email: "commenter@test.example" });
    const posted = await addComment(owner.id, commenter.id, "Hello");

    await notifyProfileCommented({
      profileId: owner.id,
      eventId: inEvent,
      comment: posted,
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("does not throw when the profile is gone", async () => {
    const { owner } = await setup();
    const commenter = await createGuest({ email: "commenter@test.example" });
    const posted = await addComment(owner.id, commenter.id, "Hello");
    await getRepositories().guests.delete(owner.id);

    await expect(
      notifyProfileCommented({
        profileId: owner.id,
        eventId: inEvent,
        comment: posted,
        now: NOW,
      })
    ).resolves.toBeUndefined();
    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
  });
});

describe("meeting notifications", () => {
  beforeAll(() => setupTestDb());

  beforeEach(() => {
    resetTestDb();
    vi.mocked(sendMail).mockReset();
    vi.stubEnv("SITE_URL", "https://site.example");
  });

  afterEach(() => vi.unstubAllEnvs());

  // A pending request from Ada to Grace, half an hour at the coffee bar.
  async function setupRequest(patch?: { timezone?: string }) {
    const event = await createEvent({ phase: "scheduling" });
    if (patch?.timezone) {
      await getRepositories().events.update(event.id, {
        timezone: patch.timezone,
      });
    }
    const requester = await createGuest({
      name: "Ada",
      email: "ada@test.example",
    });
    const recipient = await createGuest({
      name: "Grace",
      email: "grace@test.example",
    });
    const meeting = await getRepositories().meetings.create({
      eventId: event.id,
      requesterId: requester.id,
      recipientId: recipient.id,
      slotStart: new Date("2026-08-02T13:00:00.000Z"),
      slotEnd: new Date("2026-08-02T13:30:00.000Z"),
      meetingPoint: "Coffee bar",
      message: "the attendance model",
      createdAt: NOW,
    });
    const reloaded = await getRepositories().events.findById(event.id);
    return { event: reloaded!, requester, recipient, meeting };
  }

  it("emails the recipient when they are asked", async () => {
    const { event, meeting } = await setupRequest();

    await notifyMeetingRequested({ meeting, now: NOW });

    await deliverQueued();
    expect(sendMail).toHaveBeenCalledOnce();
    const message = vi.mocked(sendMail).mock.calls[0][0];
    expect(message.to).toBe("grace@test.example");
    expect(message.subject).toContain("Ada");
    const html = await render(message.body);
    expect(html).toContain("Sunday 2 August, 13:10–13:30");
    expect(html).toContain("Coffee bar");
    expect(html).toContain(
      `href="https://site.example/${event.slug}/meetings/${meeting.id}"`
    );
  });

  // The line of context stays on the site, as comment text does.
  it("leaves the requester's message out of the email", async () => {
    const { meeting } = await setupRequest();

    await notifyMeetingRequested({ meeting, now: NOW });

    await deliverQueued();
    const html = await render(vi.mocked(sendMail).mock.calls[0][0].body);
    expect(html).not.toContain("attendance model");
  });

  it("says the time in the event's timezone", async () => {
    const { meeting } = await setupRequest({ timezone: "Pacific/Auckland" });

    await notifyMeetingRequested({ meeting, now: NOW });

    await deliverQueued();
    const html = await render(vi.mocked(sendMail).mock.calls[0][0].body);
    expect(html).toContain("Monday 3 August, 01:10–01:30");
  });

  it("skips the mail for a recipient who opted out, keeping the notification", async () => {
    const { event, meeting, recipient } = await setupRequest();
    await getRepositories().guests.updateEmailSettings(recipient.id, {
      ...DEFAULT_EMAIL_SETTINGS,
      meetingRequest: false,
    });

    await notifyMeetingRequested({ meeting, now: NOW });

    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
    const [notification] = await getRepositories().notifications.listByGuest(
      recipient.id
    );
    expect(notification.text).toContain("Ada");
    expect(notification.url).toBe(`/${event.slug}/meetings/${meeting.id}`);
  });

  it("tells the requester when the recipient answers", async () => {
    const { meeting, requester } = await setupRequest();

    await notifyMeetingOutcome({
      meeting,
      outcome: "accepted",
      actorId: meeting.recipientId,
      now: NOW,
    });

    await deliverQueued();
    expect(sendMail).toHaveBeenCalledOnce();
    expect(vi.mocked(sendMail).mock.calls[0][0].to).toBe("ada@test.example");
    const [notification] = await getRepositories().notifications.listByGuest(
      requester.id
    );
    expect(notification.type).toBe("meetingResponse");
    expect(notification.text).toContain("Grace accepted");
  });

  // Either party can cancel, so who is left to tell depends on who acted.
  it("tells the recipient when the requester cancels", async () => {
    const { meeting, recipient } = await setupRequest();

    await notifyMeetingOutcome({
      meeting,
      outcome: "canceled",
      actorId: meeting.requesterId,
      now: NOW,
    });

    await deliverQueued();
    expect(vi.mocked(sendMail).mock.calls[0][0].to).toBe("grace@test.example");
    const [notification] = await getRepositories().notifications.listByGuest(
      recipient.id
    );
    expect(notification.text).toContain("Ada canceled");
  });

  it("does not throw when the event is gone", async () => {
    const { event, meeting } = await setupRequest();
    await getRepositories().events.delete(event.id);

    await expect(
      notifyMeetingRequested({ meeting, now: NOW })
    ).resolves.toBeUndefined();
    await deliverQueued();
    expect(sendMail).not.toHaveBeenCalled();
  });
});
