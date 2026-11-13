import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useCallback, useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { fakeApi } from "../../commands/fake-api";
import { meetingRequestCalls } from "../../commands/meeting-request";
import type { DirectoryEntry } from "../../queries/directory";
import { createProfileActivityQuery } from "../../queries/profile-activity";
import { comment, fakeComments } from "../comments/comments-test-support";
import { cardsFrom, everyoneIn } from "./directory-model";
import { profileLinks } from "./links";
import { ProfilePanel, type ProfilePanelProps } from "./profile-panel";

afterEach(cleanup);

const entry = (
  name: string,
  patch: Partial<DirectoryEntry> = {}
): DirectoryEntry => ({
  id: name.toLowerCase(),
  name,
  aboutMe: null,
  avatarUrl: null,
  pronouns: null,
  basedIn: null,
  prompts: null,
  languages: null,
  contacts: null,
  profileUpdatedAt: null,
  version: 1,
  isHost: false,
  labels: [],
  openToMeetings: false,
  authProtected: false,
  ...patch,
});

const cards = cardsFrom(
  [
    entry("Al", {
      aboutMe:
        "**Bold** and [my site](https://example.com)\n\n<script>x</script>",
      pronouns: "she/her",
      basedIn: "Oslo",
      languages: ["Norwegian", "English"],
      prompts: [
        { prompt: "Zebra question", answer: "Stripes" },
        { prompt: "Offering", answer: "Bees\n- Honey\n- Wax" },
      ],
      contacts: [
        { type: "email", value: "al@example.com" },
        { type: "other", label: "Fediverse", value: "@al" },
      ],
      isHost: true,
      labels: [
        {
          id: "l1",
          eventId: "e1",
          eventName: "Camp",
          name: "Volunteer",
          description: "Helps on site",
          color: "green",
        },
      ],
    }),
    entry("Bo"),
    entry("Cy"),
  ],
  new Date("2026-05-10T10:00:00Z")
);

const activity = {
  hosting: [{ id: "s1", title: "Hosted talk", eventSlug: "Camp" }],
  proposals: [{ id: "p1", title: "Proposed talk", eventSlug: "Camp" }],
};
const requests = meetingRequestCalls(fakeApi(() => Response.json({})).api);
const NO_OPTIONS: unknown[] = [];
const option = {
  eventId: "e1",
  eventName: "Camp",
  meetingPoints: [],
  lengths: [],
};

function Harness(
  props: Partial<ProfilePanelProps> & {
    start?: string;
    options?: unknown[];
    nudges?: unknown[];
  }
) {
  const {
    start = "al",
    options = NO_OPTIONS,
    nudges = NO_OPTIONS,
    ...rest
  } = props;
  const [guestId, setGuestId] = useState(start);
  const make = useCallback(
    (id: string) => {
      const { api } = fakeApi(({ path }) =>
        Response.json(
          path.endsWith("/activity")
            ? id === "al" || id === "cy"
              ? activity
              : { hosting: [], proposals: [] }
            : { options, nudges }
        )
      );
      return createProfileActivityQuery({ api, slug: "conf", guestId: id });
    },
    [options, nudges]
  );
  return (
    <ProfilePanel
      guestId={guestId}
      matches={cards}
      everyone={everyoneIn(cards)}
      viewerId="cy"
      status="ready"
      links={profileLinks("conf")}
      activity={make}
      onOpen={setGuestId}
      onClose={() => {}}
      meetingRequests={requests}
      comments={() =>
        fakeComments([comment("c1", { author: { id: "bo", name: "Bo" } })])
      }
      setHash={() => {}}
      {...rest}
    />
  );
}

const dialog = () => screen.getByRole("dialog");

