import { Page } from "@playwright/test";

import { isoDay } from "../helpers/dates";
import { adminLogin } from "./helpers/admin";
import { loginAndGoto } from "./helpers/auth";
import { expect, test } from "./helpers/fixtures";
import { openAvailability } from "./helpers/meetings";
import { openNotifications } from "./helpers/notifications";
import { uniqueSuffix } from "./helpers/unique";
import { selectUser } from "./helpers/user";

const EVENT_START = isoDay(30);

const POINT_DESCRIPTION = "By the main staircase, open all day.";

/** How the picker heads that day's slots, in the en-GB browser locale. */
const DAY_HEADING = new RegExp(
  new Date(`${EVENT_START}T09:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  })
);

/**
 * Two throwaway attendees. Never the shared seeded guests: assigning those to
 * a meetings-enabled event leaves them bookable for the rest of the run, which
 * other specs then trip over -- admin.spec.ts warns about exactly this kind of
 * global guest state.
 */
// The list searches as you type; a row clicked before the results land is
// wherever the list shifts it to by the time the click arrives.
async function expectSearched(page: Page, query: string) {
  await expect
    .poll(() => new URL(page.url()).searchParams.get("q"))
    .toBe(query);
}

async function createGuests(page: Page, names: string[]) {
  await adminLogin(page);
  await page.goto("/admin/users");
  for (const name of names) {
    await page.getByLabel("Name", { exact: true }).fill(name);
    await page
      .getByLabel("Email")
      .fill(`${name.toLowerCase().replace(/[^a-z0-9]/g, "-")}@test.example`);
    await page.getByRole("button", { name: "Add user" }).click();
    // The users table is paginated, so the new row isn't on screen; the form
    // clearing itself is what says the create landed.
    await expect(page.getByLabel("Name", { exact: true })).toHaveValue("");
  }
}

/**
 * An event with meetings on, one short day, a meeting point, and the two
 * attendees — set up the way an organizer would, through the admin UI.
 */
async function meetingsEvent(page: Page, eventName: string, names: string[]) {
  await adminLogin(page);

  // The list is server-rendered, so its buttons are clickable a moment before
  // React attaches their handlers, and a click in that window is silently
  // dropped. Re-checking first keeps a retry from acting twice.
  // (helpers/user.ts hits the same hazard in the header.)
  const nameField = page.getByLabel("Name*");
  await expect(async () => {
    if (!(await nameField.isVisible())) {
      await page.getByRole("button", { name: "New event" }).click();
    }
    await expect(nameField).toBeVisible({ timeout: 2000 });
  }).toPass();

  await nameField.fill(eventName);

  const row = page.getByRole("listitem").filter({ hasText: eventName });
  await expect(async () => {
    // The form closes on success, which is what stops a retry re-submitting.
    if (await nameField.isVisible()) {
      await page.getByLabel("Identity").selectOption("open");
      await page.getByRole("button", { name: "Create event" }).click();
    }
    await expect(row).toBeVisible({ timeout: 3000 });
  }).toPass();

  await row.getByRole("link", { name: "Manage" }).click();

  const meetings = page.getByRole("form", { name: "Meetings" });
  await meetings.getByLabel("Enable meetings").check();
  await meetings.getByRole("button", { name: /add meeting point/i }).click();
  await meetings.getByLabel("Name*").fill("Coffee bar");
  await meetings.getByLabel("Description").fill(POINT_DESCRIPTION);
  await meetings.getByRole("button", { name: /add meeting point/i }).click();
  await meetings.getByRole("button", { name: "Save meetings" }).click();
  await expect(meetings.getByText("Saved!")).toBeVisible();

  // The 1-on-1s column lives on the schedule, which only exists once the
  // event is in its scheduling phase.
  const scheduling = page.getByRole("group", { name: "Scheduling phase" });
  await scheduling.getByLabel("Start").fill(`${isoDay(-1)}T00:00`);
  await scheduling.getByLabel("End").fill(`${isoDay(365)}T00:00`);
  await page.getByRole("button", { name: "Save phases" }).click();
  await expect(page.getByText("Saved!").last()).toBeVisible();

  await page.getByRole("button", { name: "Add day" }).click();
  await page.getByLabel("Start*").last().fill(`${EVENT_START}T09:00`);
  await page.getByLabel("End*").last().fill(`${EVENT_START}T10:00`);
  await page.getByLabel("Bookings open*").fill(`${EVENT_START}T09:00`);
  await page.getByLabel("Bookings close*").fill(`${EVENT_START}T10:00`);
  await page.getByRole("button", { name: "Add day" }).last().click();
  await expect(page.getByText(`${EVENT_START}T09:00`)).toBeVisible();

  await page.getByRole("link", { name: "Guests" }).click();
  const guests = page.getByRole("region", { name: "Guests" });
  for (const name of names) {
    // The list is paginated, and a just-created guest is rarely on page one.
    await guests.getByPlaceholder("Search name or email…").fill(name);
    await expectSearched(page, name);
    const assign = guests
      .getByRole("row")
      .filter({ hasText: name })
      .getByRole("checkbox", { name: /^Assign / });
    await assign.click();
    await expect(assign).toBeChecked();
  }
}

// selectUser logs out and back in; navigating before that settles aborts the
// request and drops the selection. Same helper the comment specs use.
async function actAs(page: Page, name: RegExp) {
  await selectUser(page, name);
  await expect(page.getByRole("button", { name: /^Your name:/ })).toBeVisible();
}

/**
 * Answering a request refreshes the page behind the modal, and a hard
 * navigation started while that refresh's RSC fetch is in flight aborts it --
 * whereupon Next logs the abort and forces a full load back to the page it was
 * refreshing, which cancels the navigation that aborted it. Leaving by the
 * header link is a React transition instead, so it supersedes the pending
 * refresh rather than aborting it; rsvp.spec.ts leaves a saved admin form the
 * same way.
 *
 * waitForLoadState("networkidle") is no substitute: Playwright arms
 * networkidle once per document *load*, and the modal is reached by an in-app
 * navigation -- so the event had long since fired, and the wait returned in a
 * millisecond without waiting for anything at all.
 */
async function leaveForAttendees(page: Page) {
  await page.getByRole("link", { name: "Attendees" }).click();
  await expect(page.getByRole("heading", { name: "Attendees" })).toBeVisible();
}

// Each directory row is a link whose name is the whole row, so the name alone
// never matches exactly.
async function openProfile(page: Page, slug: string, name: string) {
  await page.goto(`/${slug}/people`);
  await page
    .getByPlaceholder(/search/i)
    .first()
    .fill(name);
  await expectSearched(page, name);
  await page
    .getByRole("link", { name: new RegExp(name) })
    .first()
    .click();
  await expect(page.getByRole("heading", { name, level: 1 })).toBeVisible();
}

test.describe("1-on-1 meetings", () => {
  // Torn down in afterEach rather than at the end of the test body. Every
  // event is a link in the site header, and a header long enough to push the
  // name chip out of reach breaks every later spec that picks a user -- so an
  // assertion failing halfway through must not leave one behind. The guests go
  // too: they stop being bookable with the event, but they would otherwise
  // pile up in the directory run after run.
  const leftBehind: { events: string[]; guests: string[] } = {
    events: [],
    guests: [],
  };

  test.afterEach(async ({ page }) => {
    for (const eventName of leftBehind.events.splice(0)) {
      await adminLogin(page);
      await page
        .getByRole("listitem")
        .filter({ hasText: eventName })
        .getByRole("link", { name: "Manage" })
        .click();
      await page.getByRole("button", { name: "Delete event" }).click();
      await page.getByLabel("Type the event name to confirm").fill(eventName);
      await page.getByRole("button", { name: "Confirm delete" }).click();
      await expect(page).toHaveURL(/\/admin\/events$/);
    }

    for (const name of leftBehind.guests.splice(0)) {
      await adminLogin(page);
      await page.goto("/admin/users");
      // The table is paginated, so a guest created mid-run is rarely on page one.
      await page.getByPlaceholder("Search name or email…").fill(name);
      await expectSearched(page, name);
      const row = page.getByRole("listitem").filter({ hasText: name });
      await row.getByRole("button", { name: "Delete" }).click();
      await row.getByRole("button", { name: "Confirm delete" }).click();
      await expect(row).toBeHidden();
    }
  });

  // The other direction: the grid knows the time and asks who is free, which
  // is the only route that does not start from knowing who you want to meet.
  test("books a 50-minute 1-on-1 from the schedule's own column @012-US6", async ({
    page,
  }) => {
    test.slow();

    const unique = uniqueSuffix();
    const eventName = `E2E Grid ${unique}`;
    const asker = `Grid Asker ${unique}`;
    const askee = `Grid Askee ${unique}`;
    await createGuests(page, [asker, askee]);
    leftBehind.guests.push(asker, askee);
    await meetingsEvent(page, eventName, [asker, askee]);
    leftBehind.events.push(eventName);
    const slug = eventName.replace(/ /g, "-");

    // The askee is bookable; the asker is not, which is what makes the column
    // theirs to book *from* rather than to be booked in.
    await loginAndGoto(page, "/settings");
    await actAs(page, new RegExp(askee));
    await page.goto("/settings");
    const availability = await openAvailability(page, eventName);
    await availability.getByLabel(/open to 1-on-1s/).check();
    await availability
      .getByRole("button", { name: "Save availability" })
      .click();
    await expect(availability.getByText("Saved!")).toBeVisible();

    // The asker keeps 09:00 off their own offer, so it is hatched on their
    // column: what you declare says who may book *you*, not whom you may ask.
    await actAs(page, new RegExp(asker));
    await page.goto("/settings");
    const mine = await openAvailability(page, eventName);
    await mine.getByLabel(/open to 1-on-1s/).check();
    await mine.getByRole("listitem").first().getByRole("checkbox").uncheck();
    await mine.getByRole("button", { name: "Save availability" }).click();
    await expect(mine.getByText("Saved!")).toBeVisible();

    await page.goto(`/${slug}`);
    // The slot they did not offer, which is still a slot they can book in.
    await page
      .getByRole("link", {
        name: /^Arrange a 1-on-1 at 09:10 — you are not offering/,
      })
      .first()
      .click();

    const picker = page.getByRole("dialog");
    await expect(
      picker.getByRole("heading", { name: /Who's free at 09:10/ })
    ).toBeVisible();
    // The askee declared the whole day, so they are free for the longer one.
    await picker.getByRole("button", { name: "50 min" }).click();
    await expect(picker.getByText(/09:10 – 10:00/)).toBeVisible();
    await picker.getByRole("button", { name: `Ask ${askee}` }).click();

    await expect(
      picker.getByRole("heading", { name: new RegExp(`1-on-1 with ${askee}`) })
    ).toBeVisible();
    // A meeting point's description is already allowed for, so picking one
    // fills the space instead of pushing the rest of the form down under the
    // pointer that is on its way to Send.
    const send = picker.getByRole("button", { name: "Send request" });
    const sendBefore = await send.boundingBox();
    await picker.getByRole("button", { name: "Coffee bar" }).click();
    await expect(picker.getByText(POINT_DESCRIPTION)).toBeVisible();
    expect((await send.boundingBox())?.y).toBe(sendBefore?.y);

    await send.click();
    await expect(
      page.getByText(new RegExp(`Asked ${askee} for 09:10 – 10:00`))
    ).toBeVisible();
    await expect(picker).toBeHidden();

    // The column behind it is already showing the request, without a reload.
    await expect(
      page.getByRole("link", {
        name: new RegExp(`${askee} at 09:10 · .* — waiting for reply`),
      })
    ).toBeVisible();
    await page.waitForLoadState("networkidle");
  });

  test("books a slot the other attendee declared, and gets an answer @012-US3 @012-US4", async ({
    page,
  }) => {
    // One journey through the whole feature, and it drives the admin UI to set
    // the event up first: it lands within a few seconds of the 30s default on
    // an idle machine, so it goes over the moment the suite runs it alongside
    // anything else.
    test.slow();

    const unique = uniqueSuffix();
    const eventName = `E2E Request ${unique}`;
    const asker = `Asker ${unique}`;
    const askee = `Askee ${unique}`;
    await createGuests(page, [asker, askee]);
    leftBehind.guests.push(asker, askee);
    await meetingsEvent(page, eventName, [asker, askee]);
    leftBehind.events.push(eventName);
    const slug = eventName.replace(/ /g, "-");

    // Nobody is bookable yet, so the profile offers nothing.
    await loginAndGoto(page, `/${slug}/people`);
    await actAs(page, new RegExp(asker));
    await openProfile(page, slug, askee);
    await expect(
      page.getByRole("button", { name: /schedule a 1-on-1/i })
    ).toBeHidden();

    // The askee declares they are open to 1-on-1s, under Settings. The goto
    // first: the profile modal is still up, over the header actAs needs.
    await page.goto("/settings");
    await actAs(page, new RegExp(askee));
    await page.goto("/settings");
    const availability = await openAvailability(page, eventName);
    await availability.getByLabel(/open to 1-on-1s/).check();
    await availability
      .getByRole("button", { name: "Save availability" })
      .click();
    await expect(availability.getByText("Saved!")).toBeVisible();

    // Alice books him from his profile.
    await actAs(page, new RegExp(asker));
    await openProfile(page, slug, askee);

    const schedule = page.getByRole("button", { name: /schedule a 1-on-1/i });
    await expect(schedule).toBeVisible();
    await schedule.click();

    // Where to meet first: picking a slot can insert a busy warning above
    // this row, and clicking into a shifting layout is what Playwright
    // reports as "element is not stable".
    const send = page.getByRole("button", { name: "Send request" });
    await expect(send).toBeVisible();
    await page.getByRole("button", { name: "Coffee bar" }).click();

    // Every day has a 09:00 slot (shown as 09:10, after the break), so the slot
    // has to be found within its own day.
    const dayRegion = page.getByRole("region", { name: DAY_HEADING }).first();
    await dayRegion.getByRole("button", { name: /^09:10/ }).click();

    await send.click();

    await expect(page.getByText(new RegExp(`Asked ${askee}`))).toBeVisible();

    // The askee is told, and answers from the notification.
    await page.goto(`/${slug}/people`);
    await actAs(page, new RegExp(askee));
    await openNotifications(
      page,
      page.getByRole("button", {
        name: new RegExp(`${asker} asked you for a 1-on-1`),
      })
    );
    await page
      .getByRole("button", {
        name: new RegExp(`${asker} asked you for a 1-on-1`),
      })
      .click();

    const meeting = page.getByRole("dialog", { name: "1-on-1 details" });
    await expect(meeting).toBeVisible();
    await expect(meeting.getByText("Coffee bar")).toBeVisible();

    // Who is asking is a click away (#1020). Back to the request the way it
    // was reached, and by links: going back re-renders the page under the
    // modal and detaches the button mid-click, and a goto aborts the profile
    // page still loading behind its modal.
    await meeting.getByRole("link", { name: asker }).click();
    const profile = page.getByRole("dialog", { name: asker });
    await expect(
      profile.getByRole("heading", { name: asker, level: 1 })
    ).toBeVisible();
    await profile.getByRole("button", { name: "Close" }).click();
    await openNotifications(
      page,
      page.getByRole("button", {
        name: new RegExp(`${asker} asked you for a 1-on-1`),
      })
    );
    await page
      .getByRole("button", {
        name: new RegExp(`${asker} asked you for a 1-on-1`),
      })
      .click();
    await expect(meeting).toBeVisible();

    await meeting.getByRole("button", { name: "Accept" }).click();
    await expect(meeting.getByText(/Confirmed/)).toBeVisible();

    // Closing it is a history replaceState rather than a navigation, which on
    // this server-rendered page is the only thing that takes the modal away.
    await meeting.getByRole("button", { name: "Close" }).click();
    await expect(meeting).toBeHidden();

    // It is on their schedule too, in a column only they can see. Left by a
    // link first, so answering's refresh is superseded rather than raced by
    // the navigation that follows it (see leaveForAttendees).
    await leaveForAttendees(page);
    await page.getByRole("link", { name: eventName }).click();
    await expect(
      page.getByRole("link", {
        name: new RegExp(`${asker} at .* · Coffee bar — confirmed`),
      })
    ).toBeVisible();

    // And the asker hears back, then asks for the day's other slot.
    await leaveForAttendees(page);
    await actAs(page, new RegExp(asker));
    await openNotifications(
      page,
      page.getByRole("button", {
        name: new RegExp(`${askee} accepted your 1-on-1`),
      })
    );

    await openProfile(page, slug, askee);
    await page.getByRole("button", { name: /schedule a 1-on-1/i }).click();
    const sendAgain = page.getByRole("button", { name: "Send request" });
    await expect(sendAgain).toBeVisible();
    await page.getByRole("button", { name: "Coffee bar" }).click();
    await page
      .getByRole("region", { name: DAY_HEADING })
      .first()
      .getByRole("button", { name: /^09:40/ })
      .click();
    await sendAgain.click();
    await expect(page.getByText(new RegExp(`Asked ${askee}`))).toBeVisible();

    // Declining takes no explanation, and says so in the reader's own words.
    await page.goto(`/${slug}/people`);
    await actAs(page, new RegExp(askee));
    // The earlier request's row is already there; this one's makes it two.
    const requests = page.getByRole("button", {
      name: new RegExp(`${asker} asked you for a 1-on-1`),
    });
    await openNotifications(page, requests.nth(1));
    await requests.first().click();
    await expect(meeting).toBeVisible();
    await meeting.getByRole("button", { name: "Decline" }).click();
    await expect(meeting.getByText("You declined this.")).toBeVisible();
    await meeting.getByRole("button", { name: "Close" }).click();
    await expect(meeting).toBeHidden();

    await leaveForAttendees(page);
    await actAs(page, new RegExp(asker));
    await openNotifications(
      page,
      page.getByRole("button", {
        name: new RegExp(`${askee} declined your 1-on-1`),
      })
    );

    // A meeting reached from a notification closes to the schedule, not back
    // to the notifications it came from.
    await page.goto(`/${slug}`);
    await page.getByRole("link", { name: new RegExp(askee) }).click();
    await expect(
      page.getByRole("dialog", { name: "1-on-1 details" })
    ).toBeVisible();
    await page.keyboard.press("Escape");

    await page.goto("/notifications");
    await page
      .getByRole("button", {
        name: new RegExp(`${askee} accepted your 1-on-1`),
      })
      .click();
    const fromNotification = page.getByRole("dialog", {
      name: "1-on-1 details",
    });
    await expect(fromNotification).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("heading", { name: "Notifications" })
    ).toBeHidden();

    // Either of them can call it off from the block on the schedule.
    await page.goto(`/${slug}`);
    await page.getByRole("link", { name: new RegExp(askee) }).click();
    const confirmed = page.getByRole("dialog", { name: "1-on-1 details" });
    await confirmed.getByRole("button", { name: "Cancel 1-on-1" }).click();
    await confirmed
      .getByLabel(/Say why, if you like/)
      .fill("sorry, my session moved");
    await confirmed.getByRole("button", { name: "Yes, cancel it" }).click();
    await expect(confirmed.getByText(/was canceled/)).toBeVisible();
    // The other party reads it here too, reached from their notification --
    // that half is covered where it is cheap, in meeting-views.
    await expect(confirmed.getByText("sorry, my session moved")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("link", { name: new RegExp(askee) })
    ).toBeHidden();

    // Cancelling refreshes the schedule behind the panel, and afterEach
    // navigates the moment this returns -- so wait for the panel to close, then
    // leave by a link rather than letting the teardown's goto abort the
    // refresh (see leaveForAttendees).
    await expect(page).not.toHaveURL(/\/meetings\//);
    await leaveForAttendees(page);
  });
  test("asks someone to open up and hears back once they have @012-US7", async ({
    page,
  }) => {
    test.slow();

    const unique = uniqueSuffix();
    const eventName = `E2E Nudge ${unique}`;
    const slug = eventName.replace(/ /g, "-");
    const asker = `Nudge Asker ${unique}`;
    const askee = `Nudge Askee ${unique}`;
    await createGuests(page, [asker, askee]);
    leftBehind.guests.push(asker, askee);
    await meetingsEvent(page, eventName, [asker, askee]);
    leftBehind.events.push(eventName);

    await loginAndGoto(page, `/${slug}/people`);
    await actAs(page, new RegExp(asker));
    await openProfile(page, slug, askee);
    await page.getByRole("button", { name: "Ask them to open up" }).click();
    await expect(page.getByRole("button", { name: "Asked" })).toBeDisabled();

    await page.goto(`/${slug}/people`);
    await actAs(page, new RegExp(askee));
    const nudge = page.getByRole("button", {
      name: new RegExp(`${asker} would like to book a 1-on-1 with you`),
    });
    await openNotifications(page, nudge);
    await nudge.click();
    await expect(page).toHaveURL(/\/settings#one-on-ones$/);
    const availability = await openAvailability(page, eventName);
    await availability.getByLabel(/open to 1-on-1s/).check();
    await availability
      .getByRole("button", { name: "Save availability" })
      .click();
    await expect(availability.getByText("Saved!")).toBeVisible();

    await page.goto(`/${slug}/people`);
    await actAs(page, new RegExp(asker));
    await openNotifications(
      page,
      page.getByRole("button", {
        name: new RegExp(`${askee} is open to 1-on-1s at ${eventName}`),
      })
    );
    await page.goto(`/${slug}/people`);
  });
});
