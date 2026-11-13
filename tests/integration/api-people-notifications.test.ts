import { DEFAULT_EMAIL_SETTINGS } from "@schellingboard/domain/guest";
import fs from "fs";
import os from "os";
import path from "path";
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
import { DELETE, GET, POST, PUT } from "@/tests/helpers/v1-route";
import { TIME_OFFSET_COOKIE } from "@/utils/dev-clock";

import { createAdminAuthCookie } from "../helpers/admin-cookie";
import { resetTestDb, setupTestDb } from "../helpers/db";
import {
  createEvent,
  createGuest,
  createProposal,
  createSession,
} from "../helpers/factories";
import { GUEST_COOKIE_NAME, openGuestValue } from "../helpers/guest-cookie";
import { createImageFile } from "../helpers/utils";

const VALID_SECRET = "0123456789abcdef0123456789abcdef";
const HANDLERS = { GET, POST, PUT, DELETE } as const;

const adminCookie = async () => {
  const admin = await createAdminAuthCookie();
  return `${admin.name}=${admin.value}`;
};

function call(
  method: keyof typeof HANDLERS,
  urlPath: string,
  {
    body,
    form,
    cookie,
    key,
  }: { body?: unknown; form?: FormData; cookie?: string; key?: string } = {}
) {
  const headers: Record<string, string> = {};
  if (body !== undefined) headers["content-type"] = "application/json";
  if (cookie) headers.cookie = cookie;
  if (key) headers["idempotency-key"] = key;
  return HANDLERS[method](
    new Request(`http://test/api/v1${urlPath}`, {
      method,
      headers,
      body: form ?? (body === undefined ? undefined : JSON.stringify(body)),
    })
  );
}

const asGuest = (id: string) => `${GUEST_COOKIE_NAME}=${openGuestValue(id)}`;

async function avatarForm(size: number, expectedVersion = 1) {
  const form = new FormData();
  form.set("avatar", await createImageFile(size, size, "me.png"));
  form.set("expectedVersion", String(expectedVersion));
  return form;
}

const DEVICE = {
  endpoint: "https://push.example/this-phone",
  p256dh:
    "BNcRdreALRFXTkOOUHK1EtK2wtaz5Ry4YfYCA_0QTpQtUbVlUls0VJXg7A8u-Ts1XbjhazAkj7I99e8QcYP7DkM",
  auth: "tBHItJI5svbpez7KI4CCXg",
};
const endpointQuery = `endpoint=${encodeURIComponent(DEVICE.endpoint)}`;

let uploadsDir: string;

beforeAll(() => setupTestDb());
beforeEach(() => {
  resetTestDb();
  vi.stubEnv("AUTH_SECRET", VALID_SECRET);
  uploadsDir = fs.mkdtempSync(path.join(os.tmpdir(), "uploads-test-"));
  vi.stubEnv("SB_UPLOADS_DIR", uploadsDir);
});
afterEach(() => {
  vi.unstubAllEnvs();
  fs.rmSync(uploadsDir, { recursive: true, force: true });
});

