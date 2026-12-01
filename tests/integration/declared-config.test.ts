import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { getRepositories } from "@/db/container";
import { peopleUseCases } from "@/server/composition";
import { applyDeclaredConfig } from "@/server/declared/apply";
import { parseDeclaredConfig } from "@/server/declared/config";
import { passwordsOf, readDeclared } from "@/server/declared/files";
import type { Actor } from "@/server/kernel/actor";
import { type UnitOfWork, unitOfWork } from "@/server/kernel/unit-of-work";
import { verifyUserPassword } from "@/utils/user-credentials";

import { uowFailingAt } from "../helpers/changes";
import { isoDay } from "../helpers/dates";
import { resetTestDb, setupTestDb } from "../helpers/db";
import { createEvent, createGuest, createSession } from "../helpers/factories";

const tags = "019-US11";
const NOW = new Date();
const DAY = isoDay(30);
const at = (time: string) => `${DAY}T${time}:00+00:00`;

const friday = {
  start: at("08:00"),
  end: at("18:00"),
  startBookings: at("09:00"),
  endBookings: at("17:00"),
};
const retreat = {
  name: "Summer Retreat",
  website: "example.org",
  timezone: "Europe/Berlin",
  slotIncrementMinutes: 30,
  identityMode: "verified",
  readAccess: "link",
  phases: { proposalPhaseStart: at("06:00"), proposalPhaseEnd: at("07:00") },
  meetings: { enabled: true, maxOpenRequests: 3 },
  locations: ["hall", "attic"],
  days: { friday },
};
const grace = {
  name: "Grace",
  email: "grace@example.org",
  username: "grace",
  initialPasswordFile: "password-grace",
  siteAdmin: true,
  events: ["retreat"],
};
const config = {
  site: { title: "Summer" },
  locations: {
    attic: { name: "Attic", capacity: 8, areaDescription: "Upstairs" },
    hall: { name: "Hall", capacity: 80, bookable: true, order: -1 },
  },
  events: { retreat },
  people: { grace, ada: { name: "Ada", events: ["retreat"] } },
};

interface Options {
  uow?: UnitOfWork;
  canMail?: boolean | "unknown";
  password?: string;
}

const apply = (
  source: object = config,
  { uow = unitOfWork, canMail = false, password = "long enough" }: Options = {}
) =>
  applyDeclaredConfig(parseDeclaredConfig([source]), uow, {
    now: NOW,
    passwords: new Map(password ? [["grace", password]] : []),
    canMail,
  });

const withEvent = (patch: object) => ({
  ...config,
  events: { retreat: { ...retreat, ...patch } },
});
const withGrace = (patch: object) => ({
  ...config,
  people: { ...config.people, grace: { ...grace, ...patch } },
});

const repos = () => getRepositories();
async function theEvent(slug = "retreat") {
  const event = await repos().events.findBySlug(slug);
  if (!event) throw new Error(`No event ${slug}`);
  return event;
}
async function theGuest(name: string) {
  const guest = (await repos().guests.listFull()).find((g) => g.name === name);
  if (!guest) throw new Error(`No guest ${name}`);
  return guest;
}
async function hasPassword(guestId: string, password: string) {
  const stored = await repos().guests.getAuthCredentials(guestId);
  return verifyUserPassword(password, stored?.passwordHash ?? null);
}
async function state() {
  const event = await theEvent();
  return {
    event,
    site: await repos().settings.get(),
    days: await repos().days.listByEvent(event.id),
    locations: await repos().locations.listByEvent(event.id),
    people: await repos().guests.listFull(),
    admins: await repos().guests.listSiteAdminIds(),
    changes: await repos().changes.getNewestSeq(),
  };
}

beforeAll(() => setupTestDb());
beforeEach(() => resetTestDb());

