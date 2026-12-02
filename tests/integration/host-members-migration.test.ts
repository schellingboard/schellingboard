// @module-tag 023-US4
import Database from "better-sqlite3";
import fs from "fs";
import os from "os";
import path from "path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { runMigrations } from "@/db/migrate";

import { MIGRATIONS, migrationsBefore } from "../helpers/migrations";

const HOST_MEMBERS_IDX = 73;

let tempDir: string;
let db: Database.Database;

const members = () =>
  (
    db.prepare("SELECT guest_id FROM event_guests ORDER BY guest_id").all() as {
      guest_id: string;
    }[]
  ).map((r) => r.guest_id);

describe("the migration making hosts members", () => {
  beforeAll(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "sb-host-members-"));
    db = new Database(path.join(tempDir, "data.db"));
    runMigrations(db, migrationsBefore(HOST_MEMBERS_IDX, tempDir));

    db.prepare(
      "INSERT INTO events (id, name, slug) VALUES ('conf', 'conf', 'conf')"
    ).run();
    for (const id of ["session-host", "proposal-host", "member-host", "idle"])
      db.prepare("INSERT INTO guests (id, name) VALUES (?, ?)").run(id, id);
    db.prepare(
      "INSERT INTO event_guests (event_id, guest_id) VALUES ('conf', 'member-host')"
    ).run();
    db.prepare(
      "INSERT INTO sessions (id, title, event_id) VALUES ('talk', 'talk', 'conf')"
    ).run();
    db.prepare(
      "INSERT INTO session_proposals (id, event_id, title, created_time) VALUES ('idea', 'conf', 'idea', '2030-01-01T00:00:00.000Z')"
    ).run();
    for (const guest of ["session-host", "member-host"])
      db.prepare(
        "INSERT INTO session_hosts (session_id, guest_id) VALUES ('talk', ?)"
      ).run(guest);
    for (const guest of ["proposal-host", "member-host"])
      db.prepare(
        "INSERT INTO proposal_hosts (proposal_id, guest_id) VALUES ('idea', ?)"
      ).run(guest);

    runMigrations(db, MIGRATIONS);
  });

  afterAll(() => {
    db.close();
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  it("adds session and proposal hosts to their event and nobody else", () => {
    expect(members()).toEqual(["member-host", "proposal-host", "session-host"]);
  });

  it("changes nothing when run again", () => {
    db.exec(
      fs
        .readFileSync("drizzle/0073_host_members.sql", "utf8")
        .replaceAll("--> statement-breakpoint", "")
    );
    expect(members()).toEqual(["member-host", "proposal-host", "session-host"]);
  });
});