describe("/api/v1 profiles", () => {
  it(
    "lists an event's guests' public profiles page by page, in id order",
    { tags: ["019-US8"] },
    async () => {
      const event = await createEvent();
      const [a, b, c] = (
        await Promise.all(
          ["Ada", "Bo", "Cy"].map((name) =>
            createGuest({
              name,
              email: `${name}@example.com`,
              eventId: event.id,
            })
          )
        )
      ).sort((x, y) => (x.id < y.id ? -1 : 1));
      await createGuest({ name: "Elsewhere" });
      const list = (query: string, cookie = asGuest(a.id)) =>
        call("GET", `/guests?eventId=${event.id}${query}`, { cookie });

      const first = await list("&limit=2");
      expect(first.status).toBe(200);
      const text = await first.text();
      expect(text).not.toContain("@example.com");
      const page = JSON.parse(text) as {
        items: { id: string; name: string }[];
        nextCursor: string;
      };
      expect(page.items.map((g) => g.id)).toEqual([a.id, b.id]);
      expect(page.items[0]).toMatchObject({ name: a.name, version: 1 });
      expect(await (await list(`&cursor=${page.nextCursor}`)).json()).toEqual({
        items: [expect.objectContaining({ id: c.id })],
        nextCursor: null,
      });

      const missing = await call("GET", "/guests?eventId=nope", {
        cookie: asGuest(a.id),
      });
      expect(missing.status).toBe(404);
      expect(await missing.json()).toMatchObject({ code: "event.notFound" });
    }
  );

  it(
    "lists an event's guests to its guests and admins only",
    { tags: ["019-US8"] },
    async () => {
      const event = await createEvent();
      const member = await createGuest({ eventId: event.id });
      const outsider = await createGuest();
      const admin = await createAdminAuthCookie();
      const status = async (cookie?: string) =>
        (await call("GET", `/guests?eventId=${event.id}`, { cookie })).status;

      expect(await status(asGuest(member.id))).toBe(200);
      expect(await status(`${admin.name}=${admin.value}`)).toBe(200);
      expect(await status(asGuest(outsider.id))).toBe(403);
      expect(await status()).toBe(403);
    }
  );

  it(
    "serves a public profile without the email, and 404s an unknown guest",
    { tags: ["011-US1"] },
    async () => {
      const ada = await createGuest({ name: "Ada", email: "ada@example.com" });

      const res = await call("GET", `/guests/${ada.id}`, {
        cookie: await adminCookie(),
      });
      expect(res.status).toBe(200);
      const text = await res.text();
      expect(JSON.parse(text)).toMatchObject({
        id: ada.id,
        name: "Ada",
        avatarUrl: null,
        profileUpdatedAt: null,
      });
      expect(text).not.toContain("ada@example.com");
      expect(text).not.toContain("emailSettings");

      const missing = await call("GET", "/guests/nope");
      expect(missing.status).toBe(404);
      expect(await missing.json()).toMatchObject({ code: "profile.notFound" });
    }
  );

  it(
    "lists every guest of the site for anyone, with host and 1-on-1 flags and no email",
    { tags: ["011-US3"] },
    async () => {
      const host = await createGuest({
        name: "Host Person",
        email: "host@example.com",
      });
      await createGuest({ name: "Plain Person" });
      const locked = await createGuest({ name: "Locked Person" });
      await getRepositories().guests.setAuthProtection(locked.id, {
        authProtected: true,
        passwordHash: null,
      });
      const event = await createEvent();
      await createSession(event.id, { hostIds: [host.id] });
      await getRepositories().events.update(event.id, {
        meetingsEnabled: true,
      });
      const open = await createGuest({
        name: "Open Person",
        eventId: event.id,
      });
      await getRepositories().meetingAvailability.replaceForGuest(
        open.id,
        event.id,
        [new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)]
      );

      const res = await call("GET", "/attendees?limit=1", {
        cookie: await adminCookie(),
      });
      expect(res.status).toBe(200);
      type Page = {
        items: {
          name: string;
          isHost: boolean;
          openToMeetings: boolean;
          authProtected: boolean;
          version: number;
        }[];
        nextCursor: string;
      };
      const first = (await res.json()) as Page;
      expect(first.items).toHaveLength(1);

      const rest = await call(
        "GET",
        `/attendees?cursor=${encodeURIComponent(first.nextCursor)}`,
        { cookie: await adminCookie() }
      );
      const text = await rest.text();
      const all = [...first.items, ...(JSON.parse(text) as Page).items];
      expect(
        Object.fromEntries(all.map((a) => [a.name, a.isHost]))
      ).toMatchObject({ "Host Person": true, "Plain Person": false });
      expect(
        Object.fromEntries(all.map((a) => [a.name, a.openToMeetings]))
      ).toMatchObject({ "Open Person": true, "Plain Person": false });
      expect(
        Object.fromEntries(all.map((a) => [a.name, a.authProtected]))
      ).toMatchObject({ "Locked Person": true, "Plain Person": false });
      expect(all.every((a) => Number.isInteger(a.version))).toBe(true);
      expect(text).not.toContain("host@example.com");
    }
  );

  it(
    "lists what a guest hosts and proposes across events, with the event's address",
    { tags: ["011-US4"] },
    async () => {
      const ada = await createGuest({ name: "Ada" });
      const one = await createEvent({ name: "Spring Camp" });
      const two = await createEvent({ name: "Autumn Camp" });
      const session = await createSession(one.id, {
        title: "Hosted talk",
        hostIds: [ada.id],
      });
      await createSession(one.id, { title: "Someone else's" });
      const proposal = await createProposal(two.id, [ada.id], {
        title: "Proposed talk",
      });

      const res = await call("GET", `/guests/${ada.id}/activity`, {
        cookie: await adminCookie(),
      });

      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({
        hosting: [
          { id: session.id, title: "Hosted talk", eventSlug: "Spring-Camp" },
        ],
        proposals: [
          { id: proposal.id, title: "Proposed talk", eventSlug: "Autumn-Camp" },
        ],
      });
      const missing = await call("GET", "/guests/nope/activity");
      expect(missing.status).toBe(404);
    }
  );

  it(
    "saves the caller's profile, and refuses nobody as a problem",
    { tags: ["011-US1"] },
    async () => {
      const ada = await createGuest({ name: "Ada" });
      const profile = {
        name: "Ada L.",
        languages: ["English", ""],
        expectedVersion: 1,
      };

      const saved = await call("PUT", "/me/profile", {
        cookie: asGuest(ada.id),
        body: profile,
      });
      expect(saved.status).toBe(200);
      expect(await saved.json()).toMatchObject({
        name: "Ada L.",
        languages: ["English"],
        version: 2,
      });

      const refused = await call("PUT", "/me/profile", { body: profile });
      expect(refused.status).toBe(403);
      expect(refused.headers.get("content-type")).toBe(
        "application/problem+json"
      );
      expect(await refused.json()).toMatchObject({ code: "guest.unselected" });
    }
  );

  it(
    "reads the caller's own profile, and refuses nobody as a problem",
    { tags: ["011-US1"] },
    async () => {
      const ada = await createGuest({ name: "Ada" });
      await createGuest({ name: "Bea" });

      const own = await call("GET", "/me/profile", { cookie: asGuest(ada.id) });
      expect(own.status).toBe(200);
      const body = (await own.json()) as object;
      expect(body).toMatchObject({ id: ada.id, name: "Ada", version: 1 });
      expect(body).not.toHaveProperty("isHost");

      const refused = await call("GET", "/me/profile");
      expect(refused.status).toBe(403);
      expect(await refused.json()).toMatchObject({ code: "guest.unselected" });
    }
  );

  it(
    "uploads a photo as multipart, replays a byte-identical retry, and removes it",
    { tags: ["011-US2", "019-US2"] },
    async () => {
      const ada = await createGuest({ name: "Ada" });
      const form = await avatarForm(256);
      // The same Request body bytes, boundary included, for both attempts.
      const encoded = new Response(form);
      const contentType = encoded.headers.get("content-type")!;
      const raw = await encoded.arrayBuffer();
      const upload = () =>
        PUT(
          new Request("http://test/api/v1/me/avatar", {
            method: "PUT",
            headers: {
              cookie: asGuest(ada.id),
              "idempotency-key": "photo-1",
              "content-type": contentType,
            },
            body: raw,
          })
        );

      const uploaded = await upload();
      expect(uploaded.status).toBe(200);
      const body = (await uploaded.json()) as { avatarUrl: string };
      expect(body.avatarUrl).toMatch(/^\/media\/avatars\/.+\.png$/);
      expect(await (await upload()).json()).toEqual(body);

      const removed = await call("DELETE", "/me/avatar?expectedVersion=2", {
        cookie: asGuest(ada.id),
      });
      expect(removed.status).toBe(200);
      expect(await removed.json()).toMatchObject({
        avatarUrl: null,
        version: 3,
      });
      expect(
        (await getRepositories().guests.findById(ada.id))?.avatarUrl ?? null
      ).toBeNull();
    }
  );

  it(
    "refuses profile and photo edits made from an outdated version, answering with the profile as it is",
    { tags: ["011-US1", "011-US2", "019-US7"] },
    async () => {
      const ada = await createGuest({ name: "Ada" });
      const me = asGuest(ada.id);
      const save = (name: string, expectedVersion: number) =>
        call("PUT", "/me/profile", {
          cookie: me,
          body: { name, expectedVersion },
        });
      expect(await (await save("Ada L.", 1)).json()).toMatchObject({
        version: 2,
      });
      expect(await (await save("Ada L.", 2)).json()).toMatchObject({
        version: 2,
      });
      await getRepositories().guests.assignToEvent((await createEvent()).id, [
        ada.id,
      ]);

      const stale = [
        await save("Ada Lovelace", 1),
        await call("PUT", "/me/avatar", {
          cookie: me,
          form: await avatarForm(256, 1),
        }),
        await call("DELETE", "/me/avatar?expectedVersion=1", { cookie: me }),
      ];

      for (const res of stale) {
        expect(res.status).toBe(409);
        expect(await res.json()).toMatchObject({
          code: "profile.versionConflict",
          current: { id: ada.id, name: "Ada L.", version: 2 },
        });
      }
      expect(
        fs.readdirSync(uploadsDir, { recursive: true })
      ).not.toContainEqual(expect.stringMatching(/\.png$/));
      expect(await getRepositories().guests.findById(ada.id)).toMatchObject({
        name: "Ada L.",
        avatarUrl: null,
        profileVersion: 2,
      });
    }
  );

  it("refuses profile and photo edits without expectedVersion", async () => {
    const me = asGuest((await createGuest()).id);
    const photo = new FormData();
    photo.set("avatar", await createImageFile(256, 256, "me.png"));
    for (const res of [
      await call("PUT", "/me/profile", { cookie: me, body: { name: "Ada" } }),
      await call("PUT", "/me/avatar", { cookie: me, form: photo }),
      await call("DELETE", "/me/avatar", { cookie: me }),
    ]) {
      expect(res.status).toBe(400);
      expect(await res.json()).toMatchObject({
        code: "request.invalid",
        errors: [expect.objectContaining({ path: "expectedVersion" })],
      });
    }
  });

  it(
    "answers an unusable photo with avatar.invalid, and an unparsable body with request.invalid",
    { tags: ["011-US2"] },
    async () => {
      const ada = await createGuest({ name: "Ada" });

      const res = await call("PUT", "/me/avatar", {
        cookie: asGuest(ada.id),
        form: (() => {
          const form = new FormData();
          form.set("avatar", new File(["not a picture"], "me.png"));
          form.set("expectedVersion", "1");
          return form;
        })(),
      });
      expect(res.status).toBe(400);
      expect(await res.json()).toMatchObject({
        code: "avatar.invalid",
        errors: [expect.objectContaining({ path: "avatar" })],
      });

      const garbled = await PUT(
        new Request("http://test/api/v1/me/avatar", {
          method: "PUT",
          headers: {
            cookie: asGuest(ada.id),
            "content-type": "multipart/form-data; boundary=x",
          },
          body: "not multipart",
        })
      );
      expect(garbled.status).toBe(400);
      expect(await garbled.json()).toMatchObject({ code: "request.invalid" });
    }
  );
});