describe("applying a declared configuration", () => {
  it("makes everything it declares", { tags }, async () => {
    await apply();
    const { event, site, days, locations, people, admins } = await state();

    expect(event).toMatchObject({
      name: "Summer Retreat",
      website: "https://example.org",
      timezone: "Europe/Berlin",
      readAccess: "link",
      maxSessionDuration: 120,
      proposalPhaseEnd: new Date(at("07:00")),
      votingPhaseStart: undefined,
      meetingsEnabled: true,
      maxOpenMeetingRequests: 3,
    });
    expect(site).toMatchObject({ title: "Summer" });
    expect(days).toMatchObject([{ startBookings: new Date(at("09:00")) }]);
    expect(locations.map((l) => l.name)).toEqual(["Hall", "Attic"]);
    expect(people.map((p) => p.name).sort()).toEqual(["Ada", "Grace"]);

    const { id } = await theGuest("Grace");
    expect(admins).toEqual([id]);
    expect(await hasPassword(id, "long enough")).toBe(true);
    const members = await repos().guests.listByEvent(event.id);
    expect(members.map((g) => g.name).sort()).toEqual(["Ada", "Grace"]);
  });

  it("changes and records nothing the second time", { tags }, async () => {
    await apply();
    const before = await state();
    await apply();
    expect(await state()).toEqual(before);
  });

  it("changes declared fields and keeps the others", { tags }, async () => {
    await apply();
    const { event, days, locations } = await state();
    await repos().events.update(event.id, {
      timezone: "Europe/Paris",
      description: "Written in the admin",
      proposalPhaseEnd: new Date(at("06:30")),
    });
    await apply({
      ...withEvent({
        name: "Autumn Retreat",
        days: { friday: { ...friday, end: at("19:00") } },
      }),
      locations: { ...config.locations, attic: { name: "Loft" } },
    });

    const after = await state();
    expect(after.event).toMatchObject({
      id: event.id,
      name: "Autumn Retreat",
      timezone: "Europe/Berlin",
      description: "Written in the admin",
      proposalPhaseEnd: new Date(at("07:00")),
    });
    expect(after.days).toMatchObject([
      { id: days[0].id, end: new Date(at("19:00")) },
    ]);
    expect(after.locations).toMatchObject([
      { name: "Hall" },
      { id: locations[1].id, name: "Loft", capacity: 8 },
    ]);
  });

  it("settles when a field is declared empty", { tags }, async () => {
    const source = {
      ...withEvent({ icon: "", website: "", proposalHelp: "" }),
      locations: {
        hall: { name: "Hall", areaDescription: "" },
        attic: { name: "Attic" },
      },
    };
    await apply(source);
    const before = await state();
    await apply(source);
    expect(await state()).toEqual(before);
  });

  it("leaves what is no longer declared alone", { tags }, async () => {
    await apply();
    const before = await state();
    await apply({});
    expect(await state()).toEqual(before);
    await apply();
    expect(await state()).toEqual(before);
  });

  it("leaves events and people nobody declared alone", { tags }, async () => {
    const event = await createEvent({ name: "Other" });
    await createGuest({ name: "Bo" });
    const bo = await theGuest("Bo");
    await apply();
    expect(await theEvent(event.slug)).toEqual(event);
    expect(await theGuest("Bo")).toEqual(bo);
  });

  it("takes over an event by slug, a person by email", { tags }, async () => {
    const event = await createEvent({ name: "retreat" });
    const guest = await createGuest({ name: "H", email: "GRACE@example.org" });
    await apply(withGrace({ siteAdmin: undefined }));

    expect(await theEvent()).toMatchObject({
      id: event.id,
      name: "Summer Retreat",
    });
    expect((await theGuest("H")).id).toBe(guest.id);
    expect((await theGuest("H")).info.email).toBe("grace@example.org");
    expect(await hasPassword(guest.id, "long enough")).toBe(false);
  });

  it("never makes a person it takes over an admin", { tags }, async () => {
    const { id } = await createGuest({ email: "grace@example.org" });
    await expect(apply()).rejects.toThrow("people.grace.siteAdmin");
    expect(await repos().guests.getSiteAdmin(id)).toBe(false);
  });

  it("does not take over a person by username", { tags }, async () => {
    const { id } = await createGuest({ email: "someone@example.org" });
    await repos().guests.setUsername(id, "grace");
    await expect(apply()).rejects.toThrow(
      "people.grace: That username is taken"
    );
    expect(await repos().guests.getSiteAdmin(id)).toBe(false);
  });

  it("keeps the name, password and events people have", { tags }, async () => {
    await apply();
    const ada = await theGuest("Ada");
    await repos().guests.update(ada.id, { ...ada, name: "Ada L." });
    await apply(
      { ...config, people: { grace, ada: { name: "Ada", events: [] } } },
      { password: "another password" }
    );

    expect((await theGuest("Ada L.")).id).toBe(ada.id);
    const members = await repos().guests.listByEvent((await theEvent()).id);
    expect(members).toHaveLength(2);
    const { id } = await theGuest("Grace");
    expect(await hasPassword(id, "long enough")).toBe(true);
  });

  it("follows a person whose email changes", { tags }, async () => {
    await apply();
    const { id } = await theGuest("Grace");
    await apply(withGrace({ email: "new@example.org" }));
    expect(await theGuest("Grace")).toMatchObject({
      id,
      info: { email: "new@example.org" },
    });
  });

  it("replaces the last site admin, never removes it", { tags }, async () => {
    await apply();
    const source = withGrace({ siteAdmin: false });
    await expect(apply(source)).rejects.toThrow("people.grace.siteAdmin");

    const zoe = { name: "Zoe", email: "zoe@example.org", siteAdmin: true };
    await apply(
      { ...source, people: { ...source.people, zoe } },
      { canMail: true }
    );
    expect(await repos().guests.listSiteAdminIds()).toEqual([
      (await theGuest("Zoe")).id,
    ]);
  });

  it("refuses an admin who could not sign in", { tags }, async () => {
    await expect(
      apply(withGrace({ initialPasswordFile: undefined }), { password: "" })
    ).rejects.toThrow("could not sign in");
    await apply(
      withGrace({ email: undefined, initialPasswordFile: undefined }),
      {
        password: "",
        canMail: "unknown",
      }
    );
  });

  it("applies all of it or nothing", { tags }, async () => {
    const before = await repos().changes.getNewestSeq();
    const late = uowFailingAt("guests", "setSiteAdmin");
    await expect(apply(config, { uow: late })).rejects.toThrow();
    const backwards = { friday: { ...friday, end: at("07:00") } };
    await expect(apply(withEvent({ days: backwards }))).rejects.toThrow(
      "events.retreat.days.friday: Day end must be after start"
    );

    expect(await repos().events.list()).toEqual([]);
    expect(await repos().guests.listFull()).toEqual([]);
    expect(await repos().locations.list()).toEqual([]);
    expect(await repos().declaredItems.list()).toEqual([]);
    expect(await repos().changes.getNewestSeq()).toBe(before);
  });

  it("refuses to shrink a day around its sessions", { tags }, async () => {
    await apply();
    const { event, locations } = await state();
    await createSession(event.id, {
      title: "Evening talk",
      locationIds: [locations[0].id],
      startTime: new Date(at("16:00")),
      endTime: new Date(at("17:00")),
    });
    const short = { friday: { start: at("08:00"), end: at("12:00") } };
    await expect(
      apply(withEvent({ name: "Short", days: short }))
    ).rejects.toThrow("Evening talk");
    expect((await theEvent()).name).toBe("Summer Retreat");
  });

  it.each(["Not A Slug", "admin"])(
    "refuses to serve an event at %s",
    { tags },
    async (slug) => {
      const source = { events: { [slug]: { name: "X" } } };
      await expect(apply(source)).rejects.toThrow(`events.${slug}`);
    }
  );
});

