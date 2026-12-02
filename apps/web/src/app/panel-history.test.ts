// @module-tag 007-US5
import { createMemoryHistory } from "@tanstack/react-router";
import { describe, expect, it, vi } from "vitest";

import {
  backgroundOf,
  closePanel,
  createScrollReset,
  entryIndexOf,
  landOnPanel,
  openPanel,
  panelOf,
  panelPath,
  replaceBackground,
  sessionFormOf,
} from "./panel-history";

const session = (id: string) => ({
  kind: "session" as const,
  slug: "conf",
  id,
});

const start = () =>
  createMemoryHistory({
    initialEntries: ["/conf/schedule?view=agenda&loc=a&loc=b"],
  });

describe("panel history", () => {
  it("names a session by its own address", () => {
    expect(panelPath(session("s1"))).toBe("/conf/sessions/s1");
    expect(panelPath({ ...session("s1"), record: true })).toBe(
      "/conf/sessions/s1?record=count"
    );
  });

  it("names a proposal by its own address and stacks it on a session", () => {
    const history = start();
    openPanel(history, session("s1"));
    openPanel(
      history,
      { kind: "proposal", slug: "conf", id: "p1" },
      { fromPanel: true }
    );
    expect(history.location.pathname).toBe("/conf/proposals/p1");
    expect(panelOf(history.location)).toMatchObject({ depth: 2 });
  });

  it("names a 1-on-1 by its own address", () => {
    expect(panelPath({ kind: "meeting", slug: "conf", id: "m1" })).toBe(
      "/conf/meetings/m1"
    );
  });

  it("names a profile by its own address, over any page", () => {
    const history = createMemoryHistory({ initialEntries: ["/settings"] });
    openPanel(history, { kind: "profile", slug: "conf", id: "a b" });
    expect(history.location.pathname).toBe("/conf/people/a%20b");
    expect(backgroundOf(history.location).pathname).toBe("/settings");
  });

  it("opens over the page, which stays the background with its query intact", () => {
    const history = start();
    openPanel(history, session("s1"));
    expect(history.location.pathname).toBe("/conf/sessions/s1");
    expect(panelOf(history.location)).toMatchObject({ depth: 1 });
    expect(backgroundOf(history.location)).toMatchObject({
      pathname: "/conf/schedule",
      search: "?view=agenda&loc=a&loc=b",
    });
  });

  it("adds an entry from inside the panel and removes it with Back", () => {
    const history = start();
    openPanel(history, session("s1"));
    openPanel(history, session("s2"), { fromPanel: true });
    expect(panelOf(history.location)).toMatchObject({ depth: 2 });
    history.back();
    expect(panelOf(history.location)).toMatchObject({
      depth: 1,
      item: { id: "s1" },
    });
  });

  it("closes a whole stack back to the page as it was left", () => {
    const history = start();
    openPanel(history, session("s1"));
    openPanel(history, session("s2"), { fromPanel: true });
    closePanel(history);
    expect(panelOf(history.location)).toBeUndefined();
    expect(history.location.pathname).toBe("/conf/schedule");
  });

  it("carries what the page behind changed over to the entry it returns to", async () => {
    const history = start();
    openPanel(history, session("s1"));
    replaceBackground(history, "?view=agenda&q=talk");
    closePanel(history);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(history.location.pathname).toBe("/conf/schedule");
    expect(history.location.search).toBe("?view=agenda&q=talk");
  });

  it("starts a new stack for a click on the page behind", async () => {
    const history = start();
    openPanel(history, session("s1"));
    openPanel(history, session("s2"), { fromPanel: true });
    openPanel(history, session("s3"));
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(panelOf(history.location)).toMatchObject({
      depth: 1,
      item: { id: "s3" },
    });
    closePanel(history);
    expect(panelOf(history.location)).toBeUndefined();
  });

  it("keeps a link's hash and ignores a stray history event while going back", async () => {
    const history = start();
    openPanel(history, session("s1"));
    openPanel(history, session("s2"), { fromPanel: true });
    openPanel(history, session("s3"), { hash: "#comment-a" });
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(history.location.hash).toBe("#comment-a");
    expect(panelOf(history.location)).toMatchObject({ depth: 1 });
  });

  it("rewrites the background in place without losing the panel", () => {
    const history = start();
    openPanel(history, session("s1"));
    replaceBackground(history, "?view=grid");
    expect(panelOf(history.location)).toMatchObject({ item: { id: "s1" } });
    expect(backgroundOf(history.location).search).toBe("?view=grid");
    expect(history.location.pathname).toBe("/conf/sessions/s1");
  });

  it("lands on the page with the panel over it, one Back from the page", () => {
    const history = createMemoryHistory({
      initialEntries: ["/conf/sessions/s1#comment-c1"],
    });
    landOnPanel(history, session("s1"), "/conf/schedule", "#comment-c1");
    expect(panelOf(history.location)).toMatchObject({ landed: true });
    expect(history.location.hash).toBe("#comment-c1");
    closePanel(history);
    expect(history.location.pathname).toBe("/conf/schedule");
    expect(history.length).toBe(2);
  });
});

