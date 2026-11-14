import { beforeAll, beforeEach, describe, expect, it } from "vitest";

import { getRepositories } from "@/db/container";
import { peopleUseCases } from "@/server/composition";
import { openApiDocument } from "@/server/http/openapi";
import { DELETE, GET, POST, PUT } from "@/tests/helpers/v1-route";
import { hashSessionToken } from "@/utils/login-session-token";
import { hashUserPassword, verifyUserPassword } from "@/utils/user-credentials";

import { resetTestDb, setupTestDb } from "../helpers/db";
import {
  createEvent,
  createGuest,
  createPickableGuest,
} from "../helpers/factories";
import {
  GUEST_COOKIE_NAME,
  openGuestValue,
  verifiedGuestValue,
} from "../helpers/guest-cookie";

const handlers = { GET, POST, PUT, DELETE };

const call = (
  method: keyof typeof handlers,
  path: string,
  body?: unknown,
  token?: string
) =>
  handlers[method](
    new Request(`http://test/api/v1${path}`, {
      method,
      headers: {
        "content-type": "application/json",
        ...(token ? { cookie: `${GUEST_COOKIE_NAME}=${token}` } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  );

const code = async (res: Response) =>
  ((await res.json()) as { code: string }).code;

async function siteAdmin() {
  const guest = await createPickableGuest();
  await getRepositories().guests.setSiteAdmin(guest.id, true);
  return guest;
}

beforeAll(() => setupTestDb());
beforeEach(() => resetTestDb());

describe("the site-admin role", () => {
  it(
    "gives admin rights to a verified session only",
    { tags: ["016-US4"] },
    async () => {
      const admin = await siteAdmin();

      const verified = await call(
        "GET",
        "/admin/guests",
        undefined,
        await verifiedGuestValue(admin.id)
      );
      const claimed = await call(
        "GET",
        "/admin/guests",
        undefined,
        openGuestValue(admin.id)
      );

      expect(verified.status).toBe(200);
      expect(claimed.status).toBe(403);
    }
  );

  it(
    "protects the name: it cannot be picked without a login",
    { tags: ["016-US4"] },
    async () => {
      const admin = await siteAdmin();

      const res = await call("PUT", "/me/identity", { guestId: admin.id });

      expect(res.status).toBe(403);
      expect(await code(res)).toBe("guest.protected");
    }
  );

  it("cannot be unprotected", { tags: ["016-US4"] }, async () => {
    const admin = await siteAdmin();
    const token = await verifiedGuestValue(admin.id);

    const res = await call(
      "POST",
      "/me/credentials/unprotect",
      { currentPassword: "whatever" },
      token
    );

    expect(res.status).toBe(403);
    expect(await code(res)).toBe("siteAdmin.protected");
  });
});

describe("a link never gives admin rights", () => {
  const sessionOf = (res: Response) =>
    (res.headers.get("set-cookie") ?? "").split(";")[0].split("=")[1];

  async function joinedByLink() {
    const event = await createEvent();
    const guest = await createGuest();
    await getRepositories().joinTokens.replace({
      hash: hashSessionToken("join-token"),
      guestId: guest.id,
      eventId: event.id,
      createdAt: new Date(),
    });
    const res = await call("POST", "/auth/join", { token: "join-token" });
    return { guest, token: sessionOf(res) };
  }

  const adminStatus = async (token: string) =>
    (await call("GET", "/admin/guests", undefined, token)).status;

  it(
    "not to a session made by a link before its person became site admin",
    { tags: ["016-US4"] },
    async () => {
      const { guest, token } = await joinedByLink();
      await getRepositories().guests.setSiteAdmin(guest.id, true);

      expect(await adminStatus(token)).toBe(403);
      const picked = await call(
        "PUT",
        "/me/identity",
        { guestId: guest.id },
        token
      );
      expect(picked.status).toBe(200);
      expect(await adminStatus(sessionOf(picked))).toBe(403);

      await getRepositories().guests.setAuthProtection(guest.id, {
        authProtected: true,
        passwordHash: await hashUserPassword("correct horse"),
      });
      const login = await call("POST", "/auth/login", {
        guestId: guest.id,
        credential: "correct horse",
      });
      expect(await adminStatus(sessionOf(login))).toBe(200);
    }
  );

  it.each([
    ["password", 200],
    ["code", 200],
    ["link", 403],
    ["name", 403],
  ] as const)(
    "answers a verified site-admin session made by %s with %i",
    { tags: ["016-US4"] },
    async (via, status) => {
      const admin = await siteAdmin();

      expect(await adminStatus(await verifiedGuestValue(admin.id, via))).toBe(
        status
      );
    }
  );

  it.each(["link", "code", "password"] as const)(
    "refuses a site admin who sets a password from a %s session",
    { tags: ["016-US4"] },
    async (via) => {
      const admin = await siteAdmin();
      const token = await verifiedGuestValue(admin.id, via);

      const res = await call(
        "POST",
        "/me/credentials/password",
        { newPassword: "correct horse" },
        token
      );

      expect(res.status).toBe(403);
      expect(await code(res)).toBe("siteAdmin.passwordLink");
      const creds = await getRepositories().guests.getAuthCredentials(admin.id);
      expect(creds?.passwordHash).toBeNull();
      const shown = await call("GET", "/me/credentials", undefined, token);
      expect(await shown.json()).toMatchObject({ canSetPassword: false });
    }
  );

  it(
    "tells a site admin whose session gives no rights to sign in",
    { tags: ["016-US4"] },
    async () => {
      const admin = await siteAdmin();
      const attendee = await createGuest();
      const flag = async (guestId: string, via: "password" | "link") => {
        const res = await call(
          "GET",
          "/me/identity",
          undefined,
          await verifiedGuestValue(guestId, via)
        );
        return ((await res.json()) as { adminNeedsSignIn?: boolean })
          .adminNeedsSignIn;
      };

      expect(await flag(admin.id, "link")).toBe(true);
      expect(await flag(admin.id, "password")).toBeUndefined();
      expect(await flag(attendee.id, "link")).toBeUndefined();
    }
  );
});

describe("admin views and records", () => {
  it(
    "shows whether a site admin has a password",
    { tags: ["016-US4"] },
    async () => {
      const admin = await siteAdmin();
      const token = await verifiedGuestValue(admin.id);
      const hasPassword = async () => {
        const res = await call("GET", "/admin/guests", undefined, token);
        const page = (await res.json()) as {
          items: { id: string; hasPassword: boolean }[];
        };
        return page.items.find((g) => g.id === admin.id)?.hasPassword;
      };

      expect(await hasPassword()).toBe(false);
      await getRepositories().guests.setAuthProtection(admin.id, {
        authProtected: true,
        passwordHash: "hash",
      });
      expect(await hasPassword()).toBe(true);
    }
  );

  it(
    "records which site admin made a change",
    { tags: ["016-US4"] },
    async () => {
      const admin = await siteAdmin();
      const event = await createEvent();

      const res = await call(
        "POST",
        `/admin/events/${event.id}/days`,
        {
          start: "2030-06-01T09:00:00.000Z",
          end: "2030-06-01T17:00:00.000Z",
          startBookings: "2030-06-01T09:00:00.000Z",
          endBookings: "2030-06-01T17:00:00.000Z",
        },
        await verifiedGuestValue(admin.id)
      );

      expect(res.status).toBe(201);
      const logged = await getRepositories().changes.listAfter(0);
      expect(logged.at(-1)?.actor).toEqual({ type: "admin", id: admin.id });
    }
  );
});

describe("every admin operation", () => {
  const operations = Object.entries(openApiDocument().paths ?? {})
    .filter(([path]) => path.startsWith("/api/v1/admin"))
    .flatMap(([path, item]) =>
      (["get", "post", "put", "delete"] as const)
        .filter((method) => item?.[method])
        .map((method) => [method, path.replace("/api/v1", "")] as const)
    );

  it.each([
    ["a verified guest who is no site admin", "verified"],
    ["a claimed session of a site admin", "claimed"],
  ])("refuses %s", { tags: ["016-US4"] }, async (_, kind) => {
    const guest = await createGuest();
    if (kind === "claimed") {
      await getRepositories().guests.setSiteAdmin(guest.id, true);
    }
    const token =
      kind === "claimed"
        ? openGuestValue(guest.id)
        : await verifiedGuestValue(guest.id);

    expect(operations.length).toBeGreaterThan(40);
    for (const [method, path] of operations) {
      const res = await call(
        method.toUpperCase() as keyof typeof handlers,
        path.replace(/\{[^}]+\}/g, "x"),
        method === "get" || method === "delete" ? undefined : {},
        token
      );
      // An empty or non-form body may be refused before the role is checked.
      expect([method, path, [400, 403, 415].includes(res.status)]).toEqual([
        method,
        path,
        true,
      ]);
    }
  });
});

describe("PUT /api/v1/admin/guests/{id}/site-admin", () => {
  it(
    "grants and revokes the role for an admin",
    { tags: ["016-US4"] },
    async () => {
      const admin = await siteAdmin();
      const other = await createGuest();
      const token = await verifiedGuestValue(admin.id);

      const granted = await call(
        "PUT",
        `/admin/guests/${other.id}/site-admin`,
        { siteAdmin: true },
        token
      );
      expect(granted.status).toBe(200);
      expect(await granted.json()).toMatchObject({
        id: other.id,
        siteAdmin: true,
        authProtected: true,
      });

      const revoked = await call(
        "PUT",
        `/admin/guests/${other.id}/site-admin`,
        { siteAdmin: false },
        token
      );
      expect(revoked.status).toBe(200);
      expect(await revoked.json()).toMatchObject({ siteAdmin: false });
    }
  );

  it(
    "refuses to revoke the last site admin",
    { tags: ["016-US4"] },
    async () => {
      const admin = await siteAdmin();

      const res = await call(
        "PUT",
        `/admin/guests/${admin.id}/site-admin`,
        { siteAdmin: false },
        await verifiedGuestValue(admin.id)
      );

      expect(res.status).toBe(409);
      expect(await code(res)).toBe("siteAdmin.last");
      expect(await getRepositories().guests.getSiteAdmin(admin.id)).toBe(true);
    }
  );

  it(
    "does not count a password-less admin as having a password",
    { tags: ["016-US4"] },
    async () => {
      const admin = await siteAdmin();

      const res = await call(
        "GET",
        "/me/credentials",
        undefined,
        await verifiedGuestValue(admin.id)
      );

      expect(await res.json()).toMatchObject({ authProtected: false });
    }
  );

  it(
    "refuses to delete the last site admin",
    { tags: ["016-US4"] },
    async () => {
      const admin = await siteAdmin();

      const res = await call(
        "DELETE",
        `/admin/guests/${admin.id}`,
        undefined,
        await verifiedGuestValue(admin.id)
      );

      expect(res.status).toBe(409);
      expect(await code(res)).toBe("siteAdmin.last");
    }
  );

  it("refuses a visitor", { tags: ["016-US4"] }, async () => {
    const guest = await createGuest();

    const res = await call(
      "PUT",
      `/admin/guests/${guest.id}/site-admin`,
      { siteAdmin: true },
      await verifiedGuestValue(guest.id)
    );

    expect(res.status).toBe(403);
  });
});

describe("POST /api/v1/auth/bootstrap-check", () => {
  it(
    "lists the names only to a holder of a live link",
    { tags: ["015-US6"] },
    async () => {
      const ada = await createGuest({ name: "Ada Lovelace" });
      const token = (await peopleUseCases().issueBootstrapToken()).token;

      const res = await call("POST", "/auth/bootstrap-check", { token });

      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({
        guests: [{ id: ada.id, name: "Ada Lovelace" }],
      });
    }
  );

  it(
    "gives no names once the link is used",
    { tags: ["015-US6"] },
    async () => {
      const ada = await createGuest({ name: "Ada Lovelace" });
      const token = (await peopleUseCases().issueBootstrapToken()).token;
      await call("POST", "/auth/bootstrap", {
        token,
        guestId: ada.id,
        username: "ada",
        password: "correct horse",
      });

      const res = await call("POST", "/auth/bootstrap-check", { token });

      expect(res.status).toBe(403);
      expect(await res.text()).not.toContain("Ada");
    }
  );

  it(
    "gives no names for a wrong, absent or expired link",
    { tags: ["015-US6"] },
    async () => {
      await createGuest({ name: "Ada Lovelace" });
      await getRepositories().bootstrapTokens.replace({
        hash: hashSessionToken("old-token"),
        createdAt: new Date(Date.now() - 48 * 3600_000),
        expiresAt: new Date(Date.now() - 24 * 3600_000),
      });

      const responses = [
        await call("POST", "/auth/bootstrap-check", { token: "old-token" }),
        await call("POST", "/auth/bootstrap-check", { token: "nope" }),
        await call("POST", "/auth/bootstrap-check", {}),
      ];

      expect(responses.map((r) => r.status)).toEqual([403, 403, 400]);
      for (const res of responses)
        expect(await res.text()).not.toContain("Ada");
    }
  );
});

describe("POST /api/v1/auth/bootstrap", () => {
  const issue = async () =>
    (await peopleUseCases().issueBootstrapToken()).token;

  it(
    "makes a new guest the site admin and signs them in",
    { tags: ["015-US6"] },
    async () => {
      const token = await issue();

      const res = await call("POST", "/auth/bootstrap", {
        token,
        name: "Ada",
        email: "ada@example.org",
        username: "ada",
        password: "correct horse",
      });

      expect(res.status).toBe(200);
      const guest =
        await getRepositories().guests.findByEmail("ada@example.org");
      expect(guest).toBeDefined();
      const { guests, loginSessions } = getRepositories();
      expect(await guests.getSiteAdmin(guest!.id)).toBe(true);
      expect(await guests.getUsername(guest!.id)).toBe("ada");
      const creds = await guests.getAuthCredentials(guest!.id);
      expect(
        await verifyUserPassword("correct horse", creds!.passwordHash)
      ).toBe(true);
      const cookie = (res.headers.get("set-cookie") ?? "")
        .split(";")[0]
        .split("=")[1];
      const row = await loginSessions.get(hashSessionToken(cookie));
      expect(row).toMatchObject({
        guestId: guest!.id,
        assurance: "verified",
        via: "password",
      });
    }
  );

  it(
    "makes an existing guest the site admin",
    { tags: ["015-US6"] },
    async () => {
      const guest = await createGuest();

      const res = await call("POST", "/auth/bootstrap", {
        token: await issue(),
        guestId: guest.id,
        username: "grace",
        password: "correct horse",
      });

      expect(res.status).toBe(200);
      expect(await getRepositories().guests.getSiteAdmin(guest.id)).toBe(true);
    }
  );

  it(
    "makes a new guest without an email the site admin",
    { tags: ["015-US6"] },
    async () => {
      const res = await call("POST", "/auth/bootstrap", {
        token: await issue(),
        name: "Ada",
        username: "ada",
        password: "correct horse",
      });

      expect(res.status).toBe(200);
      const { guests } = getRepositories();
      const id = [...(await guests.listUsernames()).keys()][0];
      expect(await guests.getSiteAdmin(id)).toBe(true);
    }
  );

  it("works once, then the link is spent", { tags: ["015-US6"] }, async () => {
    const token = await issue();
    const body = {
      token,
      name: "Ada",
      email: "ada@example.org",
      username: "ada",
      password: "correct horse",
    };
    await call("POST", "/auth/bootstrap", body);

    const again = await call("POST", "/auth/bootstrap", {
      ...body,
      email: "eve@example.org",
      username: "eve",
    });

    expect(again.status).toBe(403);
    expect(await code(again)).toBe("bootstrap.tokenWrong");
  });

  it(
    "ends the earlier link when a new one is issued",
    { tags: ["015-US6"] },
    async () => {
      const first = await issue();
      await issue();

      const res = await call("POST", "/auth/bootstrap", {
        token: first,
        name: "Ada",
        email: "ada@example.org",
        username: "ada",
        password: "correct horse",
      });

      expect(res.status).toBe(403);
    }
  );

  it("refuses an expired link", { tags: ["015-US6"] }, async () => {
    await getRepositories().bootstrapTokens.replace({
      hash: hashSessionToken("old-token"),
      createdAt: new Date(Date.now() - 48 * 3600_000),
      expiresAt: new Date(Date.now() - 24 * 3600_000),
    });

    const res = await call("POST", "/auth/bootstrap", {
      token: "old-token",
      name: "Ada",
      email: "ada@example.org",
      username: "ada",
      password: "correct horse",
    });

    expect(res.status).toBe(403);
    expect(await code(res)).toBe("bootstrap.tokenWrong");
  });

  it(
    "keeps the link when the password is too weak",
    { tags: ["015-US6"] },
    async () => {
      const token = await issue();
      const body = {
        token,
        name: "Ada",
        email: "ada@example.org",
        username: "ada",
      };

      const weak = await call("POST", "/auth/bootstrap", {
        ...body,
        password: "short",
      });
      const retry = await call("POST", "/auth/bootstrap", {
        ...body,
        password: "correct horse",
      });

      expect(weak.status).toBe(400);
      expect(retry.status).toBe(200);
    }
  );
});

describe("the start-up announcement", () => {
  it(
    "issues a link only while no site admin exists",
    { tags: ["015-US6"] },
    async () => {
      expect(await peopleUseCases().announceBootstrap()).not.toBeNull();

      await siteAdmin();

      expect(await peopleUseCases().announceBootstrap()).toBeNull();
      expect(await peopleUseCases().announceBootstrap(true)).not.toBeNull();
    }
  );
});
