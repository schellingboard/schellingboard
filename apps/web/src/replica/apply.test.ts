// @module-tag 007-US8
import type { FeedMessage } from "@schellingboard/contracts/feed";
import { apply } from "@schellingboard/contracts/feed-apply";
import { VoteChoice } from "@schellingboard/domain/vote";
import * as fc from "fast-check";
import { describe, expect, it } from "vitest";

import { snapshot } from "./snapshot-fixture";

const [talk] = snapshot.sessions;

const changed = (seq: number, id: string, title: string): FeedMessage => ({
  seq,
  type: "session.changed",
  commandKey: null,
  session: { ...talk, id, title },
});

const deleted = (seq: number, sessionId: string): FeedMessage => ({
  seq,
  type: "session.deleted",
  commandKey: null,
  sessionId,
});

const replay = (messages: FeedMessage[], from = snapshot) =>
  messages.reduce(apply, from);

describe("apply", () => {
  it("replaces a changed session and adds a new one", () => {
    const after = replay([changed(8, "s", "Renamed"), changed(9, "n", "New")]);

    expect(after.seq).toBe(9);
    expect(after.sessions.map((s) => [s.id, s.title])).toEqual([
      ["s", "Renamed"],
      ["unscheduled", "Later"],
      ["n", "New"],
    ]);
    expect(after.counts).toEqual({ s: 4, unscheduled: 0, n: 0 });
  });

  it("removes a deleted session and its count", () => {
    const after = apply(snapshot, deleted(8, "s"));

    expect(after.sessions.map((s) => s.id)).toEqual(["unscheduled"]);
    expect(after.counts).toEqual({ unscheduled: 0 });
  });

  it("sets a session's count, leaving a session it does not hold", () => {
    const counted = (sessionId: string): FeedMessage => ({
      seq: 8,
      type: "session.attendanceChanged",
      commandKey: null,
      sessionId,
      numRsvps: 9,
    });

    expect(apply(snapshot, counted("s")).counts).toEqual({
      s: 9,
      unscheduled: 0,
    });
    expect(apply(snapshot, counted("gone")).counts).toEqual(snapshot.counts);
  });

  it("adds and removes the viewer's own RSVP, once", () => {
    const mine = snapshot.me!.guestId;
    const added: FeedMessage = {
      seq: 8,
      type: "rsvp.added",
      commandKey: null,
      rsvp: { id: "r", sessionId: "unscheduled", guestId: mine },
    };
    const withRsvp = apply(snapshot, added);
    const removed: FeedMessage = {
      seq: 9,
      type: "rsvp.removed",
      commandKey: null,
      sessionId: "unscheduled",
      guestId: mine,
    };

    expect(withRsvp.me!.rsvps.filter((r) => r.id === "r")).toHaveLength(1);
    expect(apply(withRsvp, removed).me!.rsvps).toEqual(snapshot.me!.rsvps);
  });

  it("ignores an RSVP of another guest", () => {
    const other: FeedMessage = {
      seq: 8,
      type: "rsvp.added",
      commandKey: null,
      rsvp: { id: "r", sessionId: "s", guestId: "someone-else" },
    };

    expect(apply(snapshot, other).me).toEqual(snapshot.me);
  });

  it("keeps days in order of their start, and drops a deleted one", () => {
    const [first] = snapshot.days;
    const later = { ...first, id: "later", start: "2999-01-01T00:00:00.000Z" };
    const earlier = {
      ...first,
      id: "earlier",
      start: "1999-01-01T00:00:00.000Z",
    };
    const day = (seq: number, d: typeof later): FeedMessage => ({
      seq,
      type: "day.created",
      commandKey: null,
      day: d,
    });

    const after = replay([day(8, later), day(9, earlier), day(10, earlier)]);

    expect(after.days.map((d) => d.id)).toEqual([
      "earlier",
      ...snapshot.days.map((d) => d.id),
      "later",
    ]);
    const removed = apply(after, {
      seq: 11,
      type: "day.deleted",
      commandKey: null,
      dayId: "later",
    });
    expect(removed.days.map((d) => d.id)).not.toContain("later");
  });

  it("keeps shared moments by start and id", () => {
    const moment = (id: string, start: string) => ({
      id,
      dayId: "d",
      title: id,
      description: "",
      start,
      end: "2030-01-01T20:00:00.000Z",
    });
    const sent = (seq: number, m: ReturnType<typeof moment>): FeedMessage => ({
      seq,
      type: "moment.changed",
      commandKey: null,
      moment: m,
    });
    const after = replay([
      sent(8, moment("b", "2030-01-01T12:00:00.000Z")),
      sent(9, moment("a", "2030-01-01T10:00:00.000Z")),
      sent(10, { ...moment("b", "2030-01-01T12:00:00.000Z"), title: "Lunch" }),
    ]);
    expect(after.moments.map((m) => [m.id, m.title])).toEqual([
      ["a", "a"],
      ["b", "Lunch"],
    ]);

    const without = apply(after, {
      seq: 11,
      type: "moment.deleted",
      commandKey: null,
      momentId: "a",
    });
    expect(without.moments.map((m) => m.id)).toEqual(["b"]);
  });

  it("replaces the event on an event change", () => {
    const after = apply(snapshot, {
      seq: 8,
      type: "event.changed",
      commandKey: null,
      event: { ...snapshot.event, name: "Renamed" },
    });

    expect(after.event.name).toBe("Renamed");
  });

  it("ignores a change it already holds", () => {
    expect(apply(snapshot, changed(7, "s", "Stale"))).toBe(snapshot);
  });

  it("skips a type it does not know, moving past it", () => {
    const unknown = { seq: 8, type: "session.renamed.v9" } as unknown;

    const after = apply(snapshot, unknown as FeedMessage);

    expect(after).toEqual({ ...snapshot, seq: 8 });
  });

  it("ends in the same state however often a feed is replayed", async () => {
    const message = fc.record({
      gap: fc.integer({ min: 1, max: 3 }),
      again: fc.boolean(),
      body: fc.oneof(
        fc
          .tuple(fc.constantFrom("s", "t", "u"), fc.string())
          .map(([id, title]) => ({ kind: "changed" as const, id, title })),
        fc
          .constantFrom("s", "t", "u")
          .map((id) => ({ kind: "deleted" as const, id }))
      ),
    });
    await fc.assert(
      fc.property(
        fc.array(message, { maxLength: 20 }),
        fc.nat(),
        (drawn, cut) => {
          let seq = snapshot.seq;
          const feed = drawn.map(({ gap, body }) => {
            seq += gap;
            return body.kind === "changed"
              ? changed(seq, body.id, body.title)
              : deleted(seq, body.id);
          });
          const delivered = feed.flatMap((m, i) =>
            drawn[i].again ? [m, m] : [m]
          );
          const once = replay(feed);
          const resumed = replay(
            delivered,
            replay(delivered.slice(0, cut % (delivered.length + 1)))
          );
          expect(replay(delivered)).toEqual(once);
          expect(replay(feed, once)).toEqual(once);
          expect(resumed).toEqual(once);
        }
      ),
      { seed: 1169, numRuns: 200 }
    );
  });
});

