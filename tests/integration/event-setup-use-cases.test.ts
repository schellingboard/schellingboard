import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import { getRepositories } from "@/db/container";
import type { Actor } from "@/server/kernel/actor";
import type { Result } from "@/server/kernel/result";
import { type UnitOfWork, unitOfWork } from "@/server/kernel/unit-of-work";
import { createEventUseCases } from "@/server/modules/events/module";
import { createSessionUseCases } from "@/server/modules/sessions/module";
import { createVenueUseCases } from "@/server/modules/venue/module";

import { uowFailingAt } from "../helpers/changes";
import { isoDay } from "../helpers/dates";
import { resetTestDb, setupTestDb } from "../helpers/db";
import { eventFiles } from "../helpers/event-files";
import {
  createDay,
  createEvent,
  createGuest,
  createLocation,
  createSession,
} from "../helpers/factories";

const ADMIN: Actor = { admin: true, guest: null };
const NOW = new Date();
const NOBODY: Actor = { admin: false, guest: null };
const DAY = isoDay(30);
const at = (time: string) => new Date(`${DAY}T${time}:00.000Z`);

const images = {
  validate: vi.fn((buffer: Buffer) =>
    Promise.resolve<{ buffer: Buffer; ext: string } | { error: string }>({
      buffer,
      ext: "png",
    })
  ),
  saveNew: vi.fn((id: string) =>
    Promise.resolve(`/media/locations/${id}-${++storedImages}.png`)
  ),
  deleteByUrl: vi.fn<(url: string) => Promise<void>>(() => Promise.resolve()),
};
let storedImages = 0;
const events = (uow: UnitOfWork = unitOfWork) =>
  createEventUseCases({ ...eventFiles(), repos: getRepositories(), uow });
const venue = (uow: UnitOfWork = unitOfWork) =>
  createVenueUseCases({ repos: getRepositories(), images, uow });
const sessions = () =>
  createSessionUseCases({
    repos: getRepositories(),
    uow: unitOfWork,
  });

function value<T>(result: Result<T>): T {
  if (!result.ok) throw new Error(result.error.code);
  return result.value;
}
const code = (result: Result<unknown>) =>
  result.ok ? "ok" : result.error.code;

const settings = {
  name: "Unconference",
  description: "",
  website: "example.org",
  timezone: "Europe/Berlin",
  maxSessionDuration: 120,
  breakMinutes: 10,
  slotIncrementMinutes: 30,
};
const dayWindow = {
  start: at("08:00"),
  end: at("18:00"),
  startBookings: at("09:00"),
  endBookings: at("17:00"),
};
const noPhases = {
  proposalPhaseStart: undefined,
  proposalPhaseEnd: undefined,
  votingPhaseStart: undefined,
  votingPhaseEnd: undefined,
  schedulingPhaseStart: undefined,
  schedulingPhaseEnd: undefined,
};

beforeAll(() => setupTestDb());
beforeEach(() => {
  resetTestDb();
  vi.clearAllMocks();
});

