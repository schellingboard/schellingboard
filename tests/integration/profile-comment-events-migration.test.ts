// @module-tag 023-US5
import Database from "better-sqlite3";
import fs from "fs";
import os from "os";
import path from "path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { runMigrations } from "@/db/migrate";

import { MIGRATIONS, migrationsBefore } from "../helpers/migrations";

const PROFILE_COMMENT_EVENTS_IDX = 74;

let tempDir: string;
let db: Database.Database;

const eventOf = (commentId: string) =>
  (
    db
      .prepare("SELECT event_id FROM profile_comments WHERE comment_id = ?")
      .get(commentId) as { event_id: string } | undefined
  )?.event_id;

const like = (commentId: string, guest: string) =>
  db
    .prepare(
      "INSERT INTO comment_likes (comment_id, guest_id, created_time) VALUES (?, ?, '2030-01-01T00:00:00.000Z')"
    )
    .run(commentId, guest);

const comment = (
  id: string,
  author: string,
  profile: string,
  parent?: string
) => {
  db.prepare(
    "INSERT INTO comments (id, author_id, parent_id, body, created_time) VALUES (?, ?, ?, 'hi', '2030-01-01T00:00:00.000Z')"
  ).run(id, author, parent ?? null);
  db.prepare(
    "INSERT INTO profile_comments (comment_id, profile_id) VALUES (?, ?)"
  ).run(id, profile);
};

describe("the migration giving profile comments an event", () => {
  beforeAll(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "sb-profile-comments-"));
    db = new Database(path.join(tempDir, "data.db"));
    runMigrations(db, migrationsBefore(PROFILE_COMMENT_EVENTS_IDX, tempDir));

    for (const id of ["old", "new", "solo"])
      db.prepare(
        "INSERT INTO events (id, name, slug, link_token, kiosk_token) VALUES (?, ?, ?, ?, ?)"
      ).run(id, id, id, `l-${id}`, `k-${id}`);
    for (const id of ["ann", "bob", "cy", "lone"])
      db.prepare("INSERT INTO guests (id, name) VALUES (?, ?)").run(id, id);
    const join = (event: string, ...guests: string[]) => {
      for (const g of guests)
        db.prepare(
          "INSERT INTO event_guests (event_id, guest_id) VALUES (?, ?)"
        ).run(event, g);
    };
    join("old", "ann", "bob");
    join("new", "ann", "bob");
    join("solo", "cy");
    comment("shared", "bob", "ann");
    comment("reply", "ann", "ann", "shared");
    comment("subject-only", "lone", "cy");
    comment("nowhere", "lone", "lone");
    like("nowhere", "ann");
    comment("nowhere-reply", "ann", "lone", "nowhere");
    like("nowhere-reply", "bob");
    like("shared", "ann");
    db.prepare("INSERT INTO guests (id, name) VALUES ('wanderer', 'w')").run();
    join("solo", "wanderer");
    comment("author-only", "wanderer", "lone");

    runMigrations(db, MIGRATIONS);
  });

  afterAll(() => {
    db.close();
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  it("puts a comment in the newest event its author and subject share", () => {
    expect(eventOf("shared")).toBe("new");
  });

  it("keeps a reply in its thread's event", () => {
    expect(eventOf("reply")).toBe("new");
  });

  it("falls back to the subject's newest event", () => {
    expect(eventOf("subject-only")).toBe("solo");
  });

  it("falls back to the author's newest event", () => {
    expect(eventOf("author-only")).toBe("solo");
  });

  it("removes a comment that fits no event, and keeps the rest", () => {
    expect(eventOf("nowhere")).toBeUndefined();
    expect(eventOf("nowhere-reply")).toBeUndefined();
    expect(
      db
        .prepare("SELECT 1 FROM comment_likes WHERE comment_id LIKE 'nowhere%'")
        .all()
    ).toEqual([]);
    expect(db.prepare("SELECT 1 FROM comment_likes").all()).toHaveLength(1);
    const ids = (
      db.prepare("SELECT id FROM comments ORDER BY id").all() as {
        id: string;
      }[]
    ).map((r) => r.id);
    expect(ids).toEqual(["author-only", "reply", "shared", "subject-only"]);
  });
});

describe("the migration when the instance has a single event", () => {
  it("puts every comment in that event, members or not", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sb-profile-comments-"));
    const one = new Database(path.join(dir, "data.db"));
    try {
      runMigrations(one, migrationsBefore(PROFILE_COMMENT_EVENTS_IDX, dir));
      one
        .prepare(
          "INSERT INTO events (id, name, slug, link_token, kiosk_token) VALUES ('only', 'only', 'only', 'l', 'k')"
        )
        .run();
      for (const id of ["ann", "bob"])
        one.prepare("INSERT INTO guests (id, name) VALUES (?, ?)").run(id, id);
      one
        .prepare(
          "INSERT INTO comments (id, author_id, body, created_time) VALUES ('c', 'bob', 'hi', '2030-01-01T00:00:00.000Z')"
        )
        .run();
      one
        .prepare(
          "INSERT INTO profile_comments (comment_id, profile_id) VALUES ('c', 'ann')"
        )
        .run();
      runMigrations(one, MIGRATIONS);
      expect(
        one.prepare("SELECT event_id FROM profile_comments").all()
      ).toEqual([{ event_id: "only" }]);
    } finally {
      one.close();
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});
