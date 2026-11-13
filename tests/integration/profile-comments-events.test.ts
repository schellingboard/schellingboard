// @module-tag 023-US5
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import { getRepositories } from "@/db/container";
import { GET } from "@/tests/helpers/v1-route";

import { resetTestDb, setupTestDb } from "../helpers/db";
import { createEvent, createGuest } from "../helpers/factories";
import { GUEST_COOKIE_NAME, verifiedGuestValue } from "../helpers/guest-cookie";

const call = async (
  method: "GET" | "POST",
  path: string,
  guestId: string,
  body?: object
) =>
  GET(
    new Request(`http://test/api/v1${path}`, {
      method,
      headers: {
        cookie: `${GUEST_COOKIE_NAME}=${await verifiedGuestValue(guestId)}`,
        "content-type": "application/json",
      },
      body: body ? JSON.stringify(body) : undefined,
    })
  );

const comments = (slug: string, profileId: string) =>
  `/events/${slug}/people/${profileId}/comments`;

const world = async () => {
  const first = await createEvent({ name: "First", identityMode: "verified" });
  const second = await createEvent({
    name: "Second",
    identityMode: "verified",
  });
  const ann = await createGuest({ eventId: first.id, name: "Ann" });
  const bob = await createGuest({ eventId: first.id, name: "Bob" });
  await getRepositories().guests.assignToEvent(second.id, [ann.id, bob.id]);
  const stranger = await createGuest({ eventId: second.id, name: "Cy" });
  return { first, second, ann, bob, stranger };
};

beforeAll(() => setupTestDb());
beforeEach(() => {
  resetTestDb();
  vi.stubEnv("AUTH_SECRET", "0123456789abcdef0123456789abcdef");
});

describe("profile comments belong to an event", () => {
  it("shows a comment only in the event it was written in", async () => {
    const { first, second, ann, bob } = await world();
    const posted = await call("POST", comments(first.slug, ann.id), bob.id, {
      body: "Nice talk",
    });
    expect(posted.status).toBe(201);

    const read = async (slug: string) =>
      (
        (await (await call("GET", comments(slug, ann.id), bob.id)).json()) as {
          items: { body: string }[];
        }
      ).items.map((c) => c.body);
    expect(await read(first.slug)).toEqual(["Nice talk"]);
    expect(await read(second.slug)).toEqual([]);
  });

  it("refuses a comment on someone who is not in the event", async () => {
    const { first, ann, stranger } = await world();
    const res = await call("POST", comments(first.slug, stranger.id), ann.id, {
      body: "Hi",
    });
    expect(res.status).toBe(404);
    expect(await res.json()).toMatchObject({ code: "profile.notFound" });
  });

  it("refuses a reply to a comment written in another event", async () => {
    const { first, second, ann, bob } = await world();
    const parent = (await (
      await call("POST", comments(first.slug, ann.id), bob.id, { body: "Top" })
    ).json()) as { id: string };

    const res = await call("POST", comments(second.slug, ann.id), bob.id, {
      body: "Misfiled",
      parentId: parent.id,
    });
    expect(res.status).toBe(400);
    expect(await res.json()).toMatchObject({ code: "comment.parentInvalid" });
  });

  it("answers an unknown event with 404", async () => {
    const { ann, bob } = await world();
    const res = await call("GET", comments("nowhere", ann.id), bob.id);
    expect(res.status).toBe(404);
  });
});