describe("scroll reset", () => {
  it("goes to the top only when the page behind changes", () => {
    const history = start();
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    const reset = createScrollReset();
    const at = () => reset({ location: history.location });

    expect(at()).toBe(false);
    expect(scrollTo).toHaveBeenCalledTimes(1);
    history.replace("/conf/schedule?view=grid");
    at();
    openPanel(history, session("s1"));
    at();
    closePanel(history);
    at();
    expect(scrollTo).toHaveBeenCalledTimes(1);
    history.push("/conf/proposals");
    at();
    expect(scrollTo).toHaveBeenCalledTimes(2);
  });
});

describe("the entry of the page behind a panel", () => {
  it("is the page's own position, whatever panels are open over it", () => {
    const history = start();
    history.push("/conf/proposals");
    const page = entryIndexOf(history.location);
    openPanel(history, session("s1"));
    openPanel(
      history,
      { kind: "proposal", slug: "conf", id: "p1" },
      { fromPanel: true }
    );
    expect(entryIndexOf(history.location)).toBe(page);
  });
});

describe("form panels", () => {
  const form = (id?: string) => ({
    kind: "proposal-form" as const,
    slug: "conf",
    id,
  });

  it("names the add and edit forms by their own addresses", () => {
    expect(panelPath(form())).toBe("/conf/proposals/new");
    expect(panelPath(form("p 1"))).toBe("/conf/proposals/p%201/edit");
  });
});

describe("the session form panel", () => {
  const form = (id?: string, prefill = {}) => ({
    kind: "session-form" as const,
    slug: "conf",
    id,
    prefill,
  });

  it("names the add form with the slot or proposal, and the edit form by id", () => {
    expect(panelPath(form())).toBe("/conf/sessions/new");
    expect(
      panelPath(form(undefined, { day: "2026-06-15", time: "10:00" }))
    ).toBe("/conf/sessions/new?day=2026-06-15&time=10%3A00");
    expect(panelPath(form(undefined, { proposalId: "p" }))).toBe(
      "/conf/sessions/new?proposalID=p"
    );
    expect(panelPath(form("s 1"))).toBe("/conf/sessions/s%201/edit");
  });

  it("is read back from those addresses and the former ones", () => {
    expect(
      sessionFormOf("conf", "/conf/sessions/new", "?location=Room")
    ).toMatchObject({
      id: undefined,
      prefill: { location: "Room" },
    });
    expect(sessionFormOf("conf", "/conf/add-session", "")).toMatchObject({
      id: undefined,
    });
    expect(
      sessionFormOf("conf", "/conf/sessions/s%201/edit", "")
    ).toMatchObject({
      id: "s 1",
    });
    expect(
      sessionFormOf("conf", "/conf/edit-session", "?sessionID=s")
    ).toMatchObject({ id: "s" });
    expect(sessionFormOf("conf", "/conf/edit-session", "")).toMatchObject({
      id: undefined,
    });
    expect(sessionFormOf("conf", "/conf/sessions/s", "")).toBeNull();
  });
});