describe("apply: proposals", () => {
  const proposal = {
    id: "p",
    eventId: "e",
    title: "Idea",
    description: null,
    durationMinutes: null,
    createdTime: snapshot.now,
    updatedTime: snapshot.now,
    hosts: [],
    cohostWanted: false,
    cohostWantedNote: null,
    version: 1,
  };

  it("adds, replaces and removes a proposal", () => {
    const created = apply(snapshot, {
      seq: 8,
      type: "proposal.created",
      commandKey: null,
      proposal,
    });
    const changedOne = apply(created, {
      seq: 9,
      type: "proposal.changed",
      commandKey: null,
      proposal: { ...proposal, title: "Renamed", version: 2 },
    });
    const gone = apply(changedOne, {
      seq: 10,
      type: "proposal.deleted",
      commandKey: null,
      proposalId: "p",
    });

    expect(created.proposals).toEqual([proposal]);
    expect(changedOne.proposals).toEqual([
      { ...proposal, title: "Renamed", version: 2 },
    ]);
    expect(gone.proposals).toEqual([]);
  });

  it("replaces a changed proposal where it is", () => {
    const other = { ...proposal, id: "q" };
    const start = { ...snapshot, proposals: [proposal, other] };
    const changed = apply(start, {
      seq: 9,
      type: "proposal.changed",
      commandKey: null,
      proposal: { ...proposal, title: "Renamed", version: 2 },
    });

    expect(changed.proposals.map((p) => p.id)).toEqual(["p", "q"]);
  });
});

describe("apply: own votes", () => {
  const vote = (proposalId: string, choice: VoteChoice) => ({
    proposalId,
    choice,
  });
  const start = {
    ...snapshot,
    me: snapshot.me && {
      ...snapshot.me,
      votes: [vote("a", VoteChoice.interested), vote("b", VoteChoice.maybe)],
    },
  };

  it("casts in place and withdraws", () => {
    const changed = apply(start, {
      seq: 9,
      type: "vote.cast",
      commandKey: null,
      vote: vote("a", VoteChoice.skip),
    });
    const withdrawn = apply(changed, {
      seq: 10,
      type: "vote.withdrawn",
      commandKey: null,
      proposalId: "b",
    });

    expect(changed.me?.votes).toEqual([
      vote("a", VoteChoice.skip),
      vote("b", VoteChoice.maybe),
    ]);
    expect(withdrawn.me?.votes).toEqual([vote("a", VoteChoice.skip)]);
  });

  describe("labels", () => {
    const label = (guestIds: string[], name = "Orga") => ({
      id: "l",
      eventId: "e",
      name,
      description: "",
      color: "red" as const,
      guestIds,
    });
    const labelChanged = (seq: number, guestIds: string[], name?: string) =>
      ({
        seq,
        type: "label.changed",
        commandKey: null,
        label: label(guestIds, name),
      }) as FeedMessage;

    it("adds a label, then replaces it in place", () => {
      const after = replay([
        labelChanged(8, []),
        labelChanged(9, ["mia"], "Crew"),
      ]);

      expect(after.labels).toEqual([label(["mia"], "Crew")]);
    });

    it("drops a deleted label", () => {
      const after = replay([
        labelChanged(8, []),
        { seq: 9, type: "label.deleted", commandKey: null, labelId: "l" },
      ]);

      expect(after.labels).toEqual([]);
    });

    it("takes a guest who left the event off its labels", () => {
      const after = replay([
        labelChanged(8, ["mia", "hal"]),
        { seq: 9, type: "guest.removed", commandKey: null, guestId: "mia" },
      ]);

      expect(after.labels).toEqual([label(["hal"])]);
    });
  });
});
