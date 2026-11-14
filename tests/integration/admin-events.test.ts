// @module-tag 015-US2
import { VoteChoice } from "@schellingboard/domain/vote";
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import { getRepositories } from "@/db/container";
import { onCredentialsChanged } from "@/server/kernel/credential-changes";

import {
  createEventAction,
  deleteEventAction,
  eventDeletionPreview,
  loginAsAdmin,
  logoutAdmin,
  updateEventAction,
  updateEventMeetingsAction,
  updateEventPhasesAction,
} from "../helpers/admin-api";
import { BY_TEST, updateLoggedSession } from "../helpers/changes";
import { resetTestDb, setupTestDb } from "../helpers/db";
import {
  createDay,
  createEvent,
  createGuest,
  createLocation,
  createProposal,
  createSession,
} from "../helpers/factories";

const VALID_EVENT_INPUT = {
  name: "Test Event",
  description: "A description",
  website: "https://example.com",
  timezone: "Europe/Berlin",
  maxSessionDuration: "60",
  breakMinutes: "10",
  slotIncrementMinutes: "30",
};

describe("events repo", () => {
  beforeAll(() => setupTestDb());

  beforeEach(async () => {
    resetTestDb();
    logoutAdmin();
    await loginAsAdmin();
  });

  afterEach(() => vi.unstubAllEnvs());

  describe("update", () => {
    it("updates event fields", async () => {
      const event = await createEvent({ name: "Original" });
      const updated = await getRepositories().events.update(event.id, {
        name: "Updated",
        description: "New description",
      });
      expect(updated).toMatchObject({
        id: event.id,
        name: "Updated",
        description: "New description",
      });
      const fetched = await getRepositories().events.findById(event.id);
      expect(fetched?.name).toBe("Updated");
    });

    it("returns undefined for unknown id", async () => {
      const result = await getRepositories().events.update("no-such-id", {
        name: "X",
      });
      expect(result).toBeUndefined();
    });

    it("raises the version only when the event really changes", async () => {
      const event = await createEvent({ name: "Same" });
      const { events } = getRepositories();

      const resaved = await events.update(event.id, { name: "Same" });
      const renamed = await events.update(event.id, { name: "Renamed" });

      expect(event.version).toBe(1);
      expect(resaved?.version).toBe(1);
      expect(renamed?.version).toBe(2);
    });

    it("changes nothing when the event has moved past the expected version", async () => {
      const event = await createEvent({ name: "Original" });
      const { events } = getRepositories();
      await events.update(event.id, { name: "First" });

      const stale = await events.update(event.id, {
        name: "Second",
        expectedVersion: event.version,
      });

      expect(stale).toBeUndefined();
      expect(await events.findById(event.id)).toMatchObject({
        name: "First",
        version: 2,
      });
    });

    it("preserves unpatched fields", async () => {
      const event = await createEvent({ name: "Keep" });
      await getRepositories().events.update(event.id, {
        description: "Patched",
      });
      const fetched = await getRepositories().events.findById(event.id);
      expect(fetched?.name).toBe("Keep");
    });
  });

  describe("dates", () => {
    it("run from the first day's start to the last day's start", async () => {
      const event = await createEvent();
      await createDay(event.id, {
        start: new Date("2026-10-02T20:00:00Z"),
        end: new Date("2026-10-03T03:00:00Z"),
      });
      await createDay(event.id, {
        start: new Date("2026-10-01T09:00:00Z"),
        end: new Date("2026-10-01T17:00:00Z"),
      });

      const [fetched] = await getRepositories().events.list();
      expect(fetched.firstDayStart).toEqual(new Date("2026-10-01T09:00:00Z"));
      expect(fetched.lastDayStart).toEqual(new Date("2026-10-02T20:00:00Z"));
    });

    it("are unset for an event without days", async () => {
      const event = await createEvent();
      const fetched = await getRepositories().events.findById(event.id);
      expect(fetched?.firstDayStart).toBeUndefined();
      expect(fetched?.lastDayStart).toBeUndefined();
    });
  });

  describe("slug", () => {
    it("stores the slugified name on create", async () => {
      const event = await createEvent({ name: "My-Event 2026" });
      expect(event.slug).toBe("My-Event-2026");
      const fetched = await getRepositories().events.findById(event.id);
      expect(fetched?.slug).toBe("My-Event-2026");
    });

    it("rejects a second event whose name slugifies to the same slug", async () => {
      await createEvent({ name: "My Event" });
      await expect(createEvent({ name: "My-Event" })).rejects.toThrow(
        /unique/i
      );
    });

    it("keeps the slug when the event is renamed", async () => {
      const event = await createEvent({ name: "Old Name" });
      await getRepositories().events.update(event.id, { name: "New Name" });
      const found = await getRepositories().events.findBySlug("Old-Name");
      expect(found?.id).toBe(event.id);
      expect(found?.name).toBe("New Name");
    });
  });

  describe("findBySlug", () => {
    it("finds an event by its slugified name", async () => {
      const event = await createEvent({ name: "Test Event" });
      const found = await getRepositories().events.findBySlug("Test-Event");
      expect(found?.id).toBe(event.id);
    });

    it("finds an event whose name contains hyphens", async () => {
      const event = await createEvent({ name: "My-Event 2026" });
      const found = await getRepositories().events.findBySlug("My-Event-2026");
      expect(found?.id).toBe(event.id);
    });

    it("returns undefined for an unknown slug", async () => {
      await createEvent({ name: "Test Event" });
      expect(
        await getRepositories().events.findBySlug("No-Such")
      ).toBeUndefined();
    });
  });

  describe("delete", () => {
    it("deletes the event", async () => {
      const event = await createEvent();
      await getRepositories().events.delete(event.id);
      expect(await getRepositories().events.findById(event.id)).toBeUndefined();
    });

    it("cascade-deletes days, proposals, sessions, and all child records", async () => {
      const repos = getRepositories();
      const event = await createEvent();
      const guest = await createGuest();
      const location = await createLocation();

      await createDay(event.id);

      const proposal = await createProposal(event.id, [guest.id]);
      await repos.votes.create({
        proposalId: proposal.id,
        guestId: guest.id,
        choice: VoteChoice.interested,
      });

      const session = await createSession(event.id, {
        hostIds: [guest.id],
        locationIds: [location.id],
      });
      await repos.rsvps.create({ sessionId: session.id, guestId: guest.id });

      await repos.events.delete(event.id);

      expect(await repos.events.findById(event.id)).toBeUndefined();
      expect(await repos.days.listByEvent(event.id)).toEqual([]);
      expect(await repos.sessionProposals.listByEvent(event.id)).toEqual([]);
      expect(await repos.sessions.listByEvent(event.id)).toEqual([]);
      expect(await repos.votes.listByGuestAndEvent(guest.id, event.id)).toEqual(
        []
      );
      expect(await repos.rsvps.listByGuest(guest.id)).toEqual([]);

      // Guest and location themselves are untouched
      expect(await repos.guests.findById(guest.id)).toBeDefined();
      expect(await repos.locations.findById(location.id)).toBeDefined();
    });

    it("sessions derived from the event's proposals are also deleted (not kept)", async () => {
      const repos = getRepositories();
      const event = await createEvent();
      const guest = await createGuest();
      const proposal = await createProposal(event.id, [guest.id]);
      const session = await createSession(event.id, { hostIds: [guest.id] });
      // link session to proposal
      await updateLoggedSession(
        session.id,
        { proposalId: proposal.id },
        BY_TEST
      );

      await repos.events.delete(event.id);

      expect(await repos.sessions.findById(session.id)).toBeUndefined();
    });
  });
});