describe("event use cases", () => {
  it(
    "refuses everyone but an organizer",
    { tags: ["015-US2", "015-US3", "015-US4"] },
    async () => {
      const event = await createEvent();
      const day = await createDay(event.id);
      const refusals = [
        await events().createEvent(NOBODY, settings),
        await events().updateEvent(
          NOBODY,
          {
            ...settings,
            id: event.id,
            expectedVersion: event.version,
          },
          NOW
        ),
        await events().updateEventPhases(
          NOBODY,
          {
            ...noPhases,
            id: event.id,
            expectedVersion: event.version,
          },
          NOW
        ),
        await events().deleteEvent(NOBODY, { id: event.id }, NOW),
        await events().createDay(
          NOBODY,
          { ...dayWindow, eventId: event.id },
          NOW
        ),
        await events().updateDay(
          NOBODY,
          {
            ...dayWindow,
            id: day.id,
            expectedVersion: day.version,
          },
          NOW
        ),
        await events().deleteDay(NOBODY, { id: day.id }, NOW),
      ];
      expect(refusals.map(code)).toEqual(
        Array(refusals.length).fill("admin.required")
      );
      expect(await getRepositories().events.findById(event.id)).toBeDefined();
    }
  );

  it(
    "lets anyone read the events and their days",
    { tags: ["019-US9"] },
    async () => {
      const event = await createEvent();
      const day = await createDay(event.id);

      expect(value(await events().listEvents())).toMatchObject([
        { id: event.id },
      ]);
      expect(
        value(await events().getEvent(NOBODY, { id: event.id })).days
      ).toMatchObject([{ id: day.id }]);
      expect(code(await events().getEvent(NOBODY, { id: "nope" }))).toBe(
        "event.notFound"
      );
    }
  );

  it(
    "creates an event and reads it back with its days",
    { tags: ["015-US2", "019-US3"] },
    async () => {
      const event = value(await events().createEvent(ADMIN, settings));
      expect(event).toMatchObject({
        slug: "Unconference",
        website: "https://example.org",
        timezone: "Europe/Berlin",
        rsvpCapacityHardLimit: false,
      });
      const day = value(
        await events().createDay(
          ADMIN,
          { ...dayWindow, eventId: event.id },
          NOW
        )
      );

      expect(value(await events().listEvents())).toMatchObject([
        { id: event.id },
      ]);
      expect(value(await events().getEvent(ADMIN, { id: event.id }))).toEqual({
        event: expect.objectContaining({
          id: event.id,
          firstDayStart: day.start,
        }) as unknown,
        days: [day],
        moments: [],
      });
      expect(code(await events().getEvent(ADMIN, { id: "nope" }))).toBe(
        "event.notFound"
      );
    }
  );

  it(
    "refuses a taken, reserved or empty URL, an unknown icon or time zone",
    { tags: ["015-US2"] },
    async () => {
      value(await events().createEvent(ADMIN, settings));
      const taken = await events().createEvent(ADMIN, settings);
      expect(taken).toEqual({
        ok: false,
        error: {
          kind: "conflict",
          code: "event.slugTaken",
          detail: `An event with the URL "Unconference" already exists ("Unconference")`,
          errors: [
            {
              path: "name",
              message: `An event with the URL "Unconference" already exists ("Unconference")`,
            },
          ],
        },
      });
      const paths = async (input: Partial<typeof settings>) => {
        const result = await events().createEvent(ADMIN, {
          ...settings,
          ...input,
        });
        return result.ok ? [] : result.error.errors?.map((e) => e.path);
      };
      expect(await paths({ name: "admin" })).toEqual(["name"]);
      expect(await paths({ name: "!!" })).toEqual(["name"]);
      expect(await paths({ name: " " })).toEqual(["name"]);
      expect(await paths({ timezone: "Mars/Base" })).toEqual(["timezone"]);
      expect(await paths({ maxSessionDuration: 0 })).toEqual([
        "maxSessionDuration",
      ]);
      expect(await paths({ breakMinutes: -1 })).toEqual(["breakMinutes"]);
      expect(await paths({ slotIncrementMinutes: 7 })).toEqual([
        "slotIncrementMinutes",
      ]);
      expect(
        code(await events().createEvent(ADMIN, { ...settings, name: "admin" }))
      ).toBe("event.slugReserved");
      expect(
        code(await events().createEvent(ADMIN, { ...settings, name: "!!" }))
      ).toBe("event.slugEmpty");
      expect(
        code(await events().createEvent(ADMIN, { ...settings, name: " " }))
      ).toBe("event.nameRequired");
      expect(
        code(
          await events().createEvent(ADMIN, { ...settings, icon: "Unknown" })
        )
      ).toBe("event.iconUnknown");
      expect(
        code(
          await events().createEvent(ADMIN, {
            ...settings,
            timezone: "Mars/Base",
          })
        )
      ).toBe("event.timezoneUnknown");
    }
  );

  it(
    "keeps the help text for proposers unless an edit sends one, and clears it with an empty one",
    { tags: ["015-US8"] },
    async () => {
      const created = value(
        await events().createEvent(ADMIN, {
          ...settings,
          proposalHelp: "  Bring a topic  ",
        })
      );
      expect(created.proposalHelp).toBe("Bring a topic");

      const unchanged = value(
        await events().updateEvent(
          ADMIN,
          { ...settings, id: created.id, expectedVersion: created.version },
          NOW
        )
      );
      expect(unchanged.proposalHelp).toBe("Bring a topic");

      const cleared = value(
        await events().updateEvent(
          ADMIN,
          {
            ...settings,
            id: created.id,
            expectedVersion: unchanged.version,
            proposalHelp: "",
          },
          NOW
        )
      );
      expect(cleared.proposalHelp).toBe("");
    }
  );

  it(
    "changes the slot increment only when every day stays on the grid",
    { tags: ["015-US2"] },
    async () => {
      const event = await createEvent({ slotIncrementMinutes: 15 });
      await createDay(event.id, dayWindow);
      const guest = await createGuest({ eventId: event.id });
      const repos = getRepositories();
      await repos.meetingAvailability.replaceForGuest(guest.id, event.id, [
        at("10:00"),
      ]);

      const misaligned = await events().updateEvent(
        ADMIN,
        {
          ...settings,
          id: event.id,
          expectedVersion: event.version,
          slotIncrementMinutes: 45,
        },
        NOW
      );
      expect(misaligned).toMatchObject({
        ok: false,
        error: { kind: "conflict", code: "event.slotIncrementMisaligned" },
      });

      const coarser = value(
        await events().updateEvent(
          ADMIN,
          {
            ...settings,
            id: event.id,
            expectedVersion: event.version,
            slotIncrementMinutes: 60,
          },
          NOW
        )
      );
      expect(coarser.slotIncrementMinutes).toBe(60);
      expect(
        await repos.meetingAvailability.listByGuestAndEvent(guest.id, event.id)
      ).toEqual([]);
      expect(
        code(
          await events().updateEvent(
            ADMIN,
            {
              ...settings,
              id: "nope",
              expectedVersion: 1,
            },
            NOW
          )
        )
      ).toBe("event.notFound");
    }
  );

  it(
    "keeps the slot increment when clearing the 1-on-1 availability fails",
    { tags: ["015-US2", "019-US7"] },
    async () => {
      const event = await createEvent({ slotIncrementMinutes: 15 });
      const guest = await createGuest({ eventId: event.id });
      const repos = getRepositories();
      await repos.meetingAvailability.replaceForGuest(guest.id, event.id, [
        at("10:00"),
      ]);

      await expect(
        events(
          uowFailingAt("meetingAvailability", "deleteByEvent")
        ).updateEvent(
          ADMIN,
          {
            ...settings,
            id: event.id,
            expectedVersion: event.version,
            slotIncrementMinutes: 60,
          },
          NOW
        )
      ).rejects.toThrow("meetingAvailability.deleteByEvent failed");

      expect(
        (await repos.events.findById(event.id))?.slotIncrementMinutes
      ).toBe(15);
      expect(
        await repos.meetingAvailability.listByGuestAndEvent(guest.id, event.id)
      ).toHaveLength(1);
    }
  );

  it(
    "refuses a day off the new grid added while the increment changes",
    { tags: ["015-US2", "015-US4", "019-US7"] },
    async () => {
      const event = await createEvent({ slotIncrementMinutes: 15 });

      const [day, changed] = await Promise.all([
        events().createDay(
          ADMIN,
          {
            ...dayWindow,
            eventId: event.id,
            end: at("18:15"),
          },
          NOW
        ),
        events().updateEvent(
          ADMIN,
          {
            ...settings,
            id: event.id,
            expectedVersion: event.version,
            slotIncrementMinutes: 60,
          },
          NOW
        ),
      ]);

      expect([code(day), code(changed)].filter((c) => c === "ok")).toHaveLength(
        1
      );
    }
  );

  it(
    "puts breaks before sessions unless the organizer moves them after",
    { tags: ["015-US10"] },
    async () => {
      const created = value(await events().createEvent(ADMIN, settings));
      expect(created.breakPlacement).toBe("before");

      const after = value(
        await events().updateEvent(
          ADMIN,
          {
            ...settings,
            id: created.id,
            expectedVersion: created.version,
            breakPlacement: "after",
          },
          NOW
        )
      );
      expect(after.breakPlacement).toBe("after");

      const kept = value(
        await events().updateEvent(
          ADMIN,
          { ...settings, id: after.id, expectedVersion: after.version },
          NOW
        )
      );
      expect(kept.breakPlacement).toBe("after");

      const refused = await events().updateEvent(
        ADMIN,
        {
          ...settings,
          id: kept.id,
          expectedVersion: kept.version,
          breakPlacement: "during" as "after",
        },
        NOW
      );
      expect(
        refused.ok ? [] : refused.error.errors?.map((e) => e.path)
      ).toEqual(["breakPlacement"]);
    }
  );

  it(
    "sets, checks and clears the phase dates",
    { tags: ["015-US3"] },
    async () => {
      const event = await createEvent();
      const set = value(
        await events().updateEventPhases(
          ADMIN,
          {
            ...noPhases,
            id: event.id,
            expectedVersion: event.version,
            proposalPhaseStart: at("08:00"),
            votingPhaseStart: at("12:00"),
          },
          NOW
        )
      );
      expect(set).toMatchObject({
        proposalPhaseStart: at("08:00"),
        votingPhaseStart: at("12:00"),
      });
      expect(set.schedulingPhaseStart).toBeUndefined();

      const outOfOrder = await events().updateEventPhases(
        ADMIN,
        {
          ...noPhases,
          id: event.id,
          expectedVersion: event.version,
          proposalPhaseStart: at("12:00"),
          votingPhaseStart: at("08:00"),
        },
        NOW
      );
      expect(outOfOrder).toEqual({
        ok: false,
        error: {
          kind: "invalid",
          code: "event.phasesOutOfOrder",
          detail: "Voting phase must not start before proposal phase starts",
        },
      });
      expect(
        code(
          await events().updateEventPhases(
            ADMIN,
            {
              ...noPhases,
              id: event.id,
              expectedVersion: event.version,
              votingPhaseEnd: new Date("nonsense"),
            },
            NOW
          )
        )
      ).toBe("event.phaseDateInvalid");
      expect(
        code(
          await events().updateEventPhases(
            ADMIN,
            {
              ...noPhases,
              id: "nope",
              expectedVersion: 1,
            },
            NOW
          )
        )
      ).toBe("event.notFound");
    }
  );

  it("deletes an event", { tags: ["015-US2"] }, async () => {
    const event = await createEvent();
    value(await events().deleteEvent(ADMIN, { id: event.id }, NOW));
    expect(code(await events().getEvent(ADMIN, { id: event.id }))).toBe(
      "event.notFound"
    );
    expect(code(await events().deleteEvent(ADMIN, { id: event.id }, NOW))).toBe(
      "event.notFound"
    );
  });
});

