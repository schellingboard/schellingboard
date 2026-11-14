import {
  cleanup,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { adminEventCalls } from "../../commands/admin-events";
import { fakeApi, type FakeCall, problem } from "../../commands/fake-api";
import type { AdminEvent } from "../../queries/admin-events";
import { NoticeProvider } from "../../ui/notices";
import { EventConfigTab } from "./event-config";
import { AdminEventLayout } from "./event-layout";

afterEach(cleanup);

const event = (extra: Partial<AdminEvent> = {}) =>
  ({
    id: "e1",
    slug: "con",
    name: "Con",
    description: "About",
    website: "",
    proposalHelp: "",
    timezone: "Europe/Berlin",
    maxSessionDuration: 60,
    breakMinutes: 10,
    breakPlacement: "before",
    slotIncrementMinutes: 30,
    rsvpCapacityHardLimit: false,
    icon: null,
    proposalPhaseStart: "2030-05-01T08:00:00.000Z",
    proposalPhaseEnd: null,
    votingPhaseStart: null,
    votingPhaseEnd: null,
    schedulingPhaseStart: null,
    schedulingPhaseEnd: null,
    version: 3,
    ...extra,
  }) as AdminEvent;

const versionConflict = () =>
  Response.json(
    {
      type: "about:blank",
      title: "conflict",
      status: 409,
      code: "event.versionConflict",
    },
    { status: 409, headers: { "content-type": "application/problem+json" } }
  );

const setup = (
  handler: (call: FakeCall) => Response = () => Response.json(event()),
  ev = event(),
  {
    days = [],
    sessions = [],
  }: Partial<
    Pick<Parameters<typeof EventConfigTab>[0], "days" | "sessions">
  > = {},
  deletion?: () => Response
) => {
  const calls: FakeCall[] = [];
  const { api } = fakeApi((call) => {
    if (call.method === "GET" && call.path.endsWith("/deletion") && deletion)
      return deletion();
    if (call.method === "GET" && call.path.endsWith("/deletion"))
      return Response.json({
        days: 2,
        sessions: 5,
        proposals: 3,
        members: 4,
        membersDeleted: 3,
        locationsDeleted: 1,
      });
    if (call.method === "GET")
      return Response.json({
        ...event(),
        linkToken: "aa11",
        kioskToken: "bb22",
      });
    calls.push(call);
    return handler(call);
  });
  const onChanged = vi.fn();
  const onDeleted = vi.fn();
  render(
    <NoticeProvider>
      <EventConfigTab
        event={ev}
        days={days}
        moments={[]}
        points={[]}
        sessions={sessions}
        onPointsChanged={vi.fn()}
        calls={adminEventCalls(api)}
        onChanged={onChanged}
        onDeleted={onDeleted}
      />
    </NoticeProvider>
  );
  return { calls, onChanged, onDeleted };
};

describe("the admin event layout", { tags: ["015-US2"] }, () => {
  it("shows the name, a back link and the section tabs with the current one marked", () => {
    render(
      <AdminEventLayout
        status="ready"
        event={event()}
        currentPath="/admin/events/e1/guests"
      >
        <p>body</p>
      </AdminEventLayout>
    );

    expect(screen.getByRole("heading", { name: "Con" })).toBeTruthy();
    expect(
      screen.getByRole("link", { name: /Events/ }).getAttribute("href")
    ).toBe("/admin/events");
    const tabs = within(
      screen.getByRole("navigation", { name: "Event sections" })
    ).getAllByRole("link");
    expect([...tabs].map((a) => a.textContent)).toEqual([
      "Config",
      "Guests",
      "Locations",
      "Proposals",
      "Sessions",
    ]);
    expect(
      screen.getByRole("link", { name: "Statistics" }).getAttribute("href")
    ).toBe("/admin/statistics/e1");
    expect(tabs[1].getAttribute("href")).toBe("/admin/events/e1/guests");
    expect(
      [...tabs].filter((a) => a.getAttribute("aria-current") === "page")
    ).toEqual([tabs[1]]);
    expect(screen.getByText("body")).toBeTruthy();
  });

  it("marks Config only on the event's own address", () => {
    render(
      <AdminEventLayout
        status="ready"
        event={event()}
        currentPath="/admin/events/e1"
      >
        <p>body</p>
      </AdminEventLayout>
    );

    expect(
      screen.getByRole("link", { name: "Config" }).getAttribute("aria-current")
    ).toBe("page");
  });

  it("says when the event is missing", () => {
    render(
      <AdminEventLayout status="error" currentPath="/admin/events/x">
        <p>body</p>
      </AdminEventLayout>
    );

    expect(screen.getByRole("alert").textContent).toContain("Could not load");
    expect(screen.queryByText("body")).toBeNull();
  });
});

describe("the event details form", { tags: ["015-US2"] }, () => {
  it("saves the edited fields with the version they were made from", async () => {
    const user = userEvent.setup();
    const { calls, onChanged } = setup();

    await user.clear(screen.getByLabelText(/^Name/));
    await user.type(screen.getByLabelText(/^Name/), "Con 2");
    await user.clear(screen.getByLabelText(/^Break between sessions/));
    await user.type(screen.getByLabelText(/^Break between sessions/), "5");
    await user.selectOptions(
      screen.getByLabelText("Schedule increment (min)"),
      "15"
    );
    await user.click(screen.getByRole("button", { name: "Save changes" }));

    await waitFor(() => expect(onChanged).toHaveBeenCalled());
    expect(calls[0].method).toBe("PUT");
    expect(calls[0].path).toBe("/api/v1/admin/events/e1");
    expect(calls[0].body).toEqual({
      name: "Con 2",
      description: "About",
      website: "",
      proposalHelp: "",
      timezone: "Europe/Berlin",
      maxSessionDuration: 60,
      breakMinutes: 5,
      breakPlacement: "before",
      slotIncrementMinutes: 15,
      rsvpCapacityHardLimit: false,
      icon: null,
      expectedVersion: 3,
    });
    expect(await screen.findByText("Saved!")).toBeTruthy();
  });

  it(
    "moves the breaks after the sessions",
    { tags: ["015-US10"] },
    async () => {
      const user = userEvent.setup();
      const { calls } = setup();

      await user.selectOptions(
        screen.getByLabelText("Break placement"),
        "after"
      );
      await user.click(screen.getByRole("button", { name: "Save changes" }));

      await waitFor(() => expect(calls).toHaveLength(1));
      expect(calls[0].body).toMatchObject({ breakPlacement: "after" });
    }
  );

  it(
    "warns that sessions booked with the old break keep their times",
    { tags: ["015-US10"] },
    async () => {
      const user = userEvent.setup();
      const day = {
        id: "d1",
        eventId: "e1",
        version: 1,
        start: "2030-06-01T08:00:00.000Z",
        end: "2030-06-01T16:00:00.000Z",
        startBookings: "2030-06-01T08:00:00.000Z",
        endBookings: "2030-06-01T16:00:00.000Z",
      };
      const session = (
        startTime: string,
        endTime: string,
        blocker = false
      ) => ({
        title: "S",
        startTime,
        endTime,
        blocker,
      });
      setup(undefined, event(), {
        days: [day],
        sessions: [
          session("2030-06-01T08:10:00.000Z", "2030-06-01T09:00:00.000Z"),
          session("2030-06-01T09:10:00.000Z", "2030-06-01T09:30:00.000Z"),
          session("2030-06-01T08:10:00.000Z", "2030-06-01T09:00:00.000Z", true),
          session("2030-06-01T10:00:00.000Z", "2030-06-01T11:00:00.000Z"),
        ],
      });
      expect(screen.queryByText(/keep their times/)).toBeNull();

      await user.selectOptions(
        screen.getByLabelText("Break placement"),
        "after"
      );
      expect(screen.getByText(/2 sessions keep their times/)).toBeTruthy();

      await user.selectOptions(
        screen.getByLabelText("Break placement"),
        "before"
      );
      await user.clear(screen.getByLabelText(/Break between sessions/));
      await user.type(screen.getByLabelText(/Break between sessions/), "5");
      expect(screen.getByText(/2 sessions keep their times/)).toBeTruthy();
    }
  );

  it(
    "does not warn when the break does not change where sessions fall",
    { tags: ["015-US10"] },
    async () => {
      const user = userEvent.setup();
      setup(undefined, event({ breakMinutes: 0 }), {
        days: [
          {
            id: "d1",
            eventId: "e1",
            version: 1,
            start: "2030-06-01T08:00:00.000Z",
            end: "2030-06-01T16:00:00.000Z",
            startBookings: "2030-06-01T08:00:00.000Z",
            endBookings: "2030-06-01T16:00:00.000Z",
          },
        ],
        sessions: [
          {
            title: "S",
            startTime: "2030-06-01T08:00:00.000Z",
            endTime: "2030-06-01T09:00:00.000Z",
            blocker: false,
          },
        ],
      });

      await user.selectOptions(
        screen.getByLabelText("Break placement"),
        "after"
      );
      expect(screen.queryByText(/keep(s)? (their|its) time/)).toBeNull();
    }
  );

  it(
    "starts from the default help text, saves a changed one, and resets it",
    { tags: ["015-US8"] },
    async () => {
      const user = userEvent.setup();
      const { calls } = setup();
      const help = screen.getByLabelText("Help for proposers");
      expect((help as HTMLTextAreaElement).value).toContain(
        "explain in 20 minutes"
      );

      await user.clear(help);
      await user.type(help, "Ask Sam");
      await user.click(screen.getByRole("button", { name: "Save changes" }));
      await waitFor(() => expect(calls).toHaveLength(1));
      expect(calls[0].body).toMatchObject({ proposalHelp: "Ask Sam" });

      await user.click(
        screen.getByRole("button", { name: "Reset to default" })
      );
      expect((help as HTMLTextAreaElement).value).toContain(
        "explain in 20 minutes"
      );

      await user.click(screen.getByRole("button", { name: "Save changes" }));
      await waitFor(() => expect(calls).toHaveLength(2));
      expect(calls[1].body).toMatchObject({ proposalHelp: "" });
    }
  );

  it("picks and clears the icon", async () => {
    const user = userEvent.setup();
    const { calls } = setup();

    await user.click(screen.getByRole("radio", { name: "Rocket Launch" }));
    await user.click(screen.getByRole("button", { name: "Save changes" }));
    await waitFor(() => expect(calls).toHaveLength(1));
    expect(calls[0].body).toMatchObject({ icon: "RocketLaunchIcon" });

    await user.click(screen.getByRole("radio", { name: "No icon" }));
    await user.click(screen.getByRole("button", { name: "Save changes" }));
    await waitFor(() => expect(calls).toHaveLength(2));
    expect(calls[1].body).toMatchObject({ icon: null });
  });

  it("draws every icon option as the icon alone, named only for assistive tech", () => {
    setup();
    const options = screen.getAllByRole("radio");
    expect(options.every((o) => o.querySelector("svg"))).toBe(true);
    expect(options.map((o) => o.textContent)).toEqual(options.map(() => ""));
    expect(screen.getByRole("radio", { name: "Rocket Launch" })).toBeTruthy();
  });

  it("shows the server's reason next to the name", async () => {
    const user = userEvent.setup();
    const message = 'An event with the URL "Con" already exists';
    const { onChanged } = setup(() =>
      Response.json(
        {
          type: "about:blank",
          title: "conflict",
          status: 409,
          code: "event.slugTaken",
          errors: [{ path: "name", message }],
        },
        { status: 409, headers: { "content-type": "application/problem+json" } }
      )
    );

    await user.click(screen.getByRole("button", { name: "Save changes" }));

    expect(await screen.findAllByText(message)).not.toHaveLength(0);
    expect(onChanged).not.toHaveBeenCalled();
    expect(screen.queryByText("Saved!")).toBeNull();
  });

  it("tells that someone else changed the event, and reloads it", async () => {
    const user = userEvent.setup();
    const { onChanged } = setup(versionConflict);

    await user.clear(screen.getByLabelText(/^Name/));
    await user.type(screen.getByLabelText(/^Name/), "Con 2");
    await user.click(screen.getByRole("button", { name: "Save changes" }));

    expect(
      await screen.findByText(/Someone changed this event while you edited it/)
    ).toBeTruthy();
    expect(onChanged).toHaveBeenCalled();
    expect(screen.getByLabelText<HTMLInputElement>(/^Name/).value).toBe(
      "Con 2"
    );
  });
});

describe("the access settings", { tags: ["023-US1"] }, () => {
  it("states who can see what, and the effect of a change before it is saved", async () => {
    setup(undefined, event({ readAccess: "public", identityMode: "verified" }));
    expect(
      screen.getByText("Anyone can see the schedule, sessions and proposals.")
    ).toBeTruthy();
    expect(screen.queryByRole("note")).toBeNull();

    await userEvent.selectOptions(
      screen.getByLabelText("Who can read"),
      "link"
    );

    expect(
      within(screen.getByRole("note")).getByText(
        "Everyone without the event link loses access."
      )
    ).toBeTruthy();
    expect(
      screen.getByText(
        "Only people who opened the event link can see the schedule, sessions and proposals."
      )
    ).toBeTruthy();
  });

  it("offers only allowed pairs: participants turns identity to verified", async () => {
    const { calls } = setup(
      undefined,
      event({ readAccess: "link", identityMode: "open" })
    );

    await userEvent.selectOptions(
      screen.getByLabelText("Who can read"),
      "participants"
    );

    const identity = screen.getByLabelText<HTMLSelectElement>("Identity");
    expect(identity.value).toBe("verified");
    expect([...identity.options].map((o) => o.value)).toEqual(["verified"]);
    await userEvent.click(screen.getByRole("button", { name: "Save changes" }));
    await waitFor(() => expect(calls).toHaveLength(1));
    expect(calls[0].body).toMatchObject({
      readAccess: "participants",
      identityMode: "verified",
    });
  });

  it("shows and copies the event link, and the kiosk link", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });
    setup(undefined, event({ readAccess: "link", identityMode: "verified" }));

    const link = await screen.findByLabelText<HTMLInputElement>("Event link");
    expect(link.value).toBe(`${window.location.origin}/e/aa11`);
    expect(screen.getByLabelText<HTMLInputElement>("Kiosk link").value).toBe(
      `${window.location.origin}/e/bb22`
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Copy Event link" })
    );
    expect(writeText).toHaveBeenCalledWith(link.value);
  });

  it("shows no event link on a public event", async () => {
    setup(undefined, event({ readAccess: "public", identityMode: "verified" }));

    await screen.findByLabelText("Kiosk link");
    expect(screen.queryByLabelText("Event link")).toBeNull();
  });

  it("replaces the event link after one confirmation", async () => {
    const { calls, onChanged } = setup(
      () =>
        Response.json({ ...event(), linkToken: "cc33", kioskToken: "bb22" }),
      event({ readAccess: "link", identityMode: "verified" })
    );
    await screen.findByLabelText("Event link");

    await userEvent.click(
      screen.getByRole("button", { name: "Replace Event link" })
    );
    expect(calls).toHaveLength(0);
    const dialog = screen.getByRole("dialog");
    expect(
      within(dialog).getByText(
        /Everyone who has the old event link loses access/
      )
    ).toBeTruthy();
    await userEvent.click(
      within(dialog).getByRole("button", { name: "Replace link" })
    );

    await waitFor(() => expect(calls).toHaveLength(1));
    expect(calls[0].path).toBe("/api/v1/admin/events/e1/rotate-link");
    expect(calls[0].body).toEqual({ kind: "link" });
    await waitFor(() => expect(onChanged).toHaveBeenCalledTimes(1));
    await waitFor(() =>
      expect(screen.getByLabelText<HTMLInputElement>("Event link").value).toBe(
        `${window.location.origin}/e/cc33`
      )
    );
  });
});

