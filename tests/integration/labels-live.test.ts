// @module-tag 023-US6
import type { Snapshot } from "@schellingboard/contracts/snapshot";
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
import { peopleUseCases } from "@/server/composition";
import { eventLinkCookieName } from "@/server/http/event-access";
import type { Actor } from "@/server/kernel/actor";
import { GET } from "@/tests/helpers/v1-route";

import { createAdminAuthCookie } from "../helpers/admin-cookie";
import { resetTestDb, setupTestDb } from "../helpers/db";
import { createEvent, createGuest } from "../helpers/factories";
import { GUEST_COOKIE_NAME, verifiedGuestValue } from "../helpers/guest-cookie";

const ADMIN: Actor = { admin: true, guest: null };
const NOW = new Date("2030-01-01T00:00:00.000Z");

beforeAll(() => setupTestDb());
beforeEach(() => {
  resetTestDb();
  vi.stubEnv("AUTH_SECRET", "0123456789abcdef0123456789abcdef");
  vi.stubEnv("SITE_PASSWORD", "");
});
afterEach(() => vi.unstubAllEnvs());

async function world(readAccess: "link" | "public" = "link") {
  const created = await createEvent({ identityMode: "verified" });
  const { events } = getRepositories();
  await events.update(created.id, { readAccess });
  const event = (await events.findById(created.id))!;
  const member = await createGuest({ eventId: event.id, name: "Mia Member" });
  const admin = await createAdminAuthCookie();
  const people = peopleUseCases();
  const label = await people.createLabel(
    ADMIN,
    {
      eventId: event.id,
      name: "Orga",
      description: "Runs it",
      color: "red",
    },
    NOW
  );
  if (!label.ok) throw new Error(label.error.code);
  return {
    event,
    member,
    label: label.value,
    people,
    roles: {
      outsider: "",
      kiosk: `${eventLinkCookieName(event.id, "kiosk")}=${event.kioskToken}`,
      member: `${GUEST_COOKIE_NAME}=${await verifiedGuestValue(member.id)}`,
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

async function feedAs(slug: string, cookie: string) {
  const res = await GET(
    new Request(`http://test/api/v1/events/${slug}/feed?since=0`, {
      headers: { cookie },
    })
  );
  const reader = res.body!.getReader();
  const decoder = new TextDecoder();
  let text = "";
  while (!text.includes("event: ping")) {
    const { value, done } = await reader.read();
    if (done) break;
    text += decoder.decode(value);
  }
  await reader.cancel();
  return [...text.matchAll(/^event: (\S+)\ndata: (.*)$/gm)]
    .filter((m) => m[1] !== "ping")
    .map((m) => JSON.parse(m[2]) as Record<string, unknown>);
}

describe("the snapshot's labels", () => {
  it.each(["outsider", "kiosk"] as const)(
    "are not in the snapshot of a %s",
    async (role) => {
      const { event, roles } = await world(
        role === "outsider" ? "public" : "link"
      );
      const snapshot = await snapshotAs(event.slug, roles[role]);

      expect(snapshot.labels).toEqual([]);
    }
  );

  it.each(["member", "admin"] as const)(
    "come with who wears them to a %s",
    async (role) => {
      const { event, member, label, people, roles } = await world();
      await people.setGuestLabels(
        ADMIN,
        { eventId: event.id, guestId: member.id, labelIds: [label.id] },
        NOW
      );
      const snapshot = await snapshotAs(event.slug, roles[role]);

      expect(snapshot.labels).toEqual([
        expect.objectContaining({
          id: label.id,
          name: "Orga",
          color: "red",
          guestIds: [member.id],
        }),
      ]);
    }
  );
});

describe("the feed's label changes", () => {
  it.each(["outsider", "kiosk"] as const)("do not reach a %s", async (role) => {
    const { event, roles } = await world(
      role === "outsider" ? "public" : "link"
    );

    expect(await feedAs(event.slug, roles[role])).toEqual([]);
  });

  it("tell a member about a label made, worn, edited and deleted", async () => {
    const { event, member, label, people, roles } = await world();
    await people.setGuestLabels(
      ADMIN,
      { eventId: event.id, guestId: member.id, labelIds: [label.id] },
      NOW
    );
    await people.updateLabel(
      ADMIN,
      { id: label.id, name: "Crew", description: "", color: "blue" },
      NOW
    );
    await people.setGuestLabels(
      ADMIN,
      { eventId: event.id, guestId: member.id, labelIds: [] },
      NOW
    );
    await people.deleteLabel(ADMIN, { id: label.id }, NOW);
    const messages = await feedAs(event.slug, roles.member);

    const summary = messages
      .filter((m) => String(m.type).startsWith("label."))
      .map((m) => {
        const l = m.label as { name: string; guestIds: string[] } | undefined;
        return l ? [m.type, l.name, l.guestIds] : [m.type, m.labelId];
      });

    expect(summary).toEqual([
      ["label.changed", "Orga", []],
      ["label.changed", "Orga", [member.id]],
      ["label.changed", "Crew", [member.id]],
      ["label.changed", "Crew", []],
      ["label.deleted", label.id],
    ]);
  });
});