describe("day use cases", () => {
  it(
    "adds days that neither overlap nor leave the slot grid",
    { tags: ["015-US4"] },
    async () => {
      const event = await createEvent();
      value(
        await events().createDay(
          ADMIN,
          { ...dayWindow, eventId: event.id },
          NOW
        )
      );
      expect(
        code(
          await events().createDay(
            ADMIN,
            { ...dayWindow, eventId: event.id },
            NOW
          )
        )
      ).toBe("day.overlap");
      expect(
        code(
          await events().createDay(
            ADMIN,
            {
              ...dayWindow,
              eventId: event.id,
              end: at("17:50"),
            },
            NOW
          )
        )
      ).toBe("day.misaligned");
      expect(
        code(
          await events().createDay(
            ADMIN,
            {
              ...dayWindow,
              eventId: event.id,
              start: undefined,
            },
            NOW
          )
        )
      ).toBe("day.dateInvalid");
      expect(
        code(
          await events().createDay(
            ADMIN,
            {
              ...dayWindow,
              eventId: event.id,
              startBookings: at("07:00"),
            },
            NOW
          )
        )
      ).toBe("day.windowInvalid");
      expect(
        code(
          await events().createDay(
            ADMIN,
            { ...dayWindow, eventId: "nope" },
            NOW
          )
        )
      ).toBe("event.notFound");
    }
  );

  it(
    "resizes a day only while its sessions stay inside it",
    { tags: ["015-US4"] },
    async () => {
      const event = await createEvent();
      const day = await createDay(event.id, dayWindow);
      await createSession(event.id, {
        title: "Late talk",
        startTime: at("16:00"),
        endTime: at("17:00"),
      });

      const shrunk = await events().updateDay(
        ADMIN,
        {
          ...dayWindow,
          id: day.id,
          expectedVersion: day.version,
          end: at("16:00"),
          endBookings: at("16:00"),
        },
        NOW
      );
      expect(shrunk).toEqual({
        ok: false,
        error: {
          kind: "conflict",
          code: "day.sessionsOutside",
          detail:
            'Cannot resize this day: "Late talk" would fall outside the new window. Reschedule or delete it first.',
        },
      });

      const grown = value(
        await events().updateDay(
          ADMIN,
          {
            ...dayWindow,
            id: day.id,
            expectedVersion: day.version,
            end: at("19:00"),
          },
          NOW
        )
      );
      expect(grown).toMatchObject({ id: day.id, end: at("19:00") });
      expect(
        code(
          await events().updateDay(
            ADMIN,
            {
              ...dayWindow,
              id: "nope",
              expectedVersion: 1,
            },
            NOW
          )
        )
      ).toBe("day.notFound");
    }
  );

  it(
    "refuses one of two overlapping days added at once",
    { tags: ["015-US4", "019-US7"] },
    async () => {
      const event = await createEvent();

      const added = await Promise.all([
        events().createDay(ADMIN, { ...dayWindow, eventId: event.id }, NOW),
        events().createDay(ADMIN, { ...dayWindow, eventId: event.id }, NOW),
      ]);

      expect(added.map(code).sort()).toEqual(["day.overlap", "ok"]);
    }
  );

  it(
    "refuses to shrink a day past a session booked at the same moment",
    { tags: ["015-US4", "019-US7"] },
    async () => {
      const event = await createEvent({ phase: "scheduling" });
      const host = await createGuest({ eventId: event.id });
      const room = await createLocation({ eventId: event.id });
      const day = await createDay(event.id, dayWindow);

      const [shrunk, booked] = await Promise.all([
        events().updateDay(
          ADMIN,
          {
            ...dayWindow,
            id: day.id,
            expectedVersion: day.version,
            end: at("16:00"),
            endBookings: at("16:00"),
          },
          NOW
        ),
        sessions().createSession(
          { admin: false, guest: { id: host.id, level: "claimed" } },
          {
            dayId: day.id,
            locationId: room.id,
            title: "Late talk",
            description: "",
            closed: false,
            hostIds: [host.id],
            startTime: at("16:00"),
            durationMinutes: 60,
          },
          new Date()
        ),
      ]);

      expect(
        [code(shrunk), code(booked)].filter((c) => c === "ok")
      ).toHaveLength(1);
    }
  );

  it("deletes a day", { tags: ["015-US4"] }, async () => {
    const event = await createEvent();
    const day = await createDay(event.id);
    expect(value(await events().deleteDay(ADMIN, { id: day.id }, NOW))).toEqual(
      day
    );
    expect(code(await events().deleteDay(ADMIN, { id: day.id }, NOW))).toBe(
      "day.notFound"
    );
  });
});