describe("replacing a link", { tags: ["023-US1"] }, () => {
  it("lets the next save send the event's new version", async () => {
    const { api, calls } = (() => {
      const sent: FakeCall[] = [];
      const fake = fakeApi((call) => {
        if (call.method === "GET")
          return Response.json({ ...event(), linkToken: "a", kioskToken: "b" });
        sent.push(call);
        return Response.json({ ...event(), version: 4 });
      });
      return { api: fake.api, calls: sent };
    })();
    const base = event({ readAccess: "link", identityMode: "verified" });
    const Page = () => {
      const [current, setCurrent] = useState(base);
      return (
        <NoticeProvider>
          <EventConfigTab
            event={current}
            days={[]}
            moments={[]}
            points={[]}
            sessions={[]}
            onPointsChanged={vi.fn()}
            calls={adminEventCalls(api)}
            onChanged={() => setCurrent({ ...current, version: 4 })}
            onDeleted={vi.fn()}
          />
        </NoticeProvider>
      );
    };
    render(<Page />);
    await screen.findByLabelText("Event link");

    await userEvent.click(
      screen.getByRole("button", { name: "Replace Event link" })
    );
    await userEvent.click(
      within(screen.getByRole("dialog")).getByRole("button", {
        name: "Replace link",
      })
    );
    await waitFor(() => expect(calls).toHaveLength(1));
    await userEvent.click(screen.getByRole("button", { name: "Save changes" }));

    await waitFor(() => expect(calls).toHaveLength(2));
    expect(calls[1].body).toMatchObject({ expectedVersion: 4 });
  });

  it("says when the links could not be loaded", async () => {
    const { api } = fakeApi(() => problem(500, "server.error"));
    render(
      <NoticeProvider>
        <EventConfigTab
          event={event({ readAccess: "link" })}
          days={[]}
          moments={[]}
          points={[]}
          sessions={[]}
          onPointsChanged={vi.fn()}
          calls={adminEventCalls(api)}
          onChanged={vi.fn()}
          onDeleted={vi.fn()}
        />
      </NoticeProvider>
    );
    expect(await screen.findByText("Could not load the links.")).toBeTruthy();
  });
});

