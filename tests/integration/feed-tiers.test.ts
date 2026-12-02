// @module-tag 007-US8
import type { Snapshot } from "@schellingboard/contracts/snapshot";
import { changes } from "@schellingboard/domain/change";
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
import { snapshotFor } from "@/server/feed/snapshot";
import { eventLinkCookieName } from "@/server/http/event-access";
import { unitOfWork } from "@/server/kernel/unit-of-work";
import { GET } from "@/tests/helpers/v1-route";

import { createAdminAuthCookie } from "../helpers/admin-cookie";
import { BY_TEST } from "../helpers/changes";
import { resetTestDb, setupTestDb } from "../helpers/db";
import { createEvent, createGuest, createSession } from "../helpers/factories";
import { GUEST_COOKIE_NAME, verifiedGuestValue } from "../helpers/guest-cookie";

beforeAll(() => setupTestDb());
beforeEach(() => {
  resetTestDb();
  vi.stubEnv("AUTH_SECRET", "0123456789abcdef0123456789abcdef");
  vi.stubEnv("SITE_PASSWORD", "");
});
afterEach(() => vi.unstubAllEnvs());

async function world(readAccess: "link" | "public" = "link") {
  const created = await createEvent({ identityMode: "verified" });
  const { events, guests } = getRepositories();
  await events.update(created.id, { readAccess });
  const event = (await events.findById(created.id))!;
  const member = await createGuest({ eventId: event.id, name: "Mia Member" });
  await guests.updateProfile(
    member.id,
    {
      name: member.name,
      aboutMe: "Likes tea",
      avatarUrl: null,
      pronouns: null,
      basedIn: null,
      prompts: null,
      languages: null,
      contacts: null,
    },
    new Date()
  );
  const host = await createGuest({ name: "Hal Host" });
  await guests.updateProfile(
    host.id,
    {
      name: host.name,
      aboutMe: "Hosts talks",
      avatarUrl: "/avatars/hal.webp",
      pronouns: null,
      basedIn: null,
      prompts: null,
      languages: null,
      contacts: null,
    },
    new Date()
  );
  await createSession(event.id, { hostIds: [host.id] });
  await unitOfWork.run((tx) => {
    tx.record(changes.guestChanged(member, true, event.id, BY_TEST));
    return Promise.resolve();
  });
  const admin = await createAdminAuthCookie();
  const as = async (guestId: string) =>
    `${GUEST_COOKIE_NAME}=${await verifiedGuestValue(guestId)}`;
  return {
    event,
    roles: {
      outsider: "",
      kiosk: `${eventLinkCookieName(event.id, "kiosk")}=${event.kioskToken}`,
      member: await as(member.id),
      host: await as(host.id),
      admin: `${admin.name}=${admin.value}`,
    },
  };
}

async function snapshotAs(slug: string, cookie: string) {
  const res = await GET(
    new Request(`http://test/api/v1/events/${slug}/snapshot`, {
      headers: { cookie },
    })
  );
  expect(res.status).toBe(200);
  return (await res.json()) as Snapshot;
}

async function feedTypes(slug: string, cookie: string) {
  const res = await GET(
    new Request(`http://test/api/v1/events/${slug}/feed?since=0`, {
      headers: { cookie },
    })
  );
  expect(res.status).toBe(200);
  const reader = res.body!.getReader();
  const decoder = new TextDecoder();
  let text = "";
  while (!text.includes("event: ping")) {
    const { value, done } = await reader.read();
    if (done) break;
    text += decoder.decode(value);
  }
  await reader.cancel();
  return [...text.matchAll(/^event: (\S+)$/gm)]
    .map((m) => m[1])
    .filter((t) => t !== "ping");
}

describe("the snapshot's people part", { tags: ["023-US3"] }, () => {
  it.each([
    ["a link event", "link", "kiosk"],
    ["a public event", "public", "outsider"],
  ] as const)(
    "holds only host names, no profiles, for a program-only viewer of %s",
    async (_name, access, role) => {
      const { event, roles } = await world(access);
      const { guests } = await snapshotAs(event.slug, roles[role]);

      expect(guests).toEqual([
        expect.objectContaining({
          name: "Hal Host",
          aboutMe: null,
          avatarUrl: null,
          member: false,
          authProtected: false,
        }),
      ]);
    }
  );

  it("gives a claimed name on a verified event no `me`", async () => {
    const { event } = await world("public");
    const drifter = await createGuest();
    const result = await snapshotFor(
      unitOfWork,
      { admin: false, guest: { id: drifter.id, level: "claimed" } },
      event.slug,
      new Date(),
      "program"
    );

    expect(result.ok && result.value.me).toBeNull();
  });

  it.each(["member", "host", "admin"] as const)(
    "lists members and hosts with their profiles for %s",
    async (role) => {
      const { event, roles } = await world();
      const { guests } = await snapshotAs(event.slug, roles[role]);

      expect(guests.map((g) => g.name).sort()).toEqual([
        "Hal Host",
        "Mia Member",
      ]);
      expect(guests.find((g) => g.name === "Mia Member")?.aboutMe).toBe(
        "Likes tea"
      );
      expect(guests.find((g) => g.name === "Hal Host")).toMatchObject({
        aboutMe: "Hosts talks",
        avatarUrl: "/avatars/hal.webp",
      });
    }
  );
});

describe("the feed's people changes", { tags: ["023-US3"] }, () => {
  it.each([
    ["kiosk", []],
    ["member", ["guest.changed"]],
    ["host", ["guest.changed"]],
    ["admin", ["guest.changed"]],
  ] as const)("reach %s as %j", async (role, expected) => {
    const { event, roles } = await world();

    expect(await feedTypes(event.slug, roles[role])).toEqual(expected);
  });

  it("do not reach an anonymous viewer of a public event", async () => {
    const { event, roles } = await world("public");

    expect(await feedTypes(event.slug, roles.outsider)).toEqual([]);
  });
});