describe("event actions", () => {
  beforeAll(() => setupTestDb());

  beforeEach(async () => {
    resetTestDb();
    logoutAdmin();
    await loginAsAdmin();
  });

  afterEach(() => vi.unstubAllEnvs());

  describe("authorization", () => {
    it("rejects createEventAction without admin cookie", async () => {
      logoutAdmin();
      const result = await createEventAction(VALID_EVENT_INPUT);
      expect(!result.ok && result.error).toBe("Unauthorized");
    });

    it("rejects updateEventAction without admin cookie", async () => {
      logoutAdmin();
      const event = await createEvent();
      const result = await updateEventAction({
        id: event.id,
        expectedVersion: event.version,
        ...VALID_EVENT_INPUT,
      });
      expect(!result.ok && result.error).toBe("Unauthorized");
    });

    it("refuses the deletion counts without an admin cookie", async () => {
      logoutAdmin();
      const event = await createEvent();
      const result = await eventDeletionPreview({ id: event.id });
      expect(result.ok).toBe(false);
    });

    it("rejects deleteEventAction without admin cookie", async () => {
      logoutAdmin();
      const event = await createEvent();
      const result = await deleteEventAction({ id: event.id });
      expect(!result.ok && result.error).toBe("Unauthorized");
      expect(await getRepositories().events.findById(event.id)).toBeDefined();
    });
  });

  // 1-on-1 slots derive from the event's increment, so changing it re-reads
  // what attendees declared. Rows that *do* land on the coarser grid are the
  // hazard, not the ones that don't: a surviving 09:00 would advertise a full
  // hour the guest never offered.
  describe("slot increment and declared meeting availability", () => {
    it("clears availability whose rows survive a coarser grid", async () => {
      const repos = getRepositories();
      const event = await createEvent();
      const guest = await createGuest({ eventId: event.id });
      await createDay(event.id, {
        start: new Date("2026-09-01T09:00:00.000Z"),
        end: new Date("2026-09-01T12:00:00.000Z"),
      });
      // 09:00 is a slot on both the 30- and the 60-minute grid.
      await repos.meetingAvailability.replaceForGuest(guest.id, event.id, [
        new Date("2026-09-01T09:00:00.000Z"),
        new Date("2026-09-01T09:30:00.000Z"),
      ]);

      const result = await updateEventAction({
        id: event.id,
        expectedVersion: event.version,
        ...VALID_EVENT_INPUT,
        name: event.name,
        slotIncrementMinutes: "60",
      });

      expect(result.ok).toBe(true);
      expect(
        await repos.meetingAvailability.listByGuestAndEvent(guest.id, event.id)
      ).toEqual([]);
    });

    it("keeps availability when the increment is unchanged", async () => {
      const repos = getRepositories();
      const event = await createEvent();
      const guest = await createGuest({ eventId: event.id });
      const slot = new Date("2026-09-01T09:00:00.000Z");
      await repos.meetingAvailability.replaceForGuest(guest.id, event.id, [
        slot,
      ]);

      await updateEventAction({
        id: event.id,
        expectedVersion: event.version,
        ...VALID_EVENT_INPUT,
        name: event.name,
        description: "Changed, but not the grid",
      });

      expect(
        await repos.meetingAvailability.listByGuestAndEvent(guest.id, event.id)
      ).toEqual([slot]);
    });
  });

  describe("createEventAction", () => {
    it("creates an event", async () => {
      const result = await createEventAction(VALID_EVENT_INPUT);
      expect(result.ok).toBe(true);
      const event = await getRepositories().events.findByName("Test Event");
      expect(event).toMatchObject({
        name: "Test Event",
        timezone: "Europe/Berlin",
      });
    });

    it("rejects a duplicate event name", async () => {
      await createEventAction(VALID_EVENT_INPUT);
      const result = await createEventAction(VALID_EVENT_INPUT);
      expect(!result.ok && result.error).toMatch(/already exists/i);
    });

    it("rejects a name that collides with an existing event's slug", async () => {
      await createEventAction(VALID_EVENT_INPUT); // "Test Event"
      const result = await createEventAction({
        ...VALID_EVENT_INPUT,
        name: "Test-Event",
      });
      expect(!result.ok && result.error).toMatch(/already exists/i);
    });

    it("requires a name", async () => {
      const result = await createEventAction({
        ...VALID_EVENT_INPUT,
        name: "  ",
      });
      expect(!result.ok && result.error).toBe("Name is required");
    });

    it("needs no dates: the event's days define them", async () => {
      const result = await createEventAction(VALID_EVENT_INPUT);
      expect(result.ok).toBe(true);
    });

    it("persists the configured break", async () => {
      const result = await createEventAction({
        ...VALID_EVENT_INPUT,
        breakMinutes: "7",
      });
      expect(result.ok).toBe(true);
      const event = await getRepositories().events.findByName("Test Event");
      expect(event?.breakMinutes).toBe(7);
    });

    it("allows a zero break", async () => {
      const result = await createEventAction({
        ...VALID_EVENT_INPUT,
        breakMinutes: "0",
      });
      expect(result.ok).toBe(true);
      const event = await getRepositories().events.findByName("Test Event");
      expect(event?.breakMinutes).toBe(0);
    });

    it("rejects a negative break", async () => {
      const result = await createEventAction({
        ...VALID_EVENT_INPUT,
        breakMinutes: "-5",
      });
      expect(!result.ok && result.error).toMatch(/break/i);
    });

    it("sanitizes unsafe characters out of the stored slug", async () => {
      const result = await createEventAction({
        ...VALID_EVENT_INPUT,
        name: "A/B Workshop",
      });
      expect(result.ok).toBe(true);
      const event = await getRepositories().events.findBySlug("A-B-Workshop");
      expect(event?.name).toBe("A/B Workshop");
    });

    it("rejects a name whose slug would collide with a reserved route", async () => {
      const result = await createEventAction({
        ...VALID_EVENT_INPUT,
        name: "admin",
      });
      expect(!result.ok && result.error).toMatch(/reserved/i);
    });

    it("rejects reserved routes case-insensitively", async () => {
      const result = await createEventAction({
        ...VALID_EVENT_INPUT,
        name: "API",
      });
      expect(!result.ok && result.error).toMatch(/reserved/i);
    });

    it.each(["Notifications", "Guests", "Settings"])(
      "rejects %s, whose slug a top-level page would shadow",
      async (name) => {
        const result = await createEventAction({ ...VALID_EVENT_INPUT, name });
        expect(!result.ok && result.error).toMatch(/reserved/i);
      }
    );

    it("returns a friendly error when a concurrent create wins the slug race", async () => {
      // Simulate a concurrent request inserting the same slug after this
      // request's findBySlug pre-check passes but before its insert runs,
      // so the loser hits the DB unique constraint instead of the pre-check.
      const events = getRepositories().events;
      const originalFindBySlug = events.findBySlug.bind(events);
      const spy = vi
        .spyOn(events, "findBySlug")
        .mockImplementationOnce(async (slug) => {
          const found = await originalFindBySlug(slug);
          await createEvent({ name: VALID_EVENT_INPUT.name });
          return found;
        });
      try {
        const result = await createEventAction(VALID_EVENT_INPUT);
        expect(!result.ok && result.error).toMatch(/already exists/i);
      } finally {
        spy.mockRestore();
      }
    });

    it("rejects a name with no URL-safe characters", async () => {
      const result = await createEventAction({
        ...VALID_EVENT_INPUT,
        name: "///",
      });
      expect(!result.ok && result.error).toMatch(/letter or number/i);
    });

    it("persists the configured slot increment", async () => {
      const result = await createEventAction({
        ...VALID_EVENT_INPUT,
        slotIncrementMinutes: "45",
      });
      expect(result.ok).toBe(true);
      const event = await getRepositories().events.findByName("Test Event");
      expect(event?.slotIncrementMinutes).toBe(45);
    });

    it("rejects an invalid slot increment", async () => {
      const result = await createEventAction({
        ...VALID_EVENT_INPUT,
        slotIncrementMinutes: "20",
      });
      expect(!result.ok && result.error).toMatch(/increment/i);
    });

    it("persists a known icon", async () => {
      const result = await createEventAction({
        ...VALID_EVENT_INPUT,
        icon: "RocketLaunchIcon",
      });
      expect(result.ok).toBe(true);
      const event = await getRepositories().events.findByName("Test Event");
      expect(event?.icon).toBe("RocketLaunchIcon");
    });

    it("allows no icon", async () => {
      const result = await createEventAction({
        ...VALID_EVENT_INPUT,
        icon: "",
      });
      expect(result.ok).toBe(true);
      const event = await getRepositories().events.findByName("Test Event");
      expect(event?.icon).toBeUndefined();
    });

    it("rejects an unknown icon", async () => {
      const result = await createEventAction({
        ...VALID_EVENT_INPUT,
        icon: "NoSuchIcon",
      });
      expect(!result.ok && result.error).toMatch(/icon/i);
    });

    it("defaults the RSVP capacity hard limit to false when unset", async () => {
      const result = await createEventAction(VALID_EVENT_INPUT);
      expect(result.ok).toBe(true);
      const event = await getRepositories().events.findByName("Test Event");
      expect(event?.rsvpCapacityHardLimit).toBe(false);
    });

    it("adds an https:// scheme to a bare website domain", async () => {
      const result = await createEventAction({
        ...VALID_EVENT_INPUT,
        website: "example.com",
      });
      expect(result.ok).toBe(true);
      const event = await getRepositories().events.findByName("Test Event");
      expect(event?.website).toBe("https://example.com");
    });

    it("keeps an already-schemed website URL unchanged", async () => {
      const result = await createEventAction({
        ...VALID_EVENT_INPUT,
        website: "https://example.com",
      });
      expect(result.ok).toBe(true);
      const event = await getRepositories().events.findByName("Test Event");
      expect(event?.website).toBe("https://example.com");
    });
  });

  describe("updateEventAction", () => {
    it("updates an event", async () => {
      const event = await createEvent({ name: "Old Name" });
      const result = await updateEventAction({
        id: event.id,
        expectedVersion: event.version,
        ...VALID_EVENT_INPUT,
        name: "New Name",
      });
      expect(result.ok).toBe(true);
      expect((await getRepositories().events.findById(event.id))?.name).toBe(
        "New Name"
      );
    });

    it("refuses an edit from a version the event has moved past", async () => {
      const event = await createEvent({ name: "Old Name" });
      const edit = (name: string) =>
        updateEventAction({
          id: event.id,
          ...VALID_EVENT_INPUT,
          name,
          expectedVersion: event.version,
        });

      expect(await edit("First")).toEqual({ ok: true });
      expect(await edit("Second")).toMatchObject({ ok: false });
      expect((await getRepositories().events.findById(event.id))?.name).toBe(
        "First"
      );
    });

    it(
      "refuses edits that name no version",
      {
        tags: ["015-US3", "012-US1"],
      },
      async () => {
        const event = await createEvent({ name: "Old Name" });

        const refused = [
          await updateEventAction({
            id: event.id,
            ...VALID_EVENT_INPUT,
            name: "New Name",
          } as Parameters<typeof updateEventAction>[0]),
          await updateEventPhasesAction({
            id: event.id,
            proposalPhaseStart: "2026-09-01T08:00",
          } as Parameters<typeof updateEventPhasesAction>[0]),
          await updateEventMeetingsAction({
            id: event.id,
            meetingsEnabled: true,
            maxOpenMeetingRequests: "3",
          } as Parameters<typeof updateEventMeetingsAction>[0]),
        ];

        expect(refused.map((r) => r.ok)).toEqual([false, false, false]);
        expect(await getRepositories().events.findById(event.id)).toEqual(
          event
        );
      }
    );

    it("errors for unknown id", async () => {
      const result = await updateEventAction({
        id: "no-such-id",
        expectedVersion: 1,
        ...VALID_EVENT_INPUT,
      });
      expect(!result.ok && result.error).toBe("Event not found");
    });

    it("preserves phase dates when updating basic info", async () => {
      const event = await createEvent({
        name: "Phased",
        proposalPhaseStart: new Date("2026-09-01T08:00:00Z"),
        proposalPhaseEnd: new Date("2026-09-15T18:00:00Z"),
      });
      // The basic-info form sends no phase fields; they must survive the save.
      const result = await updateEventAction({
        id: event.id,
        expectedVersion: event.version,
        ...VALID_EVENT_INPUT,
        timezone: "America/New_York",
      });
      expect(result.ok).toBe(true);
      const updated = await getRepositories().events.findById(event.id);
      expect(updated?.timezone).toBe("America/New_York");
      expect(updated?.proposalPhaseStart?.toISOString()).toBe(
        "2026-09-01T08:00:00.000Z"
      );
      expect(updated?.proposalPhaseEnd?.toISOString()).toBe(
        "2026-09-15T18:00:00.000Z"
      );
    });

    it("updates the RSVP capacity hard limit", async () => {
      const event = await createEvent();
      expect(
        (await getRepositories().events.findById(event.id))
          ?.rsvpCapacityHardLimit
      ).toBe(false);

      const result = await updateEventAction({
        id: event.id,
        expectedVersion: event.version,
        ...VALID_EVENT_INPUT,
        rsvpCapacityHardLimit: true,
      });
      expect(result.ok).toBe(true);
      expect(
        (await getRepositories().events.findById(event.id))
          ?.rsvpCapacityHardLimit
      ).toBe(true);
    });

    it("updates the break", async () => {
      const event = await createEvent({ name: "Breaky" });
      const result = await updateEventAction({
        id: event.id,
        expectedVersion: event.version,
        ...VALID_EVENT_INPUT,
        breakMinutes: "15",
      });
      expect(result.ok).toBe(true);
      expect(
        (await getRepositories().events.findById(event.id))?.breakMinutes
      ).toBe(15);
    });

    describe("changing the slot increment", () => {
      // Day aligned to 45-minute slots: 9h window, bookings offsets 45 & 495.
      const alignedDayOpts = {
        start: new Date("2026-10-01T09:00:00Z"),
        end: new Date("2026-10-01T18:00:00Z"),
        startBookings: new Date("2026-10-01T09:45:00Z"),
        endBookings: new Date("2026-10-01T17:15:00Z"),
      };

      it("changes the increment when days and sessions align", async () => {
        const event = await createEvent();
        await createDay(event.id, alignedDayOpts);
        await createSession(event.id, {
          startTime: new Date("2026-10-01T09:45:00Z"),
          endTime: new Date("2026-10-01T11:15:00Z"),
        });
        const result = await updateEventAction({
          id: event.id,
          expectedVersion: event.version,
          ...VALID_EVENT_INPUT,
          slotIncrementMinutes: "45",
        });
        expect(result.ok).toBe(true);
        expect(
          (await getRepositories().events.findById(event.id))
            ?.slotIncrementMinutes
        ).toBe(45);
      });

      it("blocks the change when a day window is misaligned", async () => {
        const event = await createEvent();
        // 8h day: 480 minutes is not a multiple of 45.
        await createDay(event.id, {
          ...alignedDayOpts,
          end: new Date("2026-10-01T17:00:00Z"),
        });
        const result = await updateEventAction({
          id: event.id,
          expectedVersion: event.version,
          ...VALID_EVENT_INPUT,
          slotIncrementMinutes: "45",
        });
        expect(!result.ok && result.error).toMatch(/day.*align|align.*day/i);
        expect(
          (await getRepositories().events.findById(event.id))
            ?.slotIncrementMinutes
        ).toBe(30);
      });

      it("blocks the change when only one of several days is misaligned", async () => {
        const event = await createEvent();
        await createDay(event.id, alignedDayOpts);
        // Second day's 8h window (480 minutes) is not a multiple of 45.
        await createDay(event.id, {
          ...alignedDayOpts,
          start: new Date("2026-10-02T09:00:00Z"),
          end: new Date("2026-10-02T17:00:00Z"),
          startBookings: new Date("2026-10-02T09:45:00Z"),
          endBookings: new Date("2026-10-02T16:15:00Z"),
        });
        const result = await updateEventAction({
          id: event.id,
          expectedVersion: event.version,
          ...VALID_EVENT_INPUT,
          slotIncrementMinutes: "45",
        });
        expect(!result.ok && result.error).toMatch(/day.*align|align.*day/i);
        expect(
          (await getRepositories().events.findById(event.id))
            ?.slotIncrementMinutes
        ).toBe(30);
      });

      it("changes the increment though sessions sit off the new grid", async () => {
        const event = await createEvent();
        await createDay(event.id, alignedDayOpts);
        await createSession(event.id, {
          title: "Off Grid",
          startTime: new Date("2026-10-01T09:30:00Z"),
          endTime: new Date("2026-10-01T10:30:00Z"),
        });
        const result = await updateEventAction({
          id: event.id,
          expectedVersion: event.version,
          ...VALID_EVENT_INPUT,
          slotIncrementMinutes: "45",
        });
        expect(result.ok).toBe(true);
        expect(
          (await getRepositories().events.findById(event.id))
            ?.slotIncrementMinutes
        ).toBe(45);
      });

      it("skips alignment checks when the increment is unchanged", async () => {
        const event = await createEvent();
        // Misaligned for 45 but the event stays at 30.
        await createDay(event.id, {
          ...alignedDayOpts,
          end: new Date("2026-10-01T17:00:00Z"),
        });
        const result = await updateEventAction({
          id: event.id,
          expectedVersion: event.version,
          ...VALID_EVENT_INPUT,
          slotIncrementMinutes: "30",
        });
        expect(result.ok).toBe(true);
      });

      it("rejects an invalid slot increment", async () => {
        const event = await createEvent();
        const result = await updateEventAction({
          id: event.id,
          expectedVersion: event.version,
          ...VALID_EVENT_INPUT,
          slotIncrementMinutes: "25",
        });
        expect(!result.ok && result.error).toMatch(/increment/i);
      });
    });
  });

  describe("deleteEventAction", () => {
    it("deletes an event", async () => {
      const event = await createEvent();
      const result = await deleteEventAction({ id: event.id });
      expect(result.ok).toBe(true);
      expect(await getRepositories().events.findById(event.id)).toBeUndefined();
    });

    it("errors for unknown id", async () => {
      const result = await deleteEventAction({ id: "no-such-id" });
      expect(!result.ok && result.error).toBe("Event not found");
    });

    const world = async () => {
      const repos = getRepositories();
      const event = await createEvent();
      const other = await createEvent();
      const only = await createGuest({ eventId: event.id, name: "Only Here" });
      const both = await createGuest({ eventId: event.id, name: "Both" });
      await repos.guests.assignToEvent(other.id, [both.id]);
      const admin = await createGuest({ eventId: event.id, name: "Admin" });
      await repos.guests.setSiteAdmin(admin.id, true);
      await createDay(event.id);
      await createSession(event.id, { hostIds: [only.id] });
      await createProposal(event.id, [only.id]);
      const here = await createLocation({ eventId: event.id });
      const shared = await createLocation({ eventId: event.id });
      await repos.locations.assignToEvent(other.id, [shared.id]);
      return { repos, event, only, both, admin, here, shared };
    };

    it("counts what goes, before anything is deleted", async () => {
      const { event } = await world();
      const preview = await eventDeletionPreview({ id: event.id });
      expect(preview.ok && preview.data).toEqual({
        days: 1,
        sessions: 1,
        proposals: 1,
        members: 3,
        membersDeleted: 1,
        locationsDeleted: 1,
      });
    });

    it("deletes members who are in no other event, not site admins or members elsewhere", async () => {
      const { repos, event, only, both, admin } = await world();
      const told: string[] = [];
      const stop = onCredentialsChanged((id) => told.push(id));
      expect((await deleteEventAction({ id: event.id })).ok).toBe(true);
      stop();
      expect(told).toEqual([only.id]);
      expect(await repos.guests.findById(only.id)).toBeUndefined();
      expect(await repos.guests.findById(both.id)).toBeDefined();
      expect(await repos.guests.findById(admin.id)).toBeDefined();
    });

    it("keeps the locations unless asked, and then only those no other event uses", async () => {
      const { repos, event, here } = await world();
      await deleteEventAction({ id: event.id, keepLocations: true });
      expect(await repos.locations.findById(here.id)).toBeDefined();

      const second = await world();
      await deleteEventAction({ id: second.event.id, keepLocations: false });
      expect(await repos.locations.findById(second.here.id)).toBeUndefined();
      expect(await repos.locations.findById(second.shared.id)).toBeDefined();
    });
  });

  describe("updateEventPhasesAction validation", () => {
    it("rejects when phase end is before its start", async () => {
      const event = await createEvent();
      const result = await updateEventPhasesAction({
        id: event.id,
        expectedVersion: event.version,
        proposalPhaseStart: "2026-09-15T18:00",
        proposalPhaseEnd: "2026-09-01T08:00",
      });
      expect(!result.ok && result.error).toMatch(
        /proposal.*end.*after.*start/i
      );
    });

    it("rejects when proposal phase end equals its start", async () => {
      const event = await createEvent();
      const result = await updateEventPhasesAction({
        id: event.id,
        expectedVersion: event.version,
        proposalPhaseStart: "2026-09-01T08:00",
        proposalPhaseEnd: "2026-09-01T08:00",
      });
      expect(!result.ok && result.error).toMatch(
        /proposal.*end.*after.*start/i
      );
    });

    it("rejects when voting phase end is before its start", async () => {
      const event = await createEvent();
      const result = await updateEventPhasesAction({
        id: event.id,
        expectedVersion: event.version,
        votingPhaseStart: "2026-09-15T18:00",
        votingPhaseEnd: "2026-09-01T08:00",
      });
      expect(!result.ok && result.error).toMatch(/voting.*end.*after.*start/i);
    });

    it("rejects when scheduling phase end is before its start", async () => {
      const event = await createEvent();
      const result = await updateEventPhasesAction({
        id: event.id,
        expectedVersion: event.version,
        schedulingPhaseStart: "2026-09-15T18:00",
        schedulingPhaseEnd: "2026-09-01T08:00",
      });
      expect(!result.ok && result.error).toMatch(
        /scheduling.*end.*after.*start/i
      );
    });

    it("rejects when voting start is before proposal end", async () => {
      const event = await createEvent();
      const result = await updateEventPhasesAction({
        id: event.id,
        expectedVersion: event.version,
        proposalPhaseStart: "2026-09-01T08:00",
        proposalPhaseEnd: "2026-09-20T18:00",
        votingPhaseStart: "2026-09-10T08:00",
        votingPhaseEnd: "2026-09-25T18:00",
      });
      expect(!result.ok && result.error).toMatch(
        /voting.*not.*start.*before.*proposal/i
      );
    });

    it("rejects when scheduling start is before voting end", async () => {
      const event = await createEvent();
      const result = await updateEventPhasesAction({
        id: event.id,
        expectedVersion: event.version,
        votingPhaseStart: "2026-09-01T08:00",
        votingPhaseEnd: "2026-09-20T18:00",
        schedulingPhaseStart: "2026-09-10T08:00",
      });
      expect(!result.ok && result.error).toMatch(
        /scheduling.*not.*start.*before.*voting/i
      );
    });

    it("allows phases without an end date", async () => {
      const event = await createEvent();
      const result = await updateEventPhasesAction({
        id: event.id,
        expectedVersion: event.version,
        proposalPhaseStart: "2026-09-01T08:00",
      });
      expect(result.ok).toBe(true);
    });

    it("allows an open-ended proposal phase with a later voting start", async () => {
      const event = await createEvent();
      const result = await updateEventPhasesAction({
        id: event.id,
        expectedVersion: event.version,
        proposalPhaseStart: "2026-09-01T08:00",
        votingPhaseStart: "2026-09-10T08:00",
      });
      expect(result.ok).toBe(true);
    });

    it("rejects when voting starts before proposal starts", async () => {
      const event = await createEvent();
      const result = await updateEventPhasesAction({
        id: event.id,
        expectedVersion: event.version,
        proposalPhaseStart: "2026-09-10T08:00",
        votingPhaseStart: "2026-09-01T08:00",
      });
      expect(!result.ok && result.error).toMatch(
        /voting.*not.*start.*before.*proposal/i
      );
    });

    it("rejects when scheduling starts before voting starts", async () => {
      const event = await createEvent();
      const result = await updateEventPhasesAction({
        id: event.id,
        expectedVersion: event.version,
        votingPhaseStart: "2026-09-10T08:00",
        schedulingPhaseStart: "2026-09-01T08:00",
      });
      expect(!result.ok && result.error).toMatch(
        /scheduling.*not.*start.*before.*voting/i
      );
    });

    it("rejects when scheduling starts before proposal ends and voting is unset", async () => {
      const event = await createEvent();
      const result = await updateEventPhasesAction({
        id: event.id,
        expectedVersion: event.version,
        proposalPhaseStart: "2026-09-01T08:00",
        proposalPhaseEnd: "2026-09-20T18:00",
        schedulingPhaseStart: "2026-09-10T08:00",
      });
      expect(!result.ok && result.error).toMatch(
        /scheduling.*not.*start.*before.*proposal/i
      );
    });

    it("rejects when scheduling starts before proposal starts and voting is unset", async () => {
      const event = await createEvent();
      const result = await updateEventPhasesAction({
        id: event.id,
        expectedVersion: event.version,
        proposalPhaseStart: "2026-09-10T08:00",
        schedulingPhaseStart: "2026-09-01T08:00",
      });
      expect(!result.ok && result.error).toMatch(
        /scheduling.*not.*start.*before.*proposal/i
      );
    });
  });

  describe("updateEventPhasesAction", () => {
    it("sets phase dates", async () => {
      const event = await createEvent();
      const result = await updateEventPhasesAction({
        id: event.id,
        expectedVersion: event.version,
        proposalPhaseStart: "2026-09-01T08:00",
        proposalPhaseEnd: "2026-09-15T18:00",
        votingPhaseStart: "2026-09-15T18:00",
        votingPhaseEnd: "2026-09-30T18:00",
      });
      expect(result.ok).toBe(true);
      const updated = await getRepositories().events.findById(event.id);
      expect(updated?.proposalPhaseStart?.toISOString()).toBe(
        "2026-09-01T08:00:00.000Z"
      );
      expect(updated?.proposalPhaseEnd?.toISOString()).toBe(
        "2026-09-15T18:00:00.000Z"
      );
      expect(updated?.votingPhaseStart?.toISOString()).toBe(
        "2026-09-15T18:00:00.000Z"
      );
      expect(updated?.votingPhaseEnd?.toISOString()).toBe(
        "2026-09-30T18:00:00.000Z"
      );
    });

    it("clears phase dates when empty strings provided", async () => {
      const event = await createEvent({
        proposalPhaseStart: new Date("2026-09-01T08:00:00Z"),
        proposalPhaseEnd: new Date("2026-09-15T18:00:00Z"),
      });
      const result = await updateEventPhasesAction({
        id: event.id,
        expectedVersion: event.version,
        proposalPhaseStart: "",
        proposalPhaseEnd: "",
      });
      expect(result.ok).toBe(true);
      const updated = await getRepositories().events.findById(event.id);
      expect(updated?.proposalPhaseStart).toBeUndefined();
      expect(updated?.proposalPhaseEnd).toBeUndefined();
    });

    it("rejects without admin cookie", async () => {
      logoutAdmin();
      const event = await createEvent();
      const result = await updateEventPhasesAction({
        id: event.id,
        expectedVersion: event.version,
      });
      expect(!result.ok && result.error).toBe("Unauthorized");
    });

    it("errors for unknown id", async () => {
      const result = await updateEventPhasesAction({
        id: "no-such-id",
        expectedVersion: 1,
      });
      expect(!result.ok && result.error).toBe("Event not found");
    });
  });
});
