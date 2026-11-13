import { cleanup, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { FakeCall } from "../commands/fake-api";
import { open, running } from "./page-test-support";
import { openPanel } from "./panel-history";

vi.mock("./hard-navigate", () => ({
  hardNavigate: vi.fn(),
  hardReload: vi.fn(),
}));

afterEach(cleanup);
beforeEach(() => {
  Element.prototype.scrollTo = vi.fn() as never;
});

const person = (id: string, name: string, patch = {}) => ({
  id,
  name,
  aboutMe: null,
  avatarUrl: null,
  pronouns: null,
  basedIn: null,
  prompts: null,
  languages: null,
  contacts: null,
  profileUpdatedAt: null,
  version: 2,
  isHost: false,
  openToMeetings: false,
  labels: [],
  authProtected: false,
  ...patch,
});

const everyone = [
  person("al", "Al", { aboutMe: "Likes bees", authProtected: true }),
  person("bo", "Bo"),
];

const answers = (call: FakeCall): Response | undefined => {
  if (
    call.path.startsWith("/api/v1/attendees") ||
    /^\/api\/v1\/events\/[^/]+\/people\?/.test(call.path)
  )
    return Response.json({ items: everyone, nextCursor: null });
  if (call.path.endsWith("/activity"))
    return Response.json({ hosting: [], proposals: [] });
  if (call.path.endsWith("/meeting-options"))
    return Response.json({ options: [] });
  if (call.path.endsWith("/comments"))
    return Response.json({ items: [], nextCursor: null });
  if (call.method === "GET" && call.path === "/api/v1/me/profile")
    return Response.json(everyone[0]);
  if (call.method === "PUT" && call.path === "/api/v1/me/profile")
    return Response.json({ ...everyone[0], version: 3 });
  return undefined;
};

describe("the people pages", { tags: ["011-US3"] }, () => {
  it("lists the attendees, and opens a profile over the list on a new history entry", async () => {
    const { router } = await open({
      handler: answers,
      path: "/conf/people?q=bo",
      identity: "al",
    });

    await userEvent.click(await screen.findByRole("link", { name: /^Bo/ }));

    const profile = await screen.findByRole("dialog", { name: "Bo" });
    expect(router.history.location.pathname).toBe("/conf/people/bo");
    expect(screen.getByRole("link", { name: /^Bo/ })).toBeTruthy();
    await userEvent.click(
      within(profile).getByRole("button", { name: "Close" })
    );
    await waitFor(() =>
      expect(router.history.location.pathname).toBe("/conf/people")
    );
    expect(router.history.location.search).toBe("?q=bo");
  });

  it("brings the directory back to where its entry was left, once the rows are in", async () => {
    sessionStorage.setItem("scroll:0:/conf/people", '{"left":0,"top":420}');
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});

    await open({ handler: answers, path: "/conf/people", identity: "al" });

    await screen.findByRole("link", { name: /^Bo/ });
    await waitFor(() => expect(scrollTo).toHaveBeenCalledWith(0, 420));
    sessionStorage.clear();
  });

  it("opens a profile address over the directory, which Prev and Next walk", async () => {
    const { router } = await open({
      handler: answers,
      path: "/conf/people/bo?q=a",
      identity: "al",
    });

    const profile = await screen.findByRole("dialog", { name: "Bo" });
    expect(screen.getByRole("search")).toBeTruthy();
    expect(router.history.location.pathname).toBe("/conf/people/bo");
    expect(
      within(profile).getByRole("button", { name: "Next attendee" })
    ).toBeTruthy();
    await userEvent.click(
      within(profile).getByRole("button", { name: "Close" })
    );
    await waitFor(() =>
      expect(router.history.location.pathname).toBe("/conf/people")
    );
    expect(router.history.location.search).toBe("?q=a");
  });

  it("opens a profile over a page of an event, with nothing to walk", async () => {
    const { router } = await open({
      handler: (call) =>
        call.path.startsWith("/api/v1/events/conf/people?")
          ? Response.json({
              items: [...everyone, person("mia", "Mia")],
              nextCursor: null,
            })
          : answers(call),
      path: "/conf/proposals",
      identity: "mia",
    });

    await userEvent.click(
      await screen.findByRole("button", { name: /^Your name: MIA/ })
    );
    await userEvent.click(
      await screen.findByRole("menuitem", { name: "My profile" })
    );

    const profile = await screen.findByRole("dialog", { name: "Mia" });
    expect(router.history.location.pathname).toBe("/conf/people/mia");
    expect(
      within(profile).queryByRole("button", { name: "Next attendee" })
    ).toBeNull();
    await userEvent.click(
      within(profile).getByRole("button", { name: "Close" })
    );
    await waitFor(() =>
      expect(router.history.location.pathname).toBe("/conf/proposals")
    );
  });

  it("opens a session from a profile over the directory, in that event's panel", async () => {
    const { router } = await open({
      handler: (call) =>
        call.path.endsWith("/activity")
          ? Response.json({
              hosting: [{ id: "s", title: "Talk", eventSlug: "conf" }],
              proposals: [],
            })
          : answers(call),
      path: "/conf/people/bo",
      identity: "al",
    });

    const profile = await screen.findByRole("dialog", { name: "Bo" });
    await userEvent.click(
      await within(profile).findByRole("link", { name: "Talk" })
    );

    const session = await screen.findByRole("dialog", {
      name: "Session details",
    });
    expect(within(session).getByText("Talk")).toBeTruthy();
    expect(router.history.location.pathname).toBe("/conf/sessions/s");
    expect(screen.getByRole("search")).toBeTruthy();
    await userEvent.click(
      within(session).getByRole("button", { name: "Close" })
    );
    await waitFor(() =>
      expect(router.history.location.pathname).toBe("/conf/people")
    );
  });

  it("opens a session from a profile over a page of the same event", async () => {
    const { router } = await open({
      handler: (call) =>
        call.path.endsWith("/activity")
          ? Response.json({
              hosting: [{ id: "s", title: "Talk", eventSlug: "conf" }],
              proposals: [],
            })
          : answers(call),
      path: "/conf/proposals",
      identity: "al",
    });
    await screen.findAllByRole("heading", { name: /proposals/i });
    openPanel(router.history, { kind: "profile", slug: "conf", id: "bo" });
    const profile = await screen.findByRole("dialog", { name: "Bo" });
    await userEvent.click(
      await within(profile).findByRole("link", { name: "Talk" })
    );
    await screen.findByRole("dialog", { name: "Session details" });
    expect(router.history.location.pathname).toBe("/conf/sessions/s");
  });

  it("says so, and closes, when the event of a linked session cannot load", async () => {
    const { router } = await open({
      handler: (call) =>
        call.path === "/api/v1/events/other/snapshot"
          ? Response.json({
              ...running,
              event: { ...running.event, id: "e2", slug: "other" },
            })
          : call.path.endsWith("/activity")
            ? Response.json({
                hosting: [{ id: "s", title: "Talk", eventSlug: "conf" }],
                proposals: [],
              })
            : answers(call),
      snapshot: new Response(null, { status: 500 }),
      path: "/other/people/bo",
      identity: "al",
    });
    const profile = await screen.findByRole("dialog", { name: "Bo" });
    await userEvent.click(
      await within(profile).findByRole("link", { name: "Talk" })
    );
    const panel = await screen.findByRole("dialog", { name: "Event details" });
    expect(await within(panel).findByText(/could not be loaded/)).toBeTruthy();
    await userEvent.click(within(panel).getByRole("button", { name: "Close" }));
    await waitFor(() =>
      expect(router.history.location.pathname).toBe("/other/people")
    );
  });

  it("opens an item of one event over a page of another", async () => {
    const { router } = await open({
      handler: (call) =>
        call.path === "/api/v1/events/other/snapshot"
          ? Response.json({
              ...running,
              event: { ...running.event, id: "e2", slug: "other" },
            })
          : answers(call),
      path: "/other/proposals",
      identity: "al",
    });
    await screen.findAllByRole("heading", { name: /proposals/i });
    openPanel(router.history, { kind: "session", slug: "conf", id: "s" });
    await screen.findByRole("dialog", { name: "Session details" });
    expect(router.history.location.pathname).toBe("/conf/sessions/s");
  });

  it("sends the old directory address, with its search, to the first event", async () => {
    const { router } = await open({
      handler: answers,
      path: "/guests?q=bo",
      identity: "al",
    });

    await screen.findByRole("link", { name: /^Bo/ });
    expect(router.history.location.pathname).toBe("/conf/people");
    expect(router.history.location.search).toBe("?q=bo");
  });

  it("sends the old directory address to the first event whose people the viewer can read", async () => {
    const { router } = await open({
      handler: (call) =>
        call.path === "/api/v1/events"
          ? Response.json({
              events: [
                { ...running.event, access: "program" },
                {
                  ...running.event,
                  id: "e2",
                  slug: "other",
                  access: "insider",
                },
              ],
              now: running.now,
            })
          : answers(call),
      path: "/guests",
      identity: "al",
    });

    await waitFor(() =>
      expect(router.history.location.pathname).toBe("/other/people")
    );
  });

  it("sends the old profile address to that profile in the first event", async () => {
    const { router } = await open({
      handler: answers,
      path: "/guests/bo",
      identity: "al",
    });

    await screen.findByRole("dialog", { name: "Bo" });
    expect(router.history.location.pathname).toBe("/conf/people/bo");
  });
});