describe("the profile panel", () => {
  it("shows the details of the profile", { tags: ["011-US1"] }, () => {
    render(<Harness />);
    const d = within(dialog());

    expect(d.getByRole("heading", { name: "Al" })).toBeTruthy();
    expect(d.getByText("she/her")).toBeTruthy();
    expect(d.getByText("Session host")).toBeTruthy();
    expect(d.getByText("Volunteer")).toBeTruthy();
    expect(d.getByText("Based in Oslo")).toBeTruthy();
    expect(d.getByText("Norwegian")).toBeTruthy();
    expect(d.getByText("Bold").tagName).toBe("STRONG");
    expect(d.getByRole("link", { name: "my site" }).getAttribute("href")).toBe(
      "https://example.com"
    );
    expect(d.getByText("<script>x</script>")).toBeTruthy();
    expect(d.getByText("Fediverse:")).toBeTruthy();
    expect(d.getByText("Email:")).toBeTruthy();
  });

  it("shows a prompt answer's list as a list", { tags: ["011-US1"] }, () => {
    render(<Harness />);

    const items = within(dialog()).getAllByRole("listitem");
    expect(items.map((i) => i.textContent)).toEqual(
      expect.arrayContaining(["Honey", "Wax"])
    );
  });

  it(
    "puts the core prompts first, in their order",
    { tags: ["011-US1"] },
    () => {
      render(<Harness />);

      const headings = within(dialog())
        .getAllByRole("heading", { level: 2 })
        .map((h) => h.textContent);
      expect(headings.indexOf("Offering")).toBeLessThan(
        headings.indexOf("Zebra question")
      );
    }
  );

  it(
    "lists what they host and propose once it arrives, linking to each",
    { tags: ["011-US1"] },
    async () => {
      render(<Harness />);

      const talk = await screen.findByRole("link", { name: "Hosted talk" });
      expect(talk.getAttribute("href")).toBe("/Camp/sessions/s1");
      expect(
        screen.getByRole("link", { name: "Proposed talk" }).getAttribute("href")
      ).toBe("/Camp/proposals/p1");
    }
  );

  it(
    "offers a 1-on-1 for each event it could be booked at, to someone else only",
    { tags: ["012-US3"] },
    async () => {
      render(
        <Harness
          options={[option, { ...option, eventId: "e2", eventName: "Fest" }]}
        />
      );

      await userEvent.click(
        await screen.findByRole("button", { name: "Schedule a 1-on-1 at Fest" })
      );

      const request = screen.getByRole("dialog", { name: "1-on-1 with Al" });
      expect(within(request).getByText("Fest")).toBeTruthy();
      await userEvent.keyboard("{Escape}");
      expect(
        screen.queryByRole("dialog", { name: "1-on-1 with Al" })
      ).toBeNull();
      expect(screen.getByRole("dialog", { name: "Al" })).toBeTruthy();
      cleanup();
      render(<Harness start="cy" options={[option]} />);
      await screen.findByRole("link", { name: "Hosted talk" });
      expect(
        screen.queryByRole("button", { name: /Schedule a 1-on-1/ })
      ).toBeNull();
      expect(
        screen.getByRole("link", { name: "Edit profile" }).getAttribute("href")
      ).toBe("/guests/edit");
    }
  );

  it(
    "lets the viewer ask someone who has not opened up to do so",
    { tags: ["012-US7"] },
    async () => {
      const { api, calls } = fakeApi(() => new Response(null, { status: 204 }));
      const nudge = { eventId: "e1", eventName: "Camp", state: "canAsk" };
      render(
        <Harness nudges={[nudge]} meetingRequests={meetingRequestCalls(api)} />
      );

      await userEvent.click(
        await screen.findByRole("button", { name: "Ask them to open up" })
      );

      const asked = await screen.findByRole("button", { name: "Asked" });
      expect((asked as HTMLButtonElement).disabled).toBe(true);
      expect(calls[0]).toMatchObject({
        method: "POST",
        path: "/api/v1/guests/al/open-up-requests",
        body: { eventId: "e1" },
      });
    }
  );

  it(
    "shows Asked at once for someone the viewer already asked",
    { tags: ["012-US7"] },
    async () => {
      const nudge = { eventId: "e1", eventName: "Camp", state: "asked" };
      render(<Harness nudges={[nudge]} />);

      const asked = await screen.findByRole("button", { name: "Asked" });
      expect((asked as HTMLButtonElement).disabled).toBe(true);
    }
  );

  it(
    "names the position, and walks the list with Prev and Next and the arrow keys",
    { tags: ["011-US4"] },
    async () => {
      render(<Harness />);
      expect(screen.getByText("1 of 3 attendees")).toBeTruthy();
      const prev = screen.getByRole("button", { name: "Previous attendee" });
      expect((prev as HTMLButtonElement).disabled).toBe(true);

      await userEvent.click(
        screen.getByRole("button", { name: "Next attendee" })
      );
      expect(screen.getByRole("dialog", { name: "Bo" })).toBeTruthy();
      expect(screen.getByText("2 of 3 attendees")).toBeTruthy();

      await userEvent.keyboard("{ArrowRight}");
      expect(screen.getByRole("dialog", { name: "Cy" })).toBeTruthy();
      expect(
        screen.getByRole<HTMLButtonElement>("button", { name: "Next attendee" })
          .disabled
      ).toBe(true);
      await userEvent.keyboard("{ArrowLeft}");
      expect(screen.getByRole("dialog", { name: "Bo" })).toBeTruthy();
    }
  );

  it(
    "offers no Prev and Next without a directory behind it",
    { tags: ["011-US4"] },
    () => {
      render(<Harness matches={null} />);

      const title = within(dialog()).getByRole("heading", {
        level: 2,
        name: "Al",
      });
      expect(title.querySelector("[title='Al']")).toBeTruthy();
      expect(
        screen.queryByRole("button", { name: "Next attendee" })
      ).toBeNull();
      expect(screen.queryByText(/of 3 attendees/)).toBeNull();
    }
  );

  it(
    "walks everyone for a profile the list behind does not show",
    { tags: ["011-US4"] },
    () => {
      render(<Harness matches={[cards[1]]} start="cy" />);

      expect(screen.getByText("3 of 3 attendees")).toBeTruthy();
    }
  );

  it(
    "says so when the person is no longer listed",
    { tags: ["011-US4"] },
    () => {
      render(<Harness start="nobody" />);

      expect(screen.getByText("This person is no longer listed.")).toBeTruthy();
    }
  );

  it(
    "does not claim the person is gone when the list could not load",
    { tags: ["011-US4"] },
    () => {
      render(<Harness start="nobody" status="error" />);

      expect(screen.queryByText("This person is no longer listed.")).toBeNull();
      expect(
        screen.getByText("Could not load the attendee list.")
      ).toBeTruthy();
    }
  );

  it(
    "shows no false error while the directory is still loading",
    { tags: ["011-US4"] },
    () => {
      render(<Harness start="nobody" status="loading" />);

      expect(screen.queryByText("This person is no longer listed.")).toBeNull();
      expect(
        screen.getByRole("status", { name: "Loading profile" })
      ).toBeTruthy();
    }
  );

  it(
    "closes with the button and Escape, Escape first shrinking an enlarged photo",
    { tags: ["011-US4", "011-US5"] },
    async () => {
      let closed = 0;
      const withPhoto = cardsFrom(
        [entry("Al", { avatarUrl: "/a.png" })],
        new Date("2026-05-10T10:00:00Z")
      );
      render(
        <Harness
          matches={withPhoto}
          everyone={withPhoto}
          onClose={() => closed++}
        />
      );

      await userEvent.click(
        screen.getByRole("button", { name: "Enlarge photo of Al" })
      );
      await userEvent.keyboard("{Escape}");
      expect(closed).toBe(0);
      expect(
        screen.getByRole("button", { name: "Enlarge photo of Al" })
      ).toBeTruthy();

      await userEvent.keyboard("{Escape}");
      await userEvent.click(screen.getByRole("button", { name: "Close" }));
      expect(closed).toBe(2);
    }
  );

  it(
    "asks before Escape or Close discards a typed comment",
    { tags: ["010-US7"] },
    async () => {
      let closed = 0;
      render(<Harness onClose={() => closed++} />);
      await userEvent.type(
        await screen.findByPlaceholderText("Add a comment"),
        "draft"
      );

      await userEvent.keyboard("{Escape}");
      await userEvent.click(screen.getByRole("button", { name: "Close" }));

      expect(closed).toBe(0);
      await userEvent.click(screen.getByRole("button", { name: "Discard" }));
      expect(closed).toBe(1);
    }
  );

  it(
    "leaves the arrow keys to a field being typed in",
    { tags: ["011-US4"] },
    () => {
      render(
        <>
          <input aria-label="Typing" />
          <Harness />
        </>
      );

      fireEvent.keyDown(screen.getByLabelText("Typing"), { key: "ArrowRight" });

      expect(screen.getByText("1 of 3 attendees")).toBeTruthy();
    }
  );

  it("reads on with a swipe", { tags: ["011-US4"] }, async () => {
    Object.defineProperty(HTMLElement.prototype, "clientWidth", {
      configurable: true,
      get: () => 400,
    });
    render(<Harness />);
    const viewport = dialog().querySelector(".touch-pan-y")!;
    const touch = (type: string, x: number) => {
      const event = new Event(type, { bubbles: true, cancelable: true });
      Object.assign(event, {
        touches: type === "touchend" ? [] : [{ clientX: x, clientY: 100 }],
      });
      viewport.dispatchEvent(event);
    };

    for (const [type, x] of [
      ["touchstart", 300],
      ["touchmove", 250],
      ["touchmove", 80],
      ["touchend", 80],
    ] as const)
      act(() => touch(type, x));

    expect(await screen.findByRole("dialog", { name: "Bo" })).toBeTruthy();
    delete (HTMLElement.prototype as { clientWidth?: number }).clientWidth;
  });
});

