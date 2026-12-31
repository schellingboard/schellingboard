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
});
afterEach(() => vi.unstubAllEnvs());

const linkEvent = async (name: string) => {
  const created = await createEvent({ name, identityMode: "verified" });
  await getRepositories().events.update(created.id, { readAccess: "link" });
  return (await getRepositories().events.findById(created.id))!;
};

const world = async () => {
  const event = await linkEvent("Main Camp");
  const satellite = await linkEvent("Secret Retreat");
  const member = await createGuest({ eventId: event.id, name: "Mia Member" });
  const host = await createGuest({ eventId: event.id, name: "Hugo Host" });
  const otherEvents = await createGuest({ eventId: event.id });
  await createSession(satellite.id, {
    title: "Hidden talk",
    hostIds: [host.id],
  });
  await createSession(event.id, { title: "Open talk", hostIds: [host.id] });
  const admin = await createAdminAuthCookie();
  const cookie = async (id: string) =>
    `${GUEST_COOKIE_NAME}=${await verifiedGuestValue(id)}`;
  const roles = {
    outsider: "",
    program: `${eventLinkCookieName(event.id, "kiosk")}=${event.kioskToken}`,
    member: await cookie(member.id),
    host: await cookie(host.id),
    admin: `${admin.name}=${admin.value}`,
  };
  return { event, satellite, member, host, otherEvents, roles };
};

const get = (path: string, cookie: string) =>
  GET(
    new Request(`http://test/api/v1${path}`, {
      headers: cookie ? { cookie } : {},
    })
  );

type Person = {
  id: string;
  name: string;
  isHost: boolean;
  openToMeetings: boolean;
};

describe("people of an event", { tags: ["023-US3"] }, () => {
  it.each(["outsider", "program"] as const)(
    "is refused to %s",
    async (role) => {
      const { event, member, roles } = await world();
      for (const path of [
        `/events/${event.slug}/people`,
        `/events/${event.slug}/people/${member.id}`,
        `/events/${event.slug}/people/${member.id}/activity`,
      ]) {
        const res = await get(path, roles[role]);
        expect(res.status, path).toBe(403);
      }
    }
  );

  it.each(["member", "host", "admin"] as const)(
    "is listed to %s, members of that event only",
    async (role) => {
      const { event, satellite, member, host, roles } = await world();
      const outside = await createGuest({ eventId: satellite.id });
      const res = await get(`/events/${event.slug}/people`, roles[role]);
      expect(res.status).toBe(200);
      const { items } = (await res.json()) as { items: Person[] };
      const ids = items.map((p) => p.id);
      expect(ids).toContain(member.id);
      expect(ids).toContain(host.id);
      expect(ids).not.toContain(outside.id);
    }
  );

  it("counts hosting only at events the viewer can read", async () => {
    const { event, roles } = await world();
    const only = await createGuest({ eventId: event.id });
    const retreat = await linkEvent("Another Retreat");
    await createSession(retreat.id, { hostIds: [only.id] });
    const res = await get(`/events/${event.slug}/people`, roles.member);
    const { items } = (await res.json()) as { items: Person[] };
    expect(items.find((p) => p.id === only.id)!.isHost).toBe(false);
    expect(items.find((p) => p.name === "Hugo Host")!.isHost).toBe(true);
  });

  it("shows only this event's labels", async () => {
    const { event, satellite, roles } = await world();
    const { eventLabels, guests } = getRepositories();
    const both = await createGuest({ eventId: event.id });
    await guests.assignToEvent(satellite.id, [both.id]);
    const label = (eventId: string, name: string) =>
      eventLabels.create({ eventId, name, description: "", color: "blue" });
    const here = await label(event.id, "Here");
    const there = await label(satellite.id, "There");
    await eventLabels.setGuestLabels(event.id, both.id, [here.id]);
    await eventLabels.setGuestLabels(satellite.id, both.id, [there.id]);
    const res = await get(`/events/${event.slug}/snapshot`, roles.member);
    const { labels } = (await res.json()) as {
      labels: { name: string }[];
    };
    expect(labels.map((l) => l.name)).toEqual(["Here"]);
  });

  it("answers an unknown event with 404 and a public event's program-only viewer with 403", async () => {
    const { event, roles } = await world();
    expect((await get("/events/nowhere/people", roles.member)).status).toBe(
      404
    );
    await getRepositories().events.update(event.id, { readAccess: "public" });
    const res = await get(`/events/${event.slug}/people`, roles.outsider);
    expect(res.status).toBe(403);
    expect(((await res.json()) as { code?: string }).code).toBe(
      "event.peopleHidden"
    );
  });

  it("counts availability at this event only", async () => {
    const { event, satellite, roles } = await world();
    const repos = getRepositories();
    await repos.events.update(satellite.id, { meetingsEnabled: true });
    await repos.events.update(event.id, { meetingsEnabled: true });
    const guest = await createGuest({ eventId: event.id });
    await repos.guests.assignToEvent(satellite.id, [guest.id]);
    await repos.meetingAvailability.replaceForGuest(guest.id, satellite.id, [
      new Date("2099-01-01T10:00:00Z"),
    ]);
    const open = async (cookie: string) => {
      const res = await get(`/events/${event.slug}/people`, cookie);
      const { items } = (await res.json()) as { items: Person[] };
      return items.find((p) => p.id === guest.id)!.openToMeetings;
    };
    expect(await open(roles.admin)).toBe(false);
    await repos.meetingAvailability.replaceForGuest(guest.id, event.id, [
      new Date("2099-01-01T10:00:00Z"),
    ]);
    expect(await open(roles.member)).toBe(true);
  });

  it("shows a profile of a member and 404s a stranger to the event", async () => {
    const { event, satellite, member, roles } = await world();
    const stranger = await createGuest({ eventId: satellite.id });
    const ok = await get(
      `/events/${event.slug}/people/${member.id}`,
      roles.member
    );
    expect(ok.status).toBe(200);
    expect(((await ok.json()) as { id: string }).id).toBe(member.id);
    const no = await get(
      `/events/${event.slug}/people/${stranger.id}`,
      roles.member
    );
    expect(no.status).toBe(404);
  });

  it("limits activity to events the viewer can read", async () => {
    const { event, host, roles } = await world();
    const path = `/events/${event.slug}/people/${host.id}/activity`;
    const seen = async (cookie: string) => {
      const res = await get(path, cookie);
      expect(res.status).toBe(200);
      const body = (await res.json()) as { hosting: { title: string }[] };
      return body.hosting.map((h) => h.title);
    };
    expect(await seen(roles.member)).toEqual(["Open talk"]);
    expect(await seen(roles.admin)).toEqual(
      expect.arrayContaining(["Open talk", "Hidden talk"])
    );
  });
});

