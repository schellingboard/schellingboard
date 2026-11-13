import type { ReadAccess } from "@schellingboard/domain/event";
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
import { GET } from "@/tests/helpers/v1-route";
import { createAuthCookie } from "@/utils/auth";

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

const world = async (readAccess: ReadAccess) => {
  const created = await createEvent({ identityMode: "verified" });
  const { events } = getRepositories();
  await events.update(created.id, { readAccess });
  const event = (await events.findById(created.id))!;
  const member = await createGuest({ eventId: event.id });
  const host = await createGuest();
  const session = await createSession(event.id, { hostIds: [host.id] });
  const proposal = await createProposal(event.id, [member.id]);
  const admin = await createAdminAuthCookie();
  const roles: Record<string, string> = {
    outsider: "",
    stranger: `${GUEST_COOKIE_NAME}=${await verifiedGuestValue((await createGuest()).id)}`,
    kiosk: `${eventLinkCookieName(event.id, "kiosk")}=${event.kioskToken}`,
    member: `${GUEST_COOKIE_NAME}=${await verifiedGuestValue(member.id)}`,
    host: `${GUEST_COOKIE_NAME}=${await verifiedGuestValue(host.id)}`,
    admin: `${admin.name}=${admin.value}`,
  };
  const paths = {
    program: [
      `/events/${event.id}`,
      `/events/${event.slug}/snapshot`,
      `/events/${event.slug}/feed?since=0`,
      `/sessions?eventId=${event.id}`,
      `/sessions/${session.id}`,
      `/proposals?eventId=${event.id}`,
      `/proposals/${proposal.id}`,
    ],
    insider: [
      `/guests?eventId=${event.id}`,
      `/attendees`,
      `/guests/${member.id}`,
      `/guests/${member.id}/activity`,
      `/events/${event.slug}/people/${member.id}/comments`,
      `/sessions/${session.id}/rsvps`,
      `/sessions/${session.id}/comments`,
      `/proposals/${proposal.id}/comments`,
      `/meeting-candidates?eventId=${event.id}&slotStart=2030-01-01T10:00:00Z`,
    ],
  };
  const votes = `/guests/${member.id}/votes?eventId=${event.id}`;
  return { event, roles, paths, votes };
};

const statusOf = async (path: string, cookie: string) => {
  const res = await GET(
    new Request(`http://test/api/v1${path}`, {
      headers: cookie ? { cookie } : {},
    })
  );
  await res.body?.cancel();
  return res.status;
};

const refused = async (paths: string[], cookie: string) => {
  const statuses = await Promise.all(paths.map((p) => statusOf(p, cookie)));
  expect(
    paths.filter(
      (p, i) =>
        statuses[i] !== 403 &&
        statuses[i] >= 400 &&
        !p.startsWith("/meeting-candidates")
    )
  ).toEqual([]);
  return statuses.filter((s) => s === 403).length;
};

describe("event gates on a link event", { tags: ["023-US3"] }, () => {
  it("refuses another guest's votes to an outsider", async () => {
    const { roles, votes } = await world("link");
    expect(await refused([votes], roles.outsider)).toBe(1);
  });

  it("cannot be passed with a percent-encoded id", async () => {
    const { roles, paths } = await world("link");
    const encoded = paths.insider
      .filter((p) => p.startsWith("/sessions/"))
      .map((p) =>
        p.replace(
          /\/sessions\/(.)/,
          (_: string, c: string) => `/sessions/%${c.charCodeAt(0).toString(16)}`
        )
      );
    expect(await refused(encoded, roles.outsider)).toBe(encoded.length);
  });

  it.each(["outsider", "stranger"])("refuse %s everything", async (role) => {
    const { roles, paths } = await world("link");
    const all = [...paths.program, ...paths.insider];
    expect(await refused(all, roles[role])).toBe(all.length);
  });

  it("lets the kiosk read the program, not the people", async () => {
    const { roles, paths } = await world("link");
    expect(await refused(paths.program, roles.kiosk)).toBe(0);
    expect(await refused(paths.insider, roles.kiosk)).toBe(
      paths.insider.length
    );
  });

  it.each(["member", "host", "admin"])(
    "let %s read the program and the people",
    async (role) => {
      const { roles, paths } = await world("link");
      // The member list still wants membership; hosts become members in 36e.
      const people = paths.insider.filter(
        (p) => role !== "host" || !p.startsWith("/guests?")
      );
      expect(await refused([...paths.program, ...people], roles[role])).toBe(0);
    }
  );

  it("lists only the events the viewer can read", async () => {
    const { event, roles } = await world("link");
    const open = await createEvent({ name: "Open Camp" });
    const list = async (cookie: string) => {
      const res = await GET(
        new Request("http://test/api/v1/events", {
          headers: cookie ? { cookie } : {},
        })
      );
      return ((await res.json()) as { events: { id: string }[] }).events.map(
        (e) => e.id
      );
    };

    expect(await list(roles.outsider)).toEqual([open.id]);
    expect((await list(roles.member)).sort()).toEqual(
      [event.id, open.id].sort()
    );
  });
});

describe("event gates on a public event", { tags: ["023-US3"] }, () => {
  it("show the program to an outsider and keep the people to insiders", async () => {
    const { roles, paths } = await world("public");
    expect(await refused(paths.program, roles.outsider)).toBe(0);
    expect(await refused(paths.insider, roles.outsider)).toBe(
      paths.insider.length
    );
    expect(await refused(paths.insider, roles.kiosk)).toBe(
      paths.insider.length
    );
    expect(await refused(paths.insider, roles.member)).toBe(0);
  });
});

describe(
  "event gates on a public event with open names",
  { tags: ["023-US3"] },
  () => {
    it("lets an outsider read the people, as anyone could pick a name", async () => {
      const created = await createEvent({ identityMode: "open" });
      const member = await createGuest({ eventId: created.id });
      expect(await statusOf("/attendees", "")).toBe(200);
      expect(await statusOf(`/guests/${member.id}`, "")).toBe(200);
      expect(
        await statusOf(
          `/sessions/${(await createSession(created.id)).id}/comments`,
          ""
        )
      ).toBe(200);
    });
  }
);

describe(
  "event gates while the site password is set",
  { tags: ["023-US3"] },
  () => {
    it("treat the site password as the event link", async () => {
      vi.stubEnv("SITE_PASSWORD", "site-pw");
      const { roles, paths } = await world("link");
      const site = await createAuthCookie();
      const cookie = `${site.name}=${site.value}`;
      expect(await refused(paths.program, cookie)).toBe(0);
      expect(await refused(paths.program, roles.outsider)).toBe(
        paths.program.length
      );
    });
  }
);