describe("the phases form", { tags: ["015-US2"] }, () => {
  it("shows the phase times in the event's zone and saves them as instants", async () => {
    const user = userEvent.setup();
    const { calls, onChanged } = setup();

    const start = screen.getAllByLabelText("Start")[0] as HTMLInputElement;
    expect(start.value).toBe("2030-05-01T10:00");
    await user.clear(screen.getAllByLabelText("End")[1]);
    await user.type(screen.getAllByLabelText("End")[1], "2030-05-02T12:00");
    await user.click(screen.getByRole("button", { name: "Save phases" }));

    await waitFor(() => expect(onChanged).toHaveBeenCalled());
    expect(calls[0].path).toBe("/api/v1/admin/events/e1/phases");
    expect(calls[0].body).toEqual({
      proposalPhaseStart: "2030-05-01T08:00:00.000Z",
      proposalPhaseEnd: null,
      votingPhaseStart: null,
      votingPhaseEnd: "2030-05-02T10:00:00.000Z",
      schedulingPhaseStart: null,
      schedulingPhaseEnd: null,
      expectedVersion: 3,
    });
    expect(await screen.findByText("Saved!")).toBeTruthy();
  });

  it("sends null for a field that was cleared", async () => {
    const user = userEvent.setup();
    const { calls } = setup();

    await user.clear(screen.getAllByLabelText("Start")[0]);
    await user.click(screen.getByRole("button", { name: "Save phases" }));

    await waitFor(() => expect(calls).toHaveLength(1));
    expect(calls[0].body).toMatchObject({ proposalPhaseStart: null });
  });

  it("shows a refusal and does not reload", async () => {
    const user = userEvent.setup();
    const { onChanged } = setup(() => problem(400, "invalid"));

    await user.click(screen.getByRole("button", { name: "Save phases" }));

    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(onChanged).not.toHaveBeenCalled();
  });
});