describe("/api/v1 notifications and settings", () => {
  it(
    "hands out the instance's push key, the same on every call",
    { tags: ["013-US3"] },
    async () => {
      const first = await call("GET", "/push/key");
      expect(first.status).toBe(200);
      const { publicKey } = (await first.json()) as { publicKey: string };
      expect(publicKey).toMatch(/^[A-Za-z0-9_-]{80,}$/);
      expect(await (await call("GET", "/push/key")).json()).toEqual({
        publicKey,
      });
      const stored = await getRepositories().push.vapidKeys(() => {
        throw new Error("already generated");
      }, new Date());
      expect(stored.publicKey).toBe(publicKey);
    }
  );

  it(
    "lists, reads and deletes the caller's notifications",
    { tags: ["013-US1", "013-US2"] },
    async () => {
      const ada = await createGuest();
      const grace = await createGuest();
      const repo = getRepositories().notifications;
      const mine = await repo.create({
        guestId: ada.id,
        type: "sessionComment",
        text: "Anna commented on your session",
        url: "/e?viewSession=s1",
        createdAt: new Date("2026-01-01T10:00:00.000Z"),
      });
      const theirs = await repo.create({
        guestId: grace.id,
        type: "sessionComment",
        text: "Not Ada's",
        url: "/e",
        createdAt: new Date(),
      });

      const listed = await call("GET", "/me/notifications", {
        cookie: asGuest(ada.id),
      });
      expect(listed.status).toBe(200);
      expect(await listed.json()).toEqual({
        items: [
          {
            id: mine.id,
            type: "sessionComment",
            text: "Anna commented on your session",
            url: "/e?viewSession=s1",
            createdAt: "2026-01-01T10:00:00.000Z",
            readAt: null,
          },
        ],
        nextCursor: null,
        unreadCount: 1,
      });

      const read = await call("POST", `/me/notifications/${mine.id}/read`, {
        cookie: asGuest(ada.id),
      });
      expect(read.status).toBe(200);
      const readBody = (await read.json()) as { readAt: string | null };
      expect(readBody.readAt).not.toBeNull();
      const foreign = await call(
        "POST",
        `/me/notifications/${theirs.id}/read`,
        { cookie: asGuest(ada.id) }
      );
      expect(foreign.status).toBe(404);

      const deleted = await call(
        "DELETE",
        `/me/notifications?ids=${mine.id},${theirs.id}`,
        { cookie: asGuest(ada.id) }
      );
      expect(deleted.status).toBe(204);
      expect(await repo.countByGuest(ada.id)).toBe(0);
      expect(await repo.countByGuest(grace.id)).toBe(1);
    }
  );

  it(
    "marks only the listed notifications read, skipping another guest's",
    { tags: ["013-US2"] },
    async () => {
      const ada = await createGuest();
      const grace = await createGuest();
      const repo = getRepositories().notifications;
      const make = (guestId: string) =>
        repo.create({
          guestId,
          type: "sessionComment",
          text: "Anna commented on your session",
          url: "/e?viewSession=s1",
          createdAt: new Date(),
        });
      const first = await make(ada.id);
      await make(ada.id);
      const theirs = await make(grace.id);

      const marked = await call("POST", "/me/notifications/read", {
        cookie: asGuest(ada.id),
        body: { ids: [first.id, theirs.id] },
      });

      expect(marked.status).toBe(204);
      expect(await repo.countUnread(ada.id)).toBe(1);
      expect(await repo.countUnread(grace.id)).toBe(1);
    }
  );

  it(
    "tells where a notification leads, a 1-on-1 included, once it is read",
    { tags: ["013-US2"] },
    async () => {
      const ada = await createGuest();
      const meeting = await getRepositories().notifications.create({
        guestId: ada.id,
        type: "sessionComment",
        text: "Anna asked you for a 1-on-1",
        url: "/e/meetings?viewMeeting=m1",
        createdAt: new Date(),
      });

      const read = await call("POST", `/me/notifications/${meeting.id}/read`, {
        cookie: asGuest(ada.id),
      });

      expect(await read.json()).toMatchObject({
        url: "/e/meetings?viewMeeting=m1",
      });
      expect(await getRepositories().notifications.countUnread(ada.id)).toBe(0);
    }
  );

  it(
    "refuses to delete more than 100 notifications in one call",
    { tags: ["013-US1"] },
    async () => {
      const ada = await createGuest();
      const ids = Array.from({ length: 101 }, (_, i) => `n${i}`).join(",");

      const tooMany = await call("DELETE", `/me/notifications?ids=${ids}`, {
        cookie: asGuest(ada.id),
      });
      const none = await call("DELETE", "/me/notifications?ids=,,", {
        cookie: asGuest(ada.id),
      });

      expect(tooMany.status).toBe(400);
      expect(none.status).toBe(204);
    }
  );

  it("changes no notification for nobody", { tags: ["013-US2"] }, async () => {
    const ada = await createGuest();
    const repo = getRepositories().notifications;
    const mine = await repo.create({
      guestId: ada.id,
      type: "sessionComment",
      text: "Anna commented on your session",
      url: "/e?viewSession=s1",
      createdAt: new Date(),
    });

    const attempts = await Promise.all([
      call("POST", "/me/notifications/read", { body: { ids: [mine.id] } }),
      call("DELETE", `/me/notifications?ids=${mine.id}`),
      call("POST", `/me/notifications/${mine.id}/read`),
    ]);

    expect(attempts.map((r) => r.status)).toEqual([403, 403, 403]);

    expect(await repo.countUnread(ada.id)).toBe(1);
    expect(await repo.countByGuest(ada.id)).toBe(1);
  });

  it(
    "stamps a read with the offset the dev toolbar is holding",
    { tags: ["013-US2"] },
    async () => {
      vi.stubEnv("SB_ENABLE_DEV_TOOLS", "1");
      const ada = await createGuest();
      const notification = await getRepositories().notifications.create({
        guestId: ada.id,
        type: "sessionComment",
        text: "Anna commented on your session",
        url: "/e?viewSession=s1",
        createdAt: new Date(),
      });
      const threeDays = 3 * 24 * 60 * 60 * 1000;

      await call("POST", `/me/notifications/${notification.id}/read`, {
        cookie: `${asGuest(ada.id)}; ${TIME_OFFSET_COOKIE}=${threeDays}`,
      });

      const [listed] = await getRepositories().notifications.listByGuest(
        ada.id
      );
      expect(listed.readAt!.getTime() - Date.now()).toBeGreaterThan(
        threeDays - 60_000
      );
    }
  );

  it(
    "lists the caller's notifications page by page, newest first",
    { tags: ["013-US1", "019-US8"] },
    async () => {
      const ada = await createGuest();
      const repo = getRepositories().notifications;
      const at = (minute: number) =>
        repo.create({
          guestId: ada.id,
          type: "sessionComment",
          text: `At ${minute}`,
          url: "/e",
          createdAt: new Date(Date.UTC(2026, 0, 1, 10, minute)),
        });
      await at(1);
      await at(3);
      await at(2);
      const page = async (query: string) =>
        (await (
          await call("GET", `/me/notifications?${query}`, {
            cookie: asGuest(ada.id),
          })
        ).json()) as {
          items: { text: string }[];
          nextCursor: string | null;
          unreadCount: number;
        };

      const first = await page("limit=2");
      expect(first.items.map((n) => n.text)).toEqual(["At 3", "At 2"]);
      expect(first.unreadCount).toBe(3);
      const second = await page(`limit=2&cursor=${first.nextCursor}`);
      expect(second.items.map((n) => n.text)).toEqual(["At 1"]);
      expect(second.nextCursor).toBeNull();

      const grace = await createGuest();
      const foreign = await call(
        "GET",
        `/me/notifications?cursor=${first.nextCursor}`,
        { cookie: asGuest(grace.id) }
      );
      expect(foreign.status).toBe(400);
      expect(await foreign.json()).toMatchObject({ code: "cursor.invalid" });
    }
  );

  it(
    "reads and replaces the caller's email settings, refusing a partial set",
    { tags: ["013-US5"] },
    async () => {
      const ada = await createGuest();
      const cookie = asGuest(ada.id);

      const partial = await call("PUT", "/me/email-settings", {
        cookie,
        body: { rsvpChange: false },
      });
      expect(partial.status).toBe(400);
      expect(await partial.json()).toMatchObject({ code: "request.invalid" });

      const changed = { ...DEFAULT_EMAIL_SETTINGS, rsvpChange: false };
      const put = await call("PUT", "/me/email-settings", {
        cookie,
        body: changed,
      });
      expect(put.status).toBe(204);
      const got = await call("GET", "/me/email-settings", { cookie });
      expect(await got.json()).toEqual(changed);
    }
  );

  it(
    "keeps the two host reminders independent, both on by default",
    { tags: ["013-US5"] },
    async () => {
      const ada = await createGuest();
      const cookie = asGuest(ada.id);
      const reminders = async () => {
        const got = await call("GET", "/me/email-settings", { cookie });
        const settings = (await got.json()) as typeof DEFAULT_EMAIL_SETTINGS;
        return {
          sessionHeadsUp: settings.sessionHeadsUp,
          attendeeCountReminder: settings.attendeeCountReminder,
        };
      };
      expect(await reminders()).toEqual({
        sessionHeadsUp: true,
        attendeeCountReminder: true,
      });

      await call("PUT", "/me/email-settings", {
        cookie,
        body: { ...DEFAULT_EMAIL_SETTINGS, attendeeCountReminder: false },
      });
      expect(await reminders()).toEqual({
        sessionHeadsUp: true,
        attendeeCountReminder: false,
      });

      await call("PUT", "/me/email-settings", {
        cookie,
        body: { ...DEFAULT_EMAIL_SETTINGS, sessionHeadsUp: false },
      });
      expect(await reminders()).toEqual({
        sessionHeadsUp: false,
        attendeeCountReminder: true,
      });
    }
  );

  it(
    "refuses to change email settings for nobody, leaving them as they were",
    { tags: ["013-US5"] },
    async () => {
      const ada = await createGuest();

      const put = await call("PUT", "/me/email-settings", {
        body: { ...DEFAULT_EMAIL_SETTINGS, rsvpChange: false },
      });

      expect(put.status).toBe(403);
      expect(await put.json()).toMatchObject({ code: "guest.unselected" });
      const unchanged = await getRepositories().guests.findById(ada.id);
      expect(unchanged?.info.emailSettings).toEqual(DEFAULT_EMAIL_SETTINGS);
    }
  );

  it(
    "refuses a push subscription for nobody, and will not turn off another guest's device",
    { tags: ["013-US3"] },
    async () => {
      const ada = await createGuest();
      const grace = await createGuest();
      const push = getRepositories().push;
      await call("POST", "/me/push-subscriptions", {
        cookie: asGuest(ada.id),
        body: DEVICE,
      });

      const anonymous = await call("POST", "/me/push-subscriptions", {
        body: DEVICE,
      });
      await call("DELETE", `/me/push-subscriptions?${endpointQuery}`, {
        cookie: asGuest(grace.id),
      });

      expect(anonymous.status).toBe(403);
      expect(await push.listSubscriptions(ada.id)).toHaveLength(1);
    }
  );

  it(
    "takes a push subscription without ever sending it back",
    { tags: ["013-US3"] },
    async () => {
      const ada = await createGuest();
      const grace = await createGuest();

      const subscribed = await call("POST", "/me/push-subscriptions", {
        cookie: asGuest(ada.id),
        body: DEVICE,
      });
      expect(subscribed.status).toBe(204);
      expect(await subscribed.text()).toBe("");

      const check = (id: string) =>
        call("GET", `/me/push-subscriptions?${endpointQuery}`, {
          cookie: asGuest(id),
        });
      expect(await (await check(ada.id)).json()).toEqual({ enabled: true });
      expect(await (await check(grace.id)).json()).toEqual({ enabled: false });

      const notHttps = await call("POST", "/me/push-subscriptions", {
        cookie: asGuest(ada.id),
        body: { ...DEVICE, endpoint: "http://push.example/x" },
      });
      expect(notHttps.status).toBe(400);

      const removed = await call(
        "DELETE",
        `/me/push-subscriptions?${endpointQuery}`,
        {
          cookie: asGuest(ada.id),
        }
      );
      expect(removed.status).toBe(204);
      expect(await (await check(ada.id)).json()).toEqual({ enabled: false });
    }
  );
});