describe("the initial password", () => {
  it("never replaces one a person has", { tags }, async () => {
    const { id } = await createGuest();
    const set = (actor: Actor) =>
      peopleUseCases().setInitialPassword(
        actor,
        { id, password: "long enough" },
        NOW
      );
    expect(await set({ admin: false, guest: null })).toMatchObject({
      error: { code: "admin.required" },
    });
    expect(await set({ admin: true, guest: null })).toMatchObject({ ok: true });
    expect(await set({ admin: true, guest: null })).toMatchObject({
      error: { code: "password.exists" },
    });
  });
});

describe("the files of a declared configuration", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sb-declared-"));
  afterAll(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = (name: string, content: string) => {
    fs.writeFileSync(path.join(dir, name), content);
    return path.join(dir, name);
  };

  it("refuses one that is missing, blank or malformed", { tags }, () => {
    expect(() => readDeclared(path.join(dir, "none.json"))).toThrow(
      "Cannot read"
    );
    expect(() => readDeclared(file("blank.json", "\n"))).toThrow(
      "missing or empty"
    );
    const malformed = file("bad.json", "grace@example.org");
    expect(() => readDeclared(malformed)).toThrow("not valid JSON");
    expect(() => readDeclared(malformed)).not.toThrow("grace@example.org");
  });

  it("needs a new person's password only", { tags }, async () => {
    file("password-grace", "\n");
    const blank = passwordsOf(parseDeclaredConfig([config]), dir);
    const applyBlank = () =>
      applyDeclaredConfig(parseDeclaredConfig([config]), unitOfWork, {
        now: NOW,
        passwords: blank,
        canMail: false,
      });
    await expect(applyBlank()).rejects.toThrow(
      "people.grace.initialPasswordFile: the file is missing or empty"
    );
    await apply();
    const before = await state();
    await applyBlank();
    expect(await state()).toEqual(before);
  });
});

describe("a declared configuration", () => {
  it("merges later files into earlier ones", { tags }, () => {
    const merged = parseDeclaredConfig([
      { people: { grace: { name: "Grace" }, ada: { name: "Ada" } } },
      { people: { grace: { email: "grace@example.org" } } },
    ]);
    expect(merged.people).toMatchObject({
      grace: { name: "Grace", email: "grace@example.org" },
      ada: { name: "Ada" },
    });
  });

  it.each([
    [{ event: {} }, "Unrecognized key"],
    [{ events: { a: { name: "A", locations: ["x"] } } }, 'No location "x"'],
    [{ people: { a: { name: "A", events: ["x"] } } }, 'No event "x"'],
    [{ people: { a: { name: "A", password: "secret" } } }, "people.a"],
    [{ people: { "a/b": { name: "A" } } }, "people.a/b"],
    [
      {
        people: {
          a: { name: "A", email: "a@example.org" },
          b: { name: "B", email: "A@example.org" },
        },
      },
      "people.b.email: Someone else has this email",
    ],
    [
      { events: { a: { name: "A", days: { d: { start: "Friday" } } } } },
      "events.a.days.d.start",
    ],
  ])("refuses %j", { tags }, (source, message) => {
    expect(() => parseDeclaredConfig([source])).toThrow(message);
  });
});
