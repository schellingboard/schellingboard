// @module-tag 019-US6
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { openApiDocument } from "@/server/http/openapi";

import { throughWeb } from "../helpers/through-web";

beforeEach(() => {});
afterEach(() => vi.unstubAllEnvs());

const getAsAttendee = (path: string) => throughWeb(path);

describe("API docs", () => {
  it("serves the OpenAPI document of the running version", async () => {
    const res = await getAsAttendee("/api/v1/openapi.json");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual(openApiDocument());
  });

  it("declares which cookie each endpoint needs", () => {
    const { paths = {}, components } = openApiDocument();
    expect(Object.keys(components?.securitySchemes ?? {})).toEqual([
      "guestAuth",
    ]);
    expect(paths["/api/v1/health"].get).not.toHaveProperty("security");
    expect(paths["/api/v1/admin/events"].post?.security).toEqual([
      { guestAuth: [] },
    ]);
    expect(paths["/api/v1/events"].get).not.toHaveProperty("security");
  });

  it("serves the API reference with its script from the site itself", async () => {
    const page = await getAsAttendee("/api/v1/docs");
    expect(page.status).toBe(200);
    expect(page.headers.get("content-type")).toMatch(/^text\/html/);
    const html = await page.text();
    expect(html).toContain('src="/api/v1/docs/scalar.js"');
    expect(html).toContain("/api/v1/openapi.json");
    expect(html).not.toMatch(/https?:\/\//);

    const script = await getAsAttendee("/api/v1/docs/scalar.js");
    expect(script.status).toBe(200);
    expect(script.headers.get("content-type")).toMatch(/^text\/javascript/);
    expect((await script.text()).length).toBeGreaterThan(100_000);
  });

  it.each(["false", "0"])(
    "serves none of it with SB_API_DOCS=%s",
    async (value) => {
      vi.stubEnv("SB_API_DOCS", value);
      for (const path of [
        "/api/v1/openapi.json",
        "/api/v1/docs",
        "/api/v1/docs/scalar.js",
      ]) {
        const res = await getAsAttendee(path);
        expect(res.status).toBe(404);
        expect(await res.json()).toMatchObject({ code: "route.notFound" });
      }
    }
  );
});