describe("/api/v1 attendee count", () => {
  it(
    "records a host's count and refuses a stranger before checking the value",
    { tags: ["001-US1"] },
    async () => {
      const event = await createEvent({ phase: "scheduling" });
      const host = await createGuest({ eventId: event.id });
      const stranger = await createGuest({ eventId: event.id });
      const session = await createSession(event.id, {
        hostIds: [host.id],
        startTime: new Date(Date.now() - 3 * 3600_000),
        endTime: new Date(Date.now() - 3600_000),
      });
      const put = (id: string, count: unknown) =>
        call("PUT", `/sessions/${session.id}/attendee-count`, {
          cookie: asGuest(id),
          body: { count },
        });

      const recorded = await put(host.id, 12);
      expect(recorded.status).toBe(200);
      expect(await recorded.json()).toEqual({ count: 12 });

      const outOfRange = await put(host.id, 5000);
      expect(outOfRange.status).toBe(400);
      expect(await outOfRange.json()).toMatchObject({
        code: "attendeeCount.invalid",
      });

      const probe = await put(stranger.id, 5000);
      expect(probe.status).toBe(403);
      expect(await probe.json()).toMatchObject({
        code: "attendeeCount.notHost",
      });

      const read = await call("GET", `/sessions/${session.id}/attendee-count`, {
        cookie: asGuest(host.id),
      });
      expect(await read.json()).toEqual({ count: 12 });
    }
  );
});
