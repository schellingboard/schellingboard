import { createApiClient } from "@schellingboard/api-client";
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import { resetTestDb, setupTestDb } from "../helpers/db";
import { createEvent } from "../helpers/factories";
import { throughWeb } from "../helpers/through-web";

function clientWithCookies(cookies: { name: string; value: string }[]) {
  return createApiClient({
    baseUrl: "http://test",
    fetch: async (request: Request) => {
      const url = new URL(request.url);
      return throughWeb(
        url.pathname + url.search,
        {
          method: request.method,
          headers: request.headers,
          body: (await request.text()) || undefined,
        },
        cookies
      );
    },
  });
}

beforeAll(() => setupTestDb());
beforeEach(() => {
  resetTestDb();
});
afterEach(() => vi.unstubAllEnvs());

describe("@schellingboard/api-client", () => {
  it(
    "reads the events, typed by the contract",
    { tags: ["019-US3"] },
    async () => {
      const event = await createEvent({ name: "Unconf" });
      const client = clientWithCookies([]);
      const { data, error } = await client.GET("/api/v1/events");
      expect(error).toBeUndefined();
      expect(data?.events.map(({ id, name }) => ({ id, name }))).toEqual([
        { id: event.id, name: "Unconf" },
      ]);
    }
  );

  it(
    "returns a refusal as a problem with its code",
    { tags: ["019-US3"] },
    async () => {
      const client = clientWithCookies([]);
      const { data, error, response } = await client.GET(
        "/api/v1/admin/guests"
      );
      expect(response.status).toBe(401);
      expect(data).toBeUndefined();
      expect(error).toMatchObject({ code: "admin.unauthenticated" });
    }
  );
});