describe("the tier on the event list", { tags: ["023-US3"] }, () => {
  type Listed = { slug: string; access: string };
  const tiers = async (cookie: string) => {
    const res = await get("/events", cookie);
    const { events } = (await res.json()) as { events: Listed[] };
    return Object.fromEntries(events.map((e) => [e.slug, e.access]));
  };

  it("names a public event's program tier to a viewer who is no member", async () => {
    const { event, roles } = await world();
    const open = await createEvent({
      name: "Open Day",
      identityMode: "verified",
    });
    expect(await tiers(roles.outsider)).toEqual({ [open.slug]: "program" });
    expect(await tiers(roles.program)).toEqual({
      [open.slug]: "program",
      [event.slug]: "program",
    });
  });

  it.each(["member", "host", "admin"] as const)(
    "names the insider tier to %s",
    async (role) => {
      const { event, roles } = await world();
      const open = await createEvent({
        name: "Open Day",
        identityMode: "verified",
      });
      const listed = await tiers(roles[role]);
      expect(listed[event.slug]).toBe("insider");
      expect(listed[open.slug]).toBe(role === "admin" ? "insider" : "program");
    }
  );
});

describe(
  "what an event's people routes send",
  { tags: ["011-US1", "011-US3"] },
  () => {
    it("shows a member another's profile without email, pages the list and lists proposals with the event", async () => {
      const { event, member, host, roles } = await world();
      const locked = await createGuest({
        eventId: event.id,
        name: "Locked Lou",
        email: "lou@example.com",
      });
      await getRepositories().guests.setAuthProtection(locked.id, {
        authProtected: true,
        passwordHash: null,
      });
      const proposal = await createProposal(event.id, [host.id], {
        title: "Proposed talk",
      });

      const one = await get(
        `/events/${event.slug}/people/${locked.id}`,
        roles.member
      );
      const text = await one.text();
      expect(JSON.parse(text)).toMatchObject({
        id: locked.id,
        name: "Locked Lou",
      });
      expect(text).not.toContain("lou@example.com");
      expect(text).not.toContain("emailSettings");

      const first = await get(
        `/events/${event.slug}/people?limit=1`,
        roles.member
      );
      const page = (await first.json()) as {
        items: (Person & { authProtected: boolean })[];
        nextCursor: string;
      };
      expect(page.items).toHaveLength(1);
      const rest = await get(
        `/events/${event.slug}/people?cursor=${encodeURIComponent(page.nextCursor)}`,
        roles.member
      );
      const all = [
        ...page.items,
        ...(
          (await rest.json()) as {
            items: (Person & { authProtected: boolean })[];
          }
        ).items,
      ];
      expect(all.map((p) => p.id)).toContain(member.id);
      expect(all.find((p) => p.id === locked.id)?.authProtected).toBe(true);

      const activity = await get(
        `/events/${event.slug}/people/${host.id}/activity`,
        roles.member
      );
      expect(await activity.json()).toMatchObject({
        proposals: [
          { id: proposal.id, title: "Proposed talk", eventSlug: event.slug },
        ],
      });
    });
  }
);