describe("venue use cases", () => {
  const room = { name: "Main Hall", capacity: 50, color: "teal" };

  it(
    "refuses everyone but an organizer",
    { tags: ["017-US1", "017-US3"] },
    async () => {
      const event = await createEvent();
      const location = await createLocation();
      const refusals = [
        await venue().listLocations(NOBODY, {}),
        await venue().createLocation(NOBODY, room, NOW),
        await venue().updateLocation(NOBODY, { ...room, id: location.id }, NOW),
        await venue().deleteLocation(NOBODY, { id: location.id }, NOW),
        await venue().moveLocation(
          NOBODY,
          {
            id: location.id,
            expectedVersion: location.version,
            direction: "up",
          },
          NOW
        ),
        await venue().assignLocationsToEvent(
          NOBODY,
          {
            eventId: event.id,
            locationIds: [location.id],
          },
          NOW
        ),
        await venue().removeLocationsFromEvent(
          NOBODY,
          {
            eventId: event.id,
            locationIds: [location.id],
          },
          NOW
        ),
      ];
      expect(refusals.map(code)).toEqual(
        Array(refusals.length).fill("admin.required")
      );
    }
  );

  it(
    "creates locations, hidden ones included in the organizer's list",
    { tags: ["017-US1", "017-US3", "019-US3"] },
    async () => {
      const event = await createEvent();
      const hall = value(
        await venue().createLocation(
          ADMIN,
          {
            ...room,
            eventIds: [event.id, event.id],
          },
          NOW
        )
      );
      const store = value(
        await venue().createLocation(
          ADMIN,
          {
            ...room,
            name: "Store",
            bookable: false,
          },
          NOW
        )
      );
      expect(hall).toMatchObject({
        name: "Main Hall",
        sortIndex: 0,
        eventIds: [event.id],
      });
      expect(store.sortIndex).toBe(1);

      expect(value(await venue().listLocations(ADMIN, {}))).toMatchObject([
        { id: hall.id, eventIds: [event.id] },
        { id: store.id, bookable: false, eventIds: [] },
      ]);
      expect(
        value(await venue().listLocations(ADMIN, { eventId: event.id }))
      ).toMatchObject([{ id: hall.id }]);
    }
  );

  it(
    "counts the sessions that use each location in the list",
    { tags: ["017-US1"] },
    async () => {
      const event = await createEvent();
      const hall = await createLocation();
      const store = await createLocation();
      await createSession(event.id, { locationIds: [hall.id] });
      await createSession(event.id, { locationIds: [hall.id] });

      const listed = value(await venue().listLocations(ADMIN, {}));

      expect(listed.find((l) => l.id === hall.id)?.sessionCount).toBe(2);
      expect(listed.find((l) => l.id === store.id)?.sessionCount).toBe(0);
    }
  );

  it("reports every invalid field at once", { tags: ["017-US1"] }, async () => {
    const result = await venue().createLocation(
      ADMIN,
      {
        ...room,
        name: " ",
        eventIds: ["no-such-event"],
      },
      NOW
    );
    expect(result).toEqual({
      ok: false,
      error: {
        kind: "invalid",
        code: "location.invalid",
        detail: "Name is required",
        errors: [
          { path: "name", message: "Name is required" },
          { path: "eventIds", message: "Unknown event" },
        ],
      },
    });
    expect(await getRepositories().locations.list()).toEqual([]);
  });

  it(
    "stores a valid image through the image store",
    { tags: ["017-US2"] },
    async () => {
      const image = new Blob([new Uint8Array([1, 2, 3])]);
      const created = value(
        await venue().createLocation(ADMIN, { ...room, image }, NOW)
      );
      expect(created.imageUrl).toMatch(`/media/locations/${created.id}-`);
      images.validate.mockResolvedValueOnce({ error: "Wrong shape" });
      expect(
        await venue().updateLocation(
          ADMIN,
          {
            ...room,
            id: created.id,
            image,
            expectedVersion: created.version,
          },
          NOW
        )
      ).toMatchObject({
        ok: false,
        error: { errors: [{ path: "image", message: "Wrong shape" }] },
      });
    }
  );

  it(
    "keeps no image of a location deleted while its image was saved",
    { tags: ["017-US2", "019-US7"] },
    async () => {
      images.saveNew.mockImplementationOnce(async (id: string) => {
        value(await venue().deleteLocation(ADMIN, { id }, NOW));
        return `/media/locations/${id}-new.png`;
      });

      const created = await venue().createLocation(
        ADMIN,
        {
          ...room,
          image: new Blob([new Uint8Array([1, 2, 3])]),
        },
        NOW
      );

      expect(code(created)).toBe("location.notFound");
      expect(images.deleteByUrl.mock.calls).toEqual([
        [expect.stringMatching(/-new\.png$/)],
      ]);
    }
  );

  describe("keeping image files in step with locations", () => {
    const withImage = async () =>
      value(
        await venue().createLocation(
          ADMIN,
          {
            ...room,
            image: new Blob([new Uint8Array([1, 2, 3])]),
          },
          NOW
        )
      );
    const image = Buffer.from([1, 2, 3]);
    const stored = async (id: string) =>
      (await getRepositories().locations.findById(id))?.imageUrl;

    it(
      "deletes the new file of an upload refused as stale",
      { tags: ["017-US2", "019-US7"] },
      async () => {
        const created = await withImage();
        value(
          await venue().updateLocation(
            ADMIN,
            {
              ...room,
              id: created.id,
              name: "Renamed",
              expectedVersion: created.version,
            },
            NOW
          )
        );
        images.deleteByUrl.mockClear();

        const stale = await venue().replaceLocationImage(
          ADMIN,
          {
            id: created.id,
            image,
            expectedVersion: created.version,
          },
          NOW
        );

        expect(code(stale)).toBe("location.versionConflict");
        expect(await stored(created.id)).toBe(created.imageUrl);
        expect(images.deleteByUrl).toHaveBeenCalledOnce();
        expect(images.deleteByUrl).not.toHaveBeenCalledWith(created.imageUrl);
      }
    );

    it(
      "deletes the old file once a new one is saved, and the new one when the save fails",
      { tags: ["017-US2", "019-US7"] },
      async () => {
        const created = await withImage();
        const replaced = value(
          await venue().updateLocation(
            ADMIN,
            {
              ...room,
              id: created.id,
              image: new Blob([new Uint8Array([4])]),
              expectedVersion: created.version,
            },
            NOW
          )
        );
        expect(images.deleteByUrl.mock.calls).toEqual([[created.imageUrl]]);
        images.deleteByUrl.mockClear();

        await expect(
          venue(uowFailingAt("locations", "update")).replaceLocationImage(
            ADMIN,
            { id: created.id, image, expectedVersion: replaced.version },
            NOW
          )
        ).rejects.toThrow();
        expect(await stored(created.id)).toBe(replaced.imageUrl);
        expect(images.deleteByUrl).toHaveBeenCalledOnce();
        expect(images.deleteByUrl).not.toHaveBeenCalledWith(replaced.imageUrl);
      }
    );

    it(
      "deletes the file after the row lets go of it",
      { tags: ["017-US2", "019-US7"] },
      async () => {
        const created = await withImage();
        await expect(
          venue(uowFailingAt("locations", "delete")).deleteLocation(
            ADMIN,
            {
              id: created.id,
            },
            NOW
          )
        ).rejects.toThrow();
        expect(images.deleteByUrl).not.toHaveBeenCalled();

        const removed = value(
          await venue().removeLocationImage(
            ADMIN,
            {
              id: created.id,
              expectedVersion: created.version,
            },
            NOW
          )
        );
        expect(removed.imageUrl).toBe("");
        expect(images.deleteByUrl.mock.calls).toEqual([[created.imageUrl]]);

        const again = await withImage();
        images.deleteByUrl.mockClear();
        value(await venue().deleteLocation(ADMIN, { id: again.id }, NOW));
        expect(images.deleteByUrl.mock.calls).toEqual([[again.imageUrl]]);
      }
    );
  });

  it("edits, moves and deletes a location", { tags: ["017-US1"] }, async () => {
    const first = await createLocation({ name: "A", sortIndex: 0 });
    const second = await createLocation({ name: "B", sortIndex: 1 });
    const renamed = value(
      await venue().updateLocation(
        ADMIN,
        {
          ...room,
          id: first.id,
          expectedVersion: first.version,
        },
        NOW
      )
    );
    expect(renamed).toMatchObject({ id: first.id, name: "Main Hall" });
    expect(
      code(
        await venue().updateLocation(
          ADMIN,
          {
            ...room,
            id: "nope",
            expectedVersion: 1,
          },
          NOW
        )
      )
    ).toBe("location.notFound");

    value(
      await venue().moveLocation(
        ADMIN,
        {
          id: second.id,
          expectedVersion: second.version,
          direction: "up",
        },
        NOW
      )
    );
    const order = value(await venue().listLocations(ADMIN, {}));
    expect(order.map((l) => l.id)).toEqual([second.id, first.id]);

    value(await venue().deleteLocation(ADMIN, { id: first.id }, NOW));
    expect(images.deleteByUrl).not.toHaveBeenCalled();
    expect(
      code(await venue().deleteLocation(ADMIN, { id: first.id }, NOW))
    ).toBe("location.notFound");
  });

  it(
    "assigns locations to an event and removes them",
    { tags: ["017-US3"] },
    async () => {
      const event = await createEvent();
      const location = await createLocation();
      const assign = (locationIds: string[], eventId = event.id) =>
        venue().assignLocationsToEvent(ADMIN, { eventId, locationIds }, NOW);

      expect(code(await assign([location.id, "nope"]))).toBe(
        "location.notFound"
      );
      expect(code(await assign([location.id], "nope"))).toBe("event.notFound");
      value(await assign([location.id, location.id]));
      expect(
        await getRepositories().locations.listLocationIdsByEvent(event.id)
      ).toEqual([location.id]);

      value(
        await venue().removeLocationsFromEvent(
          ADMIN,
          {
            eventId: event.id,
            locationIds: [location.id],
          },
          NOW
        )
      );
      expect(
        await getRepositories().locations.listLocationIdsByEvent(event.id)
      ).toEqual([]);
    }
  );

  it(
    "creates no location when assigning its events fails",
    { tags: ["017-US1", "019-US7"] },
    async () => {
      const event = await createEvent();

      await expect(
        venue(uowFailingAt("locations", "setEventIds")).createLocation(
          ADMIN,
          {
            ...room,
            eventIds: [event.id],
          },
          NOW
        )
      ).rejects.toThrow("locations.setEventIds failed");

      expect(await getRepositories().locations.list()).toEqual([]);
    }
  );

  it(
    "assigns no location deleted at the same moment",
    { tags: ["017-US3", "019-US7"] },
    async () => {
      const event = await createEvent();
      const location = await createLocation();

      const [assigned] = await Promise.all([
        venue().assignLocationsToEvent(
          ADMIN,
          {
            eventId: event.id,
            locationIds: [location.id],
          },
          NOW
        ),
        venue().deleteLocation(ADMIN, { id: location.id }, NOW),
      ]);

      expect(["ok", "location.notFound"]).toContain(code(assigned));
      expect(
        await getRepositories().locations.listLocationIdsByEvent(event.id)
      ).toEqual([]);
    }
  );

  it(
    "refuses a location for an event deleted at the same moment",
    { tags: ["017-US3", "019-US7"] },
    async () => {
      const event = await createEvent();

      const [created] = await Promise.all([
        venue().createLocation(ADMIN, { ...room, eventIds: [event.id] }, NOW),
        events().deleteEvent(ADMIN, { id: event.id }, NOW),
      ]);

      expect(["ok", "location.invalid"]).toContain(code(created));
    }
  );
});