describe("two sections saved in a row", { tags: ["015-US2"] }, () => {
  it("sends the first save's version before the event is reloaded", async () => {
    const user = userEvent.setup();
    const { calls } = setup(() =>
      Response.json(event({ name: "Con 2", version: 3 + calls.length }))
    );

    await user.type(screen.getByLabelText(/^Name/), " 2");
    await user.click(screen.getByRole("button", { name: "Save changes" }));
    await screen.findByText("Saved!");
    await user.clear(screen.getAllByLabelText("Start")[0]);
    await user.click(screen.getByRole("button", { name: "Save phases" }));

    await waitFor(() => expect(calls).toHaveLength(2));
    expect(calls[1].body).toMatchObject({ expectedVersion: 4 });
  });

  it("sends a replaced link's version before the event is reloaded", async () => {
    const user = userEvent.setup();
    const { calls } = setup(() =>
      Response.json({
        ...event({ version: 3 + calls.length }),
        linkToken: "aa11",
        kioskToken: "cc33",
      })
    );

    await user.click(
      await screen.findByRole("button", { name: "Replace Kiosk link" })
    );
    await user.click(
      within(screen.getByRole("dialog")).getByRole("button", {
        name: "Replace link",
      })
    );
    await waitFor(() => expect(calls).toHaveLength(1));
    await user.click(screen.getByRole("button", { name: "Save changes" }));

    await waitFor(() => expect(calls).toHaveLength(2));
    expect(calls[1].body).toMatchObject({ expectedVersion: 4 });
  });
});