describe("the comments on a profile", () => {
  it(
    "opens the thread of the profile being read, named, and no neighbour's",
    { tags: ["010-US3"] },
    async () => {
      const comments = vi.fn(() => fakeComments([comment("c1")]));
      render(<Harness comments={comments} />);

      expect(await within(dialog()).findByText("body of c1")).toBeTruthy();
      expect(comments).toHaveBeenCalledWith("al", "Al");
      expect(comments).toHaveBeenCalledTimes(1);

      await userEvent.click(
        screen.getByRole("button", { name: "Next attendee" })
      );
      await waitFor(() => expect(comments).toHaveBeenCalledWith("bo", "Bo"));
    }
  );

  it(
    "links an author to their own profile and a comment's time to its permalink",
    { tags: ["010-US3", "010-US5"] },
    async () => {
      const hashes: string[] = [];
      render(<Harness setHash={(h) => hashes.push(h)} />);

      const author = await within(dialog()).findByRole("link", { name: "Bo" });
      expect(author.getAttribute("href")).toBe("/conf/people/bo");
      const permalink = within(dialog())
        .getAllByRole("link")
        .find((a) => a.getAttribute("href")?.includes("#comment-c1"))!;
      expect(permalink.getAttribute("href")).toBe("/conf/people/al#comment-c1");
      await userEvent.click(permalink);
      expect(hashes).toEqual(["#comment-c1"]);
    }
  );
});
