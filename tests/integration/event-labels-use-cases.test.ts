import { beforeAll, beforeEach, describe, expect, it } from "vitest";

import { getRepositories } from "@/db/container";
import { peopleUseCases } from "@/server/composition";
import type { Actor } from "@/server/kernel/actor";
import type { Result } from "@/server/kernel/result";

import { resetTestDb, setupTestDb } from "../helpers/db";
import { createEvent, createGuest } from "../helpers/factories";

const ADMIN: Actor = { admin: true, guest: null };
const NOW = new Date("2030-01-01T00:00:00.000Z");
const NOBODY: Actor = { admin: false, guest: null };

function value<T>(result: Result<T>): T {
  if (!result.ok) throw new Error(result.error.code);
  return result.value;
}
const code = (result: Result<unknown>) =>
  result.ok ? "ok" : result.error.code;

const orga = { name: "Orga team", description: "Runs the event", color: "red" };

beforeAll(() => setupTestDb());
beforeEach(() => resetTestDb());

describe("attendee labels", { tags: ["011-US7"] }, () => {
  it("lets only an organizer manage labels", async () => {
    const event = await createEvent();
    const people = peopleUseCases();
    const label = value(
      await people.createLabel(ADMIN, { eventId: event.id, ...orga }, NOW)
    );

    expect(
      code(
        await people.createLabel(NOBODY, { eventId: event.id, ...orga }, NOW)
      )
    ).toBe("admin.required");
    expect(
      code(await people.updateLabel(NOBODY, { id: label.id, ...orga }, NOW))
    ).toBe("admin.required");
    expect(code(await people.deleteLabel(NOBODY, { id: label.id }, NOW))).toBe(
      "admin.required"
    );
    expect(code(await people.listLabels(NOBODY, { eventId: event.id }))).toBe(
      "admin.required"
    );
  });

  it("creates, lists in order, edits and deletes labels", async () => {
    const event = await createEvent();
    const people = peopleUseCases();
    const first = value(
      await people.createLabel(ADMIN, { eventId: event.id, ...orga }, NOW)
    );
    await people.createLabel(
      ADMIN,
      {
        eventId: event.id,
        name: "Volunteer",
        description: "",
        color: "green",
      },
      NOW
    );

    const edited = value(
      await people.updateLabel(
        ADMIN,
        {
          id: first.id,
          name: " Orga ",
          description: "Organizers",
          color: "blue",
        },
        NOW
      )
    );
    expect(edited).toMatchObject({
      name: "Orga",
      description: "Organizers",
      color: "blue",
    });
    expect(
      value(await people.listLabels(ADMIN, { eventId: event.id })).map(
        (l) => l.name
      )
    ).toEqual(["Orga", "Volunteer"]);

    value(await people.deleteLabel(ADMIN, { id: first.id }, NOW));
    expect(
      value(await people.listLabels(ADMIN, { eventId: event.id })).map(
        (l) => l.name
      )
    ).toEqual(["Volunteer"]);
  });

  it("refuses a missing name, an unknown colour and an unknown event", async () => {
    const event = await createEvent();
    const people = peopleUseCases();

    expect(
      code(
        await people.createLabel(
          ADMIN,
          {
            eventId: event.id,
            ...orga,
            name: "  ",
          },
          NOW
        )
      )
    ).toBe("label.nameRequired");
    expect(
      code(
        await people.createLabel(
          ADMIN,
          {
            eventId: event.id,
            ...orga,
            color: "#ff0000",
          },
          NOW
        )
      )
    ).toBe("label.colorInvalid");
    expect(
      code(await people.createLabel(ADMIN, { eventId: "nope", ...orga }, NOW))
    ).toBe("event.notFound");
    expect(
      code(await people.updateLabel(ADMIN, { id: "nope", ...orga }, NOW))
    ).toBe("label.notFound");
  });

  it("gives a guest several labels and replaces them on the next save", async () => {
    const event = await createEvent();
    const guest = await createGuest({ eventId: event.id });
    const people = peopleUseCases();
    const a = value(
      await people.createLabel(ADMIN, { eventId: event.id, ...orga }, NOW)
    );
    const b = value(
      await people.createLabel(
        ADMIN,
        {
          eventId: event.id,
          ...orga,
          name: "Volunteer",
        },
        NOW
      )
    );

    value(
      await people.setGuestLabels(
        ADMIN,
        {
          eventId: event.id,
          guestId: guest.id,
          labelIds: [a.id, b.id],
        },
        NOW
      )
    );
    const both = value(await people.listLabels(ADMIN, { eventId: event.id }));
    expect(both.map((l) => l.guestIds)).toEqual([[guest.id], [guest.id]]);

    value(
      await people.setGuestLabels(
        ADMIN,
        {
          eventId: event.id,
          guestId: guest.id,
          labelIds: [b.id],
        },
        NOW
      )
    );
    const one = value(await people.listLabels(ADMIN, { eventId: event.id }));
    expect(one.map((l) => l.guestIds)).toEqual([[], [guest.id]]);
  });

  it("labels only members of the event, with that event's labels", async () => {
    const event = await createEvent();
    const other = await createEvent();
    const member = await createGuest({ eventId: event.id });
    const stranger = await createGuest();
    const people = peopleUseCases();
    const mine = value(
      await people.createLabel(ADMIN, { eventId: event.id, ...orga }, NOW)
    );
    const theirs = value(
      await people.createLabel(ADMIN, { eventId: other.id, ...orga }, NOW)
    );

    expect(
      code(
        await people.setGuestLabels(
          ADMIN,
          {
            eventId: event.id,
            guestId: stranger.id,
            labelIds: [mine.id],
          },
          NOW
        )
      )
    ).toBe("guest.notInEvent");
    expect(
      code(
        await people.setGuestLabels(
          ADMIN,
          {
            eventId: event.id,
            guestId: member.id,
            labelIds: [theirs.id],
          },
          NOW
        )
      )
    ).toBe("label.notFound");
    expect(
      code(
        await people.setGuestLabels(
          NOBODY,
          {
            eventId: event.id,
            guestId: member.id,
            labelIds: [],
          },
          NOW
        )
      )
    ).toBe("admin.required");
  });

  it("drops labels with their event, their guest, and when the guest leaves the event", async () => {
    const event = await createEvent();
    const staying = await createGuest({ eventId: event.id });
    const leaving = await createGuest({ eventId: event.id });
    const people = peopleUseCases();
    const label = value(
      await people.createLabel(ADMIN, { eventId: event.id, ...orga }, NOW)
    );
    for (const guest of [staying, leaving])
      value(
        await people.setGuestLabels(
          ADMIN,
          {
            eventId: event.id,
            guestId: guest.id,
            labelIds: [label.id],
          },
          NOW
        )
      );

    value(
      await people.removeGuestsFromEvent(
        ADMIN,
        { eventId: event.id, guestIds: [leaving.id] },
        new Date()
      )
    );
    expect(
      value(await people.listLabels(ADMIN, { eventId: event.id }))[0].guestIds
    ).toEqual([staying.id]);

    await getRepositories().guests.delete(staying.id);
    expect(
      value(await people.listLabels(ADMIN, { eventId: event.id }))[0].guestIds
    ).toEqual([]);

    await getRepositories().events.delete(event.id);
    expect(
      await getRepositories().eventLabels.findById(label.id)
    ).toBeUndefined();
  });

  it("drops a guest's labels when editing the guest takes them out of the event", async () => {
    const event = await createEvent();
    const guest = await createGuest({ eventId: event.id });
    const people = peopleUseCases();
    const label = value(
      await people.createLabel(ADMIN, { eventId: event.id, ...orga }, NOW)
    );
    value(
      await people.setGuestLabels(
        ADMIN,
        {
          eventId: event.id,
          guestId: guest.id,
          labelIds: [label.id],
        },
        NOW
      )
    );

    const current = await getRepositories().guests.findById(guest.id);
    value(
      await people.updateGuest(
        ADMIN,
        {
          id: guest.id,
          name: current!.name,
          email: current!.info.email,
          eventIds: [],
          expectedVersion: current!.version,
        },
        new Date()
      )
    );

    expect(
      value(await people.listLabels(ADMIN, { eventId: event.id }))[0].guestIds
    ).toEqual([]);
  });
});