describe("room unavailability use cases", () => {
  it(
    "refuses a room deleted at the same moment",
    { tags: ["017-US4", "019-US7"] },
    async () => {
      const event = await createEvent();
      const room = await createLocation({ eventId: event.id });

      const [added] = await Promise.all([
        sessions().addLocationUnavailability(
          ADMIN,
          {
            eventId: event.id,
            locationIds: [room.id],
            start: at("10:00"),
            end: at("12:00"),
          },
          NOW
        ),
        venue().deleteLocation(ADMIN, { id: room.id }, NOW),
      ]);

      expect(["ok", "unavailability.roomNotInEvent"]).toContain(code(added));
    }
  );

  it(
    "marks rooms of the event unavailable and lifts it",
    { tags: ["017-US4", "019-US3"] },
    async () => {
      const event = await createEvent();
      const room = await createLocation({ eventId: event.id });
      const elsewhere = await createLocation();
      const add = (input: {
        locationIds: string[];
        start?: Date;
        end?: Date;
      }) =>
        sessions().addLocationUnavailability(
          ADMIN,
          {
            eventId: event.id,
            start: at("10:00"),
            end: at("12:00"),
            ...input,
          },
          NOW
        );

      expect(
        code(
          await sessions().addLocationUnavailability(
            NOBODY,
            {
              eventId: event.id,
              locationIds: [room.id],
              start: at("10:00"),
              end: at("12:00"),
            },
            NOW
          )
        )
      ).toBe("admin.required");
      expect(code(await add({ locationIds: [elsewhere.id] }))).toBe(
        "unavailability.roomNotInEvent"
      );
      expect(code(await add({ locationIds: [] }))).toBe(
        "unavailability.roomRequired"
      );
      expect(
        code(await add({ locationIds: [room.id], end: at("09:00") }))
      ).toBe("unavailability.endBeforeStart");
      expect(
        code(await add({ locationIds: [room.id], start: undefined }))
      ).toBe("unavailability.timeInvalid");

      value(await add({ locationIds: [room.id, room.id] }));
      const [period] = value(
        await sessions().listLocationUnavailability(ADMIN, {
          eventId: event.id,
        })
      );
      expect(period).toMatchObject({
        locationId: room.id,
        start: at("10:00"),
        end: at("12:00"),
      });

      expect(
        value(
          await sessions().deleteLocationUnavailability(
            ADMIN,
            {
              id: period.id,
            },
            NOW
          )
        )
      ).toEqual(period);
      expect(
        code(
          await sessions().deleteLocationUnavailability(
            ADMIN,
            {
              id: period.id,
            },
            NOW
          )
        )
      ).toBe("unavailability.notFound");
    }
  );
});
