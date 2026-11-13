// @module-tag 007-US8
import {
  type Actor,
  type Audience,
  changes,
  legacyEventAudience,
  reaches,
  type RecordedChange,
  type Viewer,
} from "@schellingboard/domain/change";
import type { Session } from "@schellingboard/domain/session";
import { describe, expect, it } from "vitest";

import { project } from "@/server/feed/project";

const session: Session = {
  id: "s",
  eventId: "e",
  title: "Talk",
  description: "",
  capacity: 10,
  adminManaged: false,
  blocker: false,
  closed: false,
  hosts: [],
  locations: [],
  numRsvps: 0,
  version: 1,
};

function recorded(actor: Actor): RecordedChange {
  const change = changes.sessionChanged(session, session, {
    actor,
    at: new Date(0),
  });
  return {
    ...change,
    seq: 1,
    id: "c",
    audience: { kind: "program" },
    commandKey: "k",
  };
}

const guest = (guestId: string): Viewer => ({
  guestId,
  admin: false,
  tier: "insider",
});
const admin: Viewer = { guestId: null, admin: true, tier: "insider" };
const anonymous: Viewer = { guestId: null, admin: false, tier: "program" };

describe("project", () => {
  it("sends a guest's command key to that guest only", () => {
    const change = recorded({ type: "guest", id: "mia" });

    expect(project(change, guest("mia"))?.commandKey).toBe("k");
    expect(project(change, guest("ben"))?.commandKey).toBeNull();
    expect(project(change, admin)?.commandKey).toBeNull();
    expect(project(change, anonymous)?.commandKey).toBeNull();
  });

  it("sends an admin's command key to admins only", () => {
    const change = recorded({ type: "admin" });

    expect(project(change, admin)?.commandKey).toBe("k");
    expect(project(change, guest("mia"))?.commandKey).toBeNull();
  });

  it("sends the system's command key to no one", () => {
    const change = recorded({ type: "system" });

    expect(project(change, admin)?.commandKey).toBeNull();
    expect(project(change, guest("mia"))?.commandKey).toBeNull();
  });
});

describe("reaches", () => {
  const viewers = [guest("mia"), guest("ben"), admin, anonymous];
  const reached = (audience: Audience | null) =>
    viewers.map((viewer) => reaches(audience, viewer));

  it("reaches everyone for the program", () => {
    expect(reached({ kind: "program" })).toEqual([true, true, true, true]);
  });

  it("reaches only insiders for the people", () => {
    expect(reached({ kind: "insiders" })).toEqual([true, true, true, false]);
  });

  it("reaches only the named guests", () => {
    expect(reached({ kind: "guests", ids: ["mia"] })).toEqual([
      true,
      false,
      false,
      false,
    ]);
  });

  it("reaches only admins", () => {
    expect(reached({ kind: "admins" })).toEqual([false, false, true, false]);
  });

  it("reaches no one for a change logged without an audience", () => {
    expect(reached(null)).toEqual([false, false, false, false]);
  });
});

describe("legacyEventAudience", () => {
  it("sends people changes to insiders and the rest to the program", () => {
    expect(legacyEventAudience("guest.changed")).toEqual({ kind: "insiders" });
    expect(legacyEventAudience("guest.removed")).toEqual({ kind: "insiders" });
    expect(legacyEventAudience("session.changed")).toEqual({
      kind: "program",
    });
  });
});