describe("the danger zone", { tags: ["015-US2"] }, () => {
  it("deletes only once the event's name is typed", async () => {
    const user = userEvent.setup();
    const { calls, onDeleted } = setup(
      () => new Response(null, { status: 204 })
    );

    await user.click(screen.getByRole("button", { name: "Delete event" }));
    const confirm = screen.getByRole("button", { name: "Confirm delete" });
    expect((confirm as HTMLButtonElement).disabled).toBe(true);
    await user.type(
      screen.getByLabelText("Type the event name to confirm"),
      "Con"
    );
    await user.click(confirm);

    await waitFor(() => expect(onDeleted).toHaveBeenCalled());
    expect(calls[0].method).toBe("DELETE");
    expect(calls[0].path).toBe("/api/v1/admin/events/e1?keepLocations=true");
  });

  it("counts what goes, and deletes the locations only when they are not kept", async () => {
    const user = userEvent.setup();
    const { calls, onDeleted } = setup(
      () => new Response(null, { status: 204 })
    );

    await user.click(screen.getByRole("button", { name: "Delete event" }));
    expect(await screen.findByText(/5 sessions/)).toBeTruthy();
    expect(screen.getByText(/3 of 4 members/)).toBeTruthy();
    const keep = screen.getByRole("checkbox", { name: "Keep locations" });
    expect((keep as HTMLInputElement).checked).toBe(true);
    await user.click(keep);
    await user.type(
      screen.getByLabelText("Type the event name to confirm"),
      "Con"
    );
    await user.click(screen.getByRole("button", { name: "Confirm delete" }));

    await waitFor(() => expect(onDeleted).toHaveBeenCalled());
    expect(calls[0].path).toBe("/api/v1/admin/events/e1?keepLocations=false");
  });

  it("says so when the counts cannot be loaded", async () => {
    const user = userEvent.setup();
    setup(undefined, undefined, {}, () => problem(500, "server.error"));

    await user.click(screen.getByRole("button", { name: "Delete event" }));

    expect((await screen.findByRole("alert")).textContent).toMatch(
      /could not count/i
    );
  });

  it("can be cancelled and shows why a delete was refused", async () => {
    const user = userEvent.setup();
    const { onDeleted } = setup(() => problem(404, "event.notFound"));

    await user.click(screen.getByRole("button", { name: "Delete event" }));
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(
      screen.queryByLabelText("Type the event name to confirm")
    ).toBeNull();

    await user.click(screen.getByRole("button", { name: "Delete event" }));
    await user.type(
      screen.getByLabelText("Type the event name to confirm"),
      "Con"
    );
    await user.click(screen.getByRole("button", { name: "Confirm delete" }));

    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(onDeleted).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Cancel" }));
    await user.click(screen.getByRole("button", { name: "Delete event" }));
    expect(screen.queryByRole("alert")).toBeNull();
  });
});