describe("the edit-profile page", { tags: ["011-US1"] }, () => {
  it("asks to select a name first", async () => {
    await open({ handler: answers, path: "/guests/edit", identity: null });

    expect(await screen.findByText(/Select your name/)).toBeTruthy();
  });

  it("asks to log in when the chosen name is protected", async () => {
    await open({
      handler: (call) =>
        call.path === "/api/v1/me/identity" && call.method === "GET"
          ? Response.json({ guestId: null, awaitingLogin: true })
          : answers(call),
      path: "/guests/edit",
      identity: null,
    });

    expect(await screen.findByText(/This name is protected/)).toBeTruthy();
  });

  it("says the profile was not found when it cannot be read", async () => {
    await open({
      handler: (call) =>
        call.method === "GET" && call.path === "/api/v1/me/profile"
          ? Response.json(
              { code: "profile.notFound", title: "Profile not found" },
              { status: 404 }
            )
          : answers(call),
      path: "/guests/edit",
      identity: "al",
    });

    expect(
      await screen.findByText(/Profile not found, please log in/)
    ).toBeTruthy();
  });

  it("saves the viewer's own profile in the panel and returns to the directory", async () => {
    const { calls, router } = await open({
      handler: answers,
      path: "/guests/edit",
      identity: "al",
    });
    const form = await screen.findByRole("dialog", {
      name: "Edit profile form",
    });

    await userEvent.type(
      await within(form).findByLabelText("Based in"),
      "Oslo"
    );
    await userEvent.click(within(form).getByRole("button", { name: "Save" }));

    await waitFor(() =>
      expect(
        screen.queryByRole("dialog", { name: "Edit profile form" })
      ).toBeNull()
    );
    expect(router.history.location.pathname).toBe("/conf/people");
    expect(
      calls.find((c) => c.method === "PUT" && c.path === "/api/v1/me/profile")
        ?.body
    ).toMatchObject({ basedIn: "Oslo", expectedVersion: 2 });
    expect(calls.some((c) => c.path.startsWith("/api/v1/attendees"))).toBe(
      false
    );
  });
});
