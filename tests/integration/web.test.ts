import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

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
import { withForwardedProto } from "@/server/http/forwarded";
import { web } from "@/server/http/web";

import { resetTestDb, setupTestDb } from "../helpers/db";
import { throughWeb } from "../helpers/through-web";

const dist = vi.hoisted(() => ({ dir: "" }));
vi.mock("@/utils/spa-files", async (original) => ({
  ...(await original<typeof import("@/utils/spa-files")>()),
  spaDir: () => dist.dir,
}));

beforeAll(async () => {
  setupTestDb();
  dist.dir = await fs.mkdtemp(path.join(os.tmpdir(), "spa-dist-"));
  await fs.mkdir(path.join(dist.dir, "assets"));
  await fs.writeFile(
    path.join(dist.dir, "index.html"),
    "<html><head></head><body>shell</body></html>"
  );
  await fs.writeFile(path.join(dist.dir, "assets/app.js"), "export {};");
});
beforeEach(() => {
  resetTestDb();
});
afterEach(() => vi.unstubAllEnvs());

const isShell = async (res: Response) =>
  res.status === 200 && (await res.text()).includes("shell");

describe("web: pages are the SPA's", () => {
  it("serves the shell for a page path to everyone, keeping the query", async () => {
    for (const p of ["/", "/conf/proposals?viewProposal=p1", "/conf?x=1"]) {
      const res = await throughWeb(p);
      expect(await isShell(res), p).toBe(true);
      expect(res.headers.get("location"), p).toBeNull();
    }
  });

  it("sends developers to the Vite server instead of a stale build", async () => {
    vi.stubEnv("SB_DEV_SPA_ORIGIN", "http://localhost:3000");
    const res = await throughWeb("/conf");
    expect(res.status).toBe(404);
    expect(await res.text()).toContain("http://localhost:3000");
    expect((await throughWeb("/_spa/assets/app.js")).status).toBe(404);
  });

  it("answers HEAD for a page like GET", async () => {
    const res = await throughWeb("/conf", { method: "HEAD" });
    expect(res.status).toBe(200);
  });

  it("has no site password route", async () => {
    expect((await throughWeb("/api/v1/auth/site")).status).toBe(404);
  });

  it("lets a visitor reach the health routes", async () => {
    for (const p of ["/api/v1/health", "/api/health"])
      expect((await throughWeb(p)).status, p).toBe(200);
  });

  it("answers an unknown /api path with problem details, not the shell", async () => {
    const res = await throughWeb("/api/nothing");
    expect(res.status).toBe(404);
  });

  it("keeps crafted paths on this origin", async () => {
    for (const p of ["//evil.com", "/\\evil.com", "/%2f%2fevil.com"]) {
      const res = await throughWeb(p);
      expect(await isShell(res), p).toBe(true);
      expect(res.headers.get("location"), p).toBeNull();
    }
  });

  it("denies framing and sniffing and trims the referrer on every response", async () => {
    for (const p of ["/api/health", "/media/site/x.webp", "/conf"]) {
      const res = await throughWeb(p);
      expect(res.headers.get("x-frame-options"), p).toBe("DENY");
      expect(res.headers.get("x-content-type-options"), p).toBe("nosniff");
      expect(res.headers.get("referrer-policy"), p).toBe(
        "strict-origin-when-cross-origin"
      );
    }
  });
});

// Installing the app and delivering push both fetch these without our cookie.
describe("web: public files", () => {
  it("serves the icons, service worker and room photos", async () => {
    for (const p of [
      "/favicon.ico",
      "/icon.svg",
      "/apple-touch-icon.png",
      "/icon-192.png",
      "/sw.js",
      "/one-on-one.webp",
      "/locations/loc-room-a.jpg",
    ])
      expect((await throughWeb(p)).status, p).toBe(200);
  });

  it("serves the SPA's hashed assets without the cookie, and never the shell for a missing one", async () => {
    const asset = await throughWeb("/_spa/assets/app.js");
    expect(asset.status).toBe(200);
    expect(asset.headers.get("content-type")).toMatch(/javascript/);
    expect((await throughWeb("/_spa/assets/none.js")).status).toBe(404);
    expect((await throughWeb("/_spa/index.html")).status).toBe(404);
  });

  it("answers a path merely ending in an image extension with the shell", async () => {
    for (const p of ["/secret.png", "/guests/leak.webp"])
      expect(await isShell(await throughWeb(p)), p).toBe(true);
  });
});

describe("web: page title", () => {
  it("is the site title from the settings", async () => {
    await getRepositories().settings.update({
      title: "Rationality Camp",
      description: "",
    });
    await fs.writeFile(
      path.join(dist.dir, "index.html"),
      "<html><head><title>SchellingBoard</title></head><body>shell</body></html>"
    );
    const html = await (await throughWeb("/")).text();
    expect(html).toContain("<title>Rationality Camp</title>");
  });
});

describe("web: manifest", () => {
  it("names the app after the site title, so the installed icon says whose event it is", async () => {
    await getRepositories().settings.update({
      title: "Rationality Camp",
      description: "Three days in the woods",
    });
    const res = await throughWeb("/manifest.webmanifest");
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({
      name: "Rationality Camp",
      description: "Three days in the woods",
    });
  });

  it("is installable: standalone, starting at the site root, with a maskable icon", async () => {
    const built = (await (
      await throughWeb("/manifest.webmanifest")
    ).json()) as {
      name: string;
      display: string;
      start_url: string;
      id: string;
      icons: { sizes: string; purpose?: string }[];
    };
    expect(built.name).toBe("Example Conference Weekend");
    expect([built.display, built.start_url, built.id]).toEqual([
      "standalone",
      "/",
      "/",
    ]);
    expect(built.icons.map((i) => i.sizes)).toEqual(
      expect.arrayContaining(["192x192", "512x512"])
    );
    expect(built.icons.some((i) => i.purpose === "maskable")).toBe(true);
  });
});

describe("web: behind a TLS-ending proxy", () => {
  const signIn = (forwarded: boolean) => {
    const req = new Request("http://test/api/v1/auth/login", {
      method: "POST",
      headers: {
        origin: "https://test",
        "x-forwarded-proto": "https",
      },
    });
    return web.fetch(forwarded ? withForwardedProto(req) : req);
  };
  const codeOf = async (res: Response) =>
    ((await res.json().catch(() => ({}))) as { code?: string }).code;

  it("accepts a sign-in whose Origin is the https address the proxy serves", async () => {
    expect(await codeOf(await signIn(true))).not.toBe("request.crossSite");
  });

  it("refuses the same request when the scheme is not carried over", async () => {
    expect(await codeOf(await signIn(false))).toBe("request.crossSite");
  });
});
