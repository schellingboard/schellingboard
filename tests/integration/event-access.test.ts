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
import { eventAccess } from "@/server/http/event-access";

import { createAdminAuthCookie } from "../helpers/admin-cookie";
import { resetTestDb, setupTestDb } from "../helpers/db";
import { createEvent, createGuest, createSession } from "../helpers/factories";
import {
  GUEST_COOKIE_NAME,
  openGuestValue,
  verifiedGuestValue,
} from "../helpers/guest-cookie";
import { throughWeb } from "../helpers/through-web";

beforeAll(() => setupTestDb());
beforeEach(() => {
  resetTestDb();
  vi.stubEnv("AUTH_SECRET", "0123456789abcdef0123456789abcdef");
  vi.stubEnv("SITE_PASSWORD", "");
});
afterEach(() => vi.unstubAllEnvs());

const setup = async (
  readAccess: ReadAccess,
  identityMode: "open" | "verified" = "verified"
) => {
  const created = await createEvent({ identityMode });
  const { events } = getRepositories();
  await events.update(created.id, { readAccess });
  return (await events.findById(created.id))!;
};

const asking = (cookies: { name: string; value: string }[] = []) =>
  new Request("http://test/", {
    headers: { cookie: cookies.map((c) => `${c.name}=${c.value}`).join("; ") },
  });

const guestCookie = async (guestId: string) => ({
  name: GUEST_COOKIE_NAME,
  value: await verifiedGuestValue(guestId),
});

const followLink = async (token: string) => {
  const res = await throughWeb(`/e/${token}`);
  const set = res.headers.get("set-cookie") ?? "";
  const [name, value] = set.split(";")[0].split("=");
  return { res, cookies: set ? [{ name, value }] : [] };
};

describe("event access", { tags: ["023-US2"] }, () => {
  it.each(["public", "link", "participants"] as const)(
    "gives an admin the people of a %s event",
    async (readAccess) => {
      const event = await setup(readAccess);
      const admin = await createAdminAuthCookie();
      expect(await eventAccess(asking([admin]), event)).toBe("insider");
    }
  );

  it("gives an outsider the program of a public event only", async () => {
    const event = await setup("public");
    expect(await eventAccess(asking(), event)).toBe("program");
  });

  it.each(["link", "participants"] as const)(
    "gives an outsider nothing of a %s event",
    async (readAccess) => {
      const event = await setup(readAccess);
      const stranger = await createGuest();
      expect(await eventAccess(asking(), event)).toBe("none");
      expect(
        await eventAccess(asking([await guestCookie(stranger.id)]), event)
      ).toBe("none");
    }
  );

  it.each(["public", "link", "participants"] as const)(
    "gives a member and a host the people of a %s event",
    async (readAccess) => {
      const event = await setup(readAccess);
      const member = await createGuest({ eventId: event.id });
      const host = await createGuest();
      await createSession(event.id, { hostIds: [host.id] });
      for (const guest of [member, host])
        expect(
          await eventAccess(asking([await guestCookie(guest.id)]), event)
        ).toBe("insider");
    }
  );

  it("sets a cookie at the event link that makes the holder an insider", async () => {
    const event = await setup("link");
    const { res, cookies } = await followLink(event.linkToken);

    expect(res.status).toBe(302);
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(res.headers.get("location")).toBe(`/${event.slug}`);
    expect(await eventAccess(asking(cookies), event)).toBe("insider");
  });

  it("ends the link's access when the link is rotated", async () => {
    const event = await setup("link");
    const { cookies } = await followLink(event.linkToken);
    await getRepositories().events.update(event.id, {
      linkToken: "f".repeat(32),
    });
    const rotated = (await getRepositories().events.findById(event.id))!;

    expect(await eventAccess(asking(cookies), rotated)).toBe("none");
  });

  it.each(["public", "link", "participants"] as const)(
    "lets the kiosk link read the program of a %s event, not its people",
    async (readAccess) => {
      const event = await setup(readAccess);
      const { cookies } = await followLink(event.kioskToken);

      expect(await eventAccess(asking(cookies), event)).toBe("program");
    }
  );

  it("takes a picked name as proof of membership only on a public open event", async () => {
    const claimed = async (event: Awaited<ReturnType<typeof setup>>) => {
      const member = await createGuest({ eventId: event.id });
      return {
        name: GUEST_COOKIE_NAME,
        value: openGuestValue(member.id),
      };
    };
    const open = await setup("public", "open");
    expect(await eventAccess(asking([await claimed(open)]), open)).toBe(
      "insider"
    );
    const verified = await setup("public");
    expect(await eventAccess(asking([await claimed(verified)]), verified)).toBe(
      "program"
    );
    const linked = await setup("link", "open");
    expect(await eventAccess(asking([await claimed(linked)]), linked)).toBe(
      "none"
    );
  });

  it("ignores the event link on an event that is not a link event", async () => {
    const event = await setup("public");
    const { cookies } = await followLink(event.linkToken);

    expect(await eventAccess(asking(cookies), event)).toBe("program");
  });

  it("keeps the event link when the kiosk link is opened after it", async () => {
    const event = await setup("link");
    const link = await followLink(event.linkToken);
    const kiosk = await followLink(event.kioskToken);

    expect(
      await eventAccess(asking([...link.cookies, ...kiosk.cookies]), event)
    ).toBe("insider");
  });

  it("does not take a link from another event", async () => {
    const event = await setup("link");
    const other = await setup("link");
    const { cookies } = await followLink(other.linkToken);

    expect(await eventAccess(asking(cookies), event)).toBe("none");
  });

  it("answers 404 and sets no cookie for an unknown link", async () => {
    const { res, cookies } = await followLink("0".repeat(32));

    expect(res.status).toBe(404);
    expect(cookies).toEqual([]);
  });

  it("opens the link without the site password", async () => {
    vi.stubEnv("SITE_PASSWORD", "site-pw");
    const event = await setup("link");

    expect((await followLink(event.linkToken)).res.status).toBe(302);
  });
});
