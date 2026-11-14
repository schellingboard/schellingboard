import { Page, Route } from "@playwright/test";
import sharp from "sharp";

import { adminLogin } from "./helpers/admin";
import { expect, test } from "./helpers/fixtures";
import { expectImageLoaded } from "./helpers/images";
import { uniqueSuffix } from "./helpers/unique";
import { selectUser } from "./helpers/user";

async function gotoUsers(page: Page) {
  await page
    .getByRole("navigation", { name: "Admin" })
    .getByRole("link", { name: "Users" })
    .click();
  await expect(page.getByRole("heading", { name: "Users" })).toBeVisible();
}

async function findUser(page: Page, name: string) {
  const users = page.getByRole("region", { name: "Users" });
  await users
    .getByRole("searchbox", { name: "Search", exact: true })
    .fill(name);
  await expect(page).toHaveURL(/[?&]q=/);
  return users.getByRole("listitem").filter({ hasText: name });
}

async function gotoLocations(page: Page) {
  await page
    .getByRole("navigation", { name: "Admin" })
    .getByRole("link", { name: "Locations" })
    .click();
  await expect(page.getByRole("heading", { name: "Locations" })).toBeVisible();
}

// Event detail is split into tab sub-routes (Config · Guests · Locations ·
// Proposals · Sessions). Call this after clicking an event's "Manage" link to
// open a tab.
async function openEventTab(
  page: Page,
  tab: "Config" | "Guests" | "Locations" | "Proposals" | "Sessions"
) {
  const link = page
    .getByRole("navigation", { name: "Event sections" })
    .getByRole("link", { name: tab });
  await link.click();
  await expect(link).toHaveAttribute("aria-current", "page");
}

test.describe("Admin UI", () => {
  test("sends a visitor to sign in @015-US1", async ({ page }) => {
    await page.goto("/admin");
    await expect(page.getByRole("heading", { name: "Log in" })).toBeVisible();
    await expect(page).toHaveURL(/\/auth\/login\?redirect=%2Fadmin$/);
  });

  test("shows only admin chrome and can log out @015-US1", async ({ page }) => {
    await adminLogin(page);

    // Only the admin nav is present, not the site nav, and only the admin
    // logout button (no site logout)
    await expect(page.getByRole("navigation", { name: "Admin" })).toBeVisible();
    await expect(page.getByRole("navigation")).toHaveCount(1);
    await expect(
      page.getByRole("button", { name: "Logout", exact: true })
    ).toHaveCount(0);
    await page.getByRole("button", { name: "Admin logout" }).click();
    await expect(page.getByRole("heading", { name: "Log in" })).toBeVisible();
  });

  test("header title links back to the admin home @015-US1", async ({
    page,
  }) => {
    await adminLogin(page);

    // Navigate away, then click the title to return home (→ events list).
    await gotoUsers(page);
    await page
      .getByRole("link", { name: /Admin$/ })
      .first()
      .click();
    await expect(page).toHaveURL(/\/admin\/events$/);
    await expect(page.getByRole("heading", { name: "Events" })).toBeVisible();
  });

  test("collapses nav and logout into a hamburger on mobile @015-US1", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.setViewportSize({ width: 375, height: 800 });

    // On a narrow viewport the nav links and logout are behind the menu, so
    // nothing wraps onto a second header row.
    await expect(page.getByRole("link", { name: "Users" })).toBeHidden();
    await expect(
      page.getByRole("button", { name: "Admin logout" })
    ).toBeHidden();

    // Opening the menu reveals the nav links and the logout button.
    await page.getByRole("button", { name: "Open admin menu" }).click();
    const nav = page.getByRole("navigation", { name: "Admin" });
    await expect(nav.getByRole("link", { name: "Users" })).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Admin logout" })
    ).toBeVisible();
  });

  test("redirects /admin to the events list and has no dashboard nav @015-US1", async ({
    page,
  }) => {
    await adminLogin(page);

    // /admin is no longer a dashboard; it redirects to the events list.
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin\/events$/);
    await expect(page.getByText("Hackathon")).toBeVisible();

    // The nav links straight to the sections; there is no "Dashboard" entry.
    const nav = page.getByRole("navigation", { name: "Admin" });
    await expect(nav.getByRole("link", { name: "Dashboard" })).toHaveCount(0);
    await gotoUsers(page);
    await gotoLocations(page);
  });

  test("guards new admin routes when not authenticated @015-US1", async ({
    page,
  }) => {
    for (const path of ["/admin/users", "/admin/locations", "/admin/events"]) {
      await page.goto(path);
      await expect(page.getByRole("heading", { name: "Log in" })).toBeVisible();
      await expect(page).toHaveURL(/\/auth\/login\?redirect=/);
    }
  });

  test("rejects a wrong admin password @015-US1", async ({ page }) => {
    await page.goto("/admin");
    await page.getByLabel("Email or username").fill("site-admin");
    const password = page.getByLabel("Password or emailed code");
    const submit = page.getByRole("button", { name: "Log in" });
    await expect(async () => {
      await password.fill("");
      await password.fill("definitely-wrong");
      await expect(submit).toBeEnabled({ timeout: 2000 });
    }).toPass();
    await submit.click();
    await expect(page.getByText("Wrong password or code")).toBeVisible();
    // Stays on the sign-in; the admin UI is not reached.
    await expect(page.getByRole("heading", { name: "Log in" })).toBeVisible();
  });

  test("keeps a signed-in guest who is no site admin out @015-US1", async ({
    page,
  }) => {
    await page.goto("/Hackathon");
    await selectUser(page, /Alice Test/i);
    await page.goto("/admin");
    await expect(page.getByRole("heading", { name: "Log in" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Events" })).toHaveCount(0);
  });

  test("can create, edit, and delete a user @016-US1", async ({ page }) => {
    await adminLogin(page);
    await gotoUsers(page);

    const unique = uniqueSuffix();
    const email = `e2e-admin-${unique}@test.example`;
    const name = `E2E Admin User ${unique}`;
    const renamed = `${name} Renamed`;

    // Errors render inside the form, next to the offending field — the
    // page-level message sits outside it.
    const addForm = page
      .locator("form")
      .filter({ has: page.getByRole("button", { name: "Add user" }) });

    // A bad email is reported on the field itself, not as a browser popup
    await page.getByLabel("Name", { exact: true }).fill(name);
    await page.getByLabel("Email").fill("not-an-email");
    await page.getByRole("button", { name: "Add user" }).click();
    await expect(
      addForm.getByText("Invalid email address").first()
    ).toBeVisible();

    // Create
    await page.getByLabel("Email").fill(email);
    await page.getByRole("button", { name: "Add user" }).click();
    const row = page.getByRole("listitem").filter({ hasText: email });
    await expect(row).toBeVisible();
    await expect(row.getByText(name)).toBeVisible();

    // A duplicate email — rejected by the server, not the schema — lands on
    // the email field too
    await page.getByLabel("Name", { exact: true }).fill(name);
    await page.getByLabel("Email").fill(email);
    await page.getByRole("button", { name: "Add user" }).click();
    await expect(
      addForm.getByText("A user with this email already exists").first()
    ).toBeVisible();

    // Edit (in edit mode the row shows inputs, so locate it via its Save button)
    await row.getByRole("button", { name: "Edit" }).click();
    const editRow = page
      .getByRole("listitem")
      .filter({ has: page.getByRole("button", { name: "Save" }) });
    await editRow.getByLabel("Name", { exact: true }).fill(renamed);
    await editRow.getByRole("button", { name: "Save" }).click();
    await expect(row.getByText(renamed)).toBeVisible();

    // Re-opening the editor shows what was saved, not the pre-edit values
    await row.getByRole("button", { name: "Edit" }).click();
    await expect(editRow.getByLabel("Name", { exact: true })).toHaveValue(
      renamed
    );
    await editRow.getByRole("button", { name: "Cancel" }).click();

    // Delete requires confirmation and can be cancelled
    await row.getByRole("button", { name: "Delete", exact: true }).click();
    await expect(row.getByText("Delete this user?")).toBeVisible();
    await row.getByRole("button", { name: "Cancel" }).click();
    await expect(row.getByText(renamed)).toBeVisible();

    // Delete for real
    await row.getByRole("button", { name: "Delete", exact: true }).click();
    await row.getByRole("button", { name: "Confirm delete" }).click();
    await expect(
      page.getByRole("listitem").filter({ hasText: email })
    ).toHaveCount(0);
  });

  test("assigns users to events while adding and editing them @016-US3", async ({
    page,
  }) => {
    await adminLogin(page);
    await gotoUsers(page);

    const unique = uniqueSuffix();
    const first = `E2E Assigned ${unique} One`;
    const second = `E2E Assigned ${unique} Two`;
    const addForm = page
      .locator("form")
      .filter({ has: page.getByRole("button", { name: "Add user" }) });
    const alpha = addForm.getByRole("checkbox", { name: "Hackathon" });

    await alpha.check();
    for (const name of [first, second]) {
      await page.getByLabel("Name", { exact: true }).fill(name);
      await addForm.getByRole("button", { name: "Add user" }).click();
      const row = await findUser(page, name);
      await expect(row.getByRole("link", { name: "Hackathon" })).toBeVisible();
      await expect(alpha).toBeChecked();
    }

    const row = await findUser(page, second);
    await row.getByRole("button", { name: "Edit" }).click();
    const editRow = page
      .getByRole("listitem")
      .filter({ has: page.getByRole("button", { name: "Save" }) });
    await expect(
      editRow.getByRole("checkbox", { name: "Hackathon" })
    ).toBeChecked();
    await editRow.getByRole("checkbox", { name: "Hackathon" }).uncheck();
    await editRow.getByRole("checkbox", { name: "Open Source Summit" }).check();
    await editRow.getByRole("button", { name: "Save" }).click();

    await expect(
      row.getByRole("link", { name: "Open Source Summit" })
    ).toBeVisible();
    await expect(row.getByRole("link", { name: "Hackathon" })).toHaveCount(0);

    for (const name of [first, second]) {
      const mine = await findUser(page, name);
      await mine.getByRole("button", { name: "Delete", exact: true }).click();
      await mine.getByRole("button", { name: "Confirm delete" }).click();
      await expect(mine).toHaveCount(0);
    }
  });

  test("an organizer limits an event to its link and replaces the link @023-US1", async ({
    page,
  }) => {
    await adminLogin(page);
    const eventName = `E2E Link ${uniqueSuffix()}`;
    await page.getByRole("button", { name: "New event" }).click();
    await page.getByLabel("Name*").fill(eventName);
    await page.getByRole("button", { name: "Create event" }).click();
    await page
      .getByRole("listitem")
      .filter({ hasText: eventName })
      .getByRole("link", { name: "Manage" })
      .click();

    await page.getByLabel("Who can read").selectOption("public");
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(page.getByText("Saved!")).toBeVisible();
    await expect(page.getByLabel("Event link", { exact: true })).toHaveCount(0);

    await page.getByLabel("Who can read").selectOption("link");
    await expect(
      page.getByText("Everyone without the event link loses access.")
    ).toBeVisible();
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(page.getByText("Saved!")).toBeVisible();

    const link = page.getByLabel("Event link", { exact: true });
    await expect(link).toBeVisible();
    const before = await link.inputValue();
    await page.getByRole("button", { name: "Replace Event link" }).click();
    await page
      .getByRole("dialog")
      .getByRole("button", { name: "Replace link" })
      .click();
    await expect(link).not.toHaveValue(before);
  });

  test("an organizer defines a label for an event and gives it to a user @011-US7", async ({
    page,
  }) => {
    await adminLogin(page);
    const unique = uniqueSuffix();
    const eventName = `E2E Labels ${unique}`;
    const userName = `E2E Labelled ${unique}`;
    await page.getByRole("button", { name: "New event" }).click();
    await page.getByLabel("Name*").fill(eventName);
    await page.getByLabel("Identity").selectOption("open");
    await page.getByRole("button", { name: "Create event" }).click();
    await page
      .getByRole("listitem")
      .filter({ hasText: eventName })
      .getByRole("link", { name: "Manage" })
      .click();
    await page
      .getByRole("navigation", { name: "Event sections" })
      .getByRole("link", { name: "Guests" })
      .click();

    const labels = page.getByRole("region", { name: "Labels" });
    await labels.getByRole("button", { name: "Add label" }).click();
    await labels.getByLabel("Name").fill("Sponsor");
    await labels.getByLabel("Description").fill("Pays for the venue");
    await labels.getByLabel("Colour").selectOption({ label: "Purple" });
    await labels.getByRole("button", { name: "Save label" }).click();
    await expect(labels.getByRole("listitem")).toContainText("Sponsor");
    await expect(labels.getByRole("listitem")).toContainText(
      "Pays for the venue"
    );

    await gotoUsers(page);
    await page.getByRole("checkbox", { name: eventName }).check();
    await page.getByLabel("Name", { exact: true }).fill(userName);
    await page.getByRole("button", { name: "Add user" }).click();
    await expect(
      page.getByRole("region", { name: "Users" }).getByText(userName)
    ).toBeVisible();

    await page
      .getByRole("navigation", { name: "Admin" })
      .getByRole("link", { name: "Events" })
      .click();
    await page
      .getByRole("listitem")
      .filter({ hasText: eventName })
      .getByRole("link", { name: "Manage" })
      .click();
    await page
      .getByRole("navigation", { name: "Event sections" })
      .getByRole("link", { name: "Guests" })
      .click();
    const guests = page.getByRole("region", { name: "Guests" });
    await guests
      .getByRole("searchbox", { name: "Search", exact: true })
      .fill(userName);
    await guests
      .getByRole("combobox", { name: `Labels of ${userName}` })
      .locator("visible=true")
      .fill("spon");
    await page.getByRole("option", { name: "Sponsor" }).click();
    await expect(labels.getByRole("listitem")).toContainText("1 attendee");

    await gotoUsers(page);
    const row = await findUser(page, userName);
    await expect(row.getByText("Sponsor")).toBeVisible();

    await row.getByRole("button", { name: "Delete", exact: true }).click();
    await row.getByRole("button", { name: "Confirm delete" }).click();
    await expect(row).toHaveCount(0);
  });

  test("an attendee filters and searches the directory by a label @011-US7", async ({
    page,
    browser,
  }) => {
    await adminLogin(page);
    const unique = uniqueSuffix();
    const eventName = `E2E Label Filter ${unique}`;
    const crewMember = `Labelled ${unique}`;
    const other = `Plain ${unique}`;
    await page.getByRole("button", { name: "New event" }).click();
    await page.getByLabel("Name*").fill(eventName);
    await page.getByLabel("Identity").selectOption("open");
    await page.getByRole("button", { name: "Create event" }).click();
    await page
      .getByRole("listitem")
      .filter({ hasText: eventName })
      .getByRole("link", { name: "Manage" })
      .click();
    await page
      .getByRole("navigation", { name: "Event sections" })
      .getByRole("link", { name: "Guests" })
      .click();
    const labels = page.getByRole("region", { name: "Labels" });
    await labels.getByRole("button", { name: "Add label" }).click();
    await labels.getByLabel("Name").fill(`Crew ${unique}`);
    await labels.getByRole("button", { name: "Save label" }).click();
    await expect(labels.getByRole("listitem")).toContainText(`Crew ${unique}`);

    await gotoUsers(page);
    for (const name of [crewMember, other]) {
      await page.getByRole("checkbox", { name: eventName }).check();
      await page.getByLabel("Name", { exact: true }).fill(name);
      await page.getByRole("button", { name: "Add user" }).click();
      await findUser(page, name);
    }
    const row = await findUser(page, crewMember);
    await row.getByRole("button", { name: "Edit" }).click();
    const editRow = page
      .getByRole("listitem")
      .filter({ has: page.getByRole("button", { name: "Save" }) });
    await editRow.getByRole("checkbox", { name: `Crew ${unique}` }).check();
    await editRow.getByRole("button", { name: "Save" }).click();
    await expect(row.getByText(`Crew ${unique}`)).toBeVisible();

    const attendee = await browser.newContext();
    const visitor = await attendee.newPage();
    await visitor.goto(`/${eventName.replace(/ /g, "-")}`);
    await selectUser(visitor, other);
    await visitor.goto(`/${eventName.replace(/ /g, "-")}/people`);
    await visitor.getByLabel("Search", { exact: true }).fill(unique);
    await expect(visitor.getByRole("link", { name: other })).toBeVisible();

    await visitor
      .getByRole("combobox", { name: "Filter by label" })
      .fill(`Crew ${unique}`);
    await visitor.getByRole("option", { name: `Crew ${unique}` }).click();
    await expect(visitor.getByRole("link", { name: crewMember })).toBeVisible();
    await expect(visitor.getByRole("link", { name: other })).toHaveCount(0);

    await visitor
      .getByRole("button", { name: `Remove Crew ${unique}` })
      .click();
    await visitor.getByLabel("Search", { exact: true }).fill(`Crew ${unique}`);
    await expect(visitor.getByRole("link", { name: crewMember })).toBeVisible();
    await expect(visitor.getByRole("link", { name: other })).toHaveCount(0);
    await attendee.close();
  });

  test("imports users from CSV and assigns them to an event @016-US2 @016-US3", async ({
    page,
  }) => {
    await adminLogin(page);
    await gotoUsers(page);

    const unique = uniqueSuffix();
    const newName = `CSV Import User ${unique}`;
    const newEmail = `csv-import-${unique}@test.example`;
    // bob@test.com already exists in the seed, so he must be skipped.
    const csv = `name,email\n${newName},${newEmail}\nBob Duplicate,bob@test.com\n`;

    await page.getByRole("link", { name: "Import CSV" }).click();
    await expect(
      page.getByRole("heading", { name: "Import users" })
    ).toBeVisible();

    await page.getByLabel("CSV file").setInputFiles({
      name: "users.csv",
      mimeType: "text/csv",
      buffer: Buffer.from(csv),
    });

    // Pick an event through the searchable multi-select (opens on focus).
    await page.getByLabel("Assign to events").click();
    await page.keyboard.type("Hack");
    await page.getByRole("option", { name: "Hackathon" }).click();
    await page.keyboard.press("Escape");

    await page.getByRole("button", { name: "Import" }).click();
    const summary = page.getByRole("status");
    await expect(summary).toContainText("1 user created");
    await expect(summary).toContainText("1 user already existed");

    // The new user shows up in the users list, assigned to the event.
    await gotoUsers(page);
    const users = page.getByRole("region", { name: "Users" });
    await users
      .getByRole("searchbox", { name: "Search", exact: true })
      .fill(newEmail);
    // The list re-renders once the debounced search is applied; a click before
    // that is lost with the old rows.
    await expect(page).toHaveURL(/[?&]q=/);
    const row = users.getByRole("listitem").filter({ hasText: newEmail });
    await expect(row.getByText(newName)).toBeVisible();
    await expect(row.getByRole("link", { name: "Hackathon" })).toBeVisible();

    // Clean up so the shared seed stays stable for other tests.
    await row.getByRole("button", { name: "Delete", exact: true }).click();
    await row.getByRole("button", { name: "Confirm delete" }).click();
    await expect(row).toHaveCount(0);
  });

  test("rejects an invalid CSV file without importing anything @016-US2", async ({
    page,
  }) => {
    await adminLogin(page);
    await gotoUsers(page);
    await page.getByRole("link", { name: "Import CSV" }).click();

    await page.getByLabel("CSV file").setInputFiles({
      name: "users.csv",
      mimeType: "text/csv",
      buffer: Buffer.from("name,email\nBroken Row,not-an-email\n"),
    });
    await page.getByRole("button", { name: "Import" }).click();

    const errors = page
      .getByRole("alert")
      .filter({ hasText: "Invalid CSV file" });
    await expect(errors).toContainText("Line 2");
    await expect(errors).toContainText("not-an-email");

    // Nothing was imported.
    await gotoUsers(page);
    const users = page.getByRole("region", { name: "Users" });
    await users
      .getByRole("searchbox", { name: "Search", exact: true })
      .fill("Broken Row");
    await expect(users.getByText("No users match.")).toBeVisible();
  });

  test("searches and paginates users @016-US1", async ({ page }) => {
    await adminLogin(page);
    await gotoUsers(page);

    const users = page.getByRole("region", { name: "Users" });
    const userItem = (name: string) =>
      users.getByRole("listitem").filter({ hasText: name });

    // The 40 seeded guests fit one page of 50; 25 a page makes two, ordered by name.
    await users.getByLabel("Rows per page").selectOption("25");
    await expect(
      users.getByRole("button", { name: "Page 1", exact: true })
    ).toHaveAttribute("aria-current", "page");
    await expect(userItem("Alice Test")).toBeVisible();
    await users.getByRole("button", { name: "Next page" }).click();
    await expect(
      users.getByRole("button", { name: "Page 2", exact: true })
    ).toHaveAttribute("aria-current", "page");
    await expect(userItem("Alice Test")).toHaveCount(0);

    // Server-side search by name narrows the list and resets to page 1; the
    // URL carries the query.
    await users
      .getByRole("searchbox", { name: "Search", exact: true })
      .fill("Alice");
    await expect(page).toHaveURL(/[?&]q=Alice/);
    await expect(userItem("Alice Test")).toBeVisible();
    await expect(userItem("Bob Test")).toHaveCount(0);
    await expect(
      users.getByRole("button", { name: "Page 1", exact: true })
    ).toHaveAttribute("aria-current", "page");

    // Clearing the box drops the search without pressing Search.
    await users.getByRole("button", { name: "Clear search" }).click();
    await expect(page).not.toHaveURL(/[?&]q=/);
    await expect(userItem("Bob Test")).toBeVisible();

    // Search also matches emails.
    await users
      .getByRole("searchbox", { name: "Search", exact: true })
      .fill("bob@test.com");
    await expect(userItem("Bob Test")).toBeVisible();
    await expect(userItem("Alice Test")).toHaveCount(0);

    // A whitespace-only query means "no search": the URL must not keep a
    // stale q param while the list renders unfiltered.
    await users
      .getByRole("searchbox", { name: "Search", exact: true })
      .fill("   ");
    await expect(userItem("Alice Test")).toBeVisible();
    await expect(page).not.toHaveURL(/[?&]q=/);

    // Each user links to the events they are assigned to.
    await userItem("Bob Test").getByRole("link", { name: "Hackathon" }).click();
    await expect(
      page.getByRole("heading", { name: "Hackathon" })
    ).toBeVisible();
  });
});

test.describe("Admin UI events", () => {
  test("lists existing events and can create a new one @015-US2", async ({
    page,
  }) => {
    await adminLogin(page);

    await page
      .getByRole("navigation", { name: "Admin" })
      .getByRole("link", { name: "Events" })
      .click();
    await expect(page.getByRole("heading", { name: "Events" })).toBeVisible();

    // Seeded events are listed
    await expect(page.getByText("Hackathon")).toBeVisible();

    // Create a new event
    const unique = uniqueSuffix();
    const eventName = `E2E Event ${unique}`;
    await page.getByRole("button", { name: "New event" }).click();
    await page.getByLabel("Name*").fill(eventName);
    await page.getByLabel("Identity").selectOption("open");
    await page.getByRole("button", { name: "Create event" }).click();

    // New event appears in the list
    const row = page.getByRole("listitem").filter({ hasText: eventName });
    await expect(row).toBeVisible();

    // Manage link navigates to the event detail page
    await row.getByRole("link", { name: "Manage" }).click();
    await expect(page).toHaveURL(/\/admin\/events\//);
  });

  test("event detail exposes tab sub-routes for each section @015-US2", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");

    const unique = uniqueSuffix();
    const eventName = `E2E Tabs ${unique}`;
    await page.getByRole("button", { name: "New event" }).click();
    await page.getByLabel("Name*").fill(eventName);
    await page.getByLabel("Identity").selectOption("open");
    await page.getByRole("button", { name: "Create event" }).click();
    await page
      .getByRole("listitem")
      .filter({ hasText: eventName })
      .getByRole("link", { name: "Manage" })
      .click();

    // Config is the default tab — basic info form is shown
    await expect(page.getByRole("heading", { name: eventName })).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Save changes" })
    ).toBeVisible();

    // Each section lives on its own sub-route, loading only its own slice
    await openEventTab(page, "Guests");
    await expect(page).toHaveURL(/\/guests$/);
    await expect(page.getByRole("region", { name: "Guests" })).toBeVisible();

    await openEventTab(page, "Locations");
    await expect(page).toHaveURL(/\/locations$/);
    await expect(page.getByRole("region", { name: "Locations" })).toBeVisible();

    await openEventTab(page, "Proposals");
    await expect(page).toHaveURL(/\/proposals$/);
    await expect(page.getByRole("region", { name: "Proposals" })).toBeVisible();

    await openEventTab(page, "Sessions");
    await expect(page).toHaveURL(/\/sessions$/);
    await expect(page.getByRole("region", { name: "Sessions" })).toBeVisible();

    // Back to Config and clean up
    await openEventTab(page, "Config");
    await page.getByRole("button", { name: "Delete event" }).click();
    await page.getByLabel("Type the event name to confirm").fill(eventName);
    await page.getByRole("button", { name: "Confirm delete" }).click();
    await expect(page).toHaveURL(/\/admin\/events$/);
  });

  test("organizer writes the help for proposers and an attendee opens it @015-US8 @004-US8", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");
    const eventName = `E2E Help ${uniqueSuffix()}`;
    await page.getByRole("button", { name: "New event" }).click();
    await page.getByLabel("Name*").fill(eventName);
    await page.getByLabel("Identity").selectOption("open");
    await page.getByRole("button", { name: "Create event" }).click();
    await page
      .getByRole("listitem")
      .filter({ hasText: eventName })
      .getByRole("link", { name: "Manage" })
      .click();

    await page
      .getByLabel("Help for proposers")
      .fill("Ask the organizers about the venue.");
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(page.getByText("Saved!")).toBeVisible();
    await page
      .getByRole("group", { name: "Proposal phase" })
      .getByLabel("Start")
      .fill("2020-09-01T09:00");
    await page.getByRole("button", { name: "Save phases" }).click();
    await expect(page.getByText("Saved!")).toHaveCount(2);

    await page.goto(`/${eventName.replaceAll(" ", "-")}/proposals`);
    await page.getByRole("button", { name: "Need ideas?" }).click();
    await expect(
      page
        .getByRole("dialog", { name: "Need ideas?" })
        .getByText("Ask the organizers about the venue.")
    ).toBeVisible();
  });

  test("can edit event basic info on detail page @015-US2", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");

    // Create a throwaway event so we never touch the shared seeded events
    const unique = uniqueSuffix();
    const original = `E2E Edit ${unique}`;
    const renamed = `E2E Edit Updated ${unique}`;
    await page.getByRole("button", { name: "New event" }).click();
    await page.getByLabel("Name*").fill(original);
    await page.getByLabel("Identity").selectOption("open");
    await page.getByRole("button", { name: "Create event" }).click();
    await page
      .getByRole("listitem")
      .filter({ hasText: original })
      .getByRole("link", { name: "Manage" })
      .click();
    await expect(page.getByRole("heading", { name: original })).toBeVisible();

    // Rename and verify via fresh navigation (waits for "Saved!" to confirm the
    // action completed before navigating away). Use the back link (soft
    // navigation), not page.goto: a hard navigation aborts the action's
    // still-streaming revalidation response, which Firefox reports as an
    // uncaught "TypeError: Error in input stream".
    const nameInput = page.getByLabel("Name*");
    await expect(nameInput).toHaveValue(original);
    await nameInput.fill(renamed);
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(page.getByText("Saved!")).toBeVisible();
    // The heading follows the reloaded event. A section edited before that
    // keeps the old version, and its save would be refused.
    await expect(page.getByRole("heading", { name: renamed })).toBeVisible();

    // Another section of the same event saves right after, untouched by the
    // first save, without being told someone else changed the event.
    await page
      .getByRole("group", { name: "Proposal phase" })
      .getByLabel("Start")
      .fill("2020-09-01T09:00");
    await page.getByRole("button", { name: "Save phases" }).click();
    await expect(page.getByText("Saved!")).toHaveCount(2);

    // A section with unsaved edits keeps them and its version: its save is
    // refused after the event changed, and nothing typed is lost.
    const phaseStart = page
      .getByRole("group", { name: "Proposal phase" })
      .getByLabel("Start");
    await phaseStart.fill("2020-09-02T09:00");
    await page.getByLabel("Website").fill("example.org");
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(page.getByText("Saved!")).toHaveCount(1);
    await expect(phaseStart).toHaveValue("2020-09-02T09:00");
    await page.getByRole("button", { name: "Save phases" }).click();
    await expect(
      page.getByText(/Someone changed this event while you edited it/)
    ).toBeVisible();
    await expect(phaseStart).toHaveValue("2020-09-02T09:00");
    await page.getByRole("link", { name: "← Events" }).click();
    await expect(page).toHaveURL(/\/admin\/events$/);
    await expect(
      page.getByRole("listitem").filter({ hasText: renamed })
    ).toBeVisible();

    // Clean up: delete the throwaway event
    await page
      .getByRole("listitem")
      .filter({ hasText: renamed })
      .getByRole("link", { name: "Manage" })
      .click();
    await page.getByRole("button", { name: "Delete event" }).click();
    await page.getByLabel("Type the event name to confirm").fill(renamed);
    await page.getByRole("button", { name: "Confirm delete" }).click();
    await expect(page).toHaveURL(/\/admin\/events$/);
  });

  test("can delete an event via named confirm on detail page @015-US2", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");

    // Create a throwaway event
    const unique = uniqueSuffix();
    const eventName = `Delete Me ${unique}`;
    await page.getByRole("button", { name: "New event" }).click();
    await page.getByLabel("Name*").fill(eventName);
    await page.getByLabel("Identity").selectOption("open");
    await page.getByRole("button", { name: "Create event" }).click();
    const row = page.getByRole("listitem").filter({ hasText: eventName });
    await row.getByRole("link", { name: "Manage" }).click();

    // Delete with named confirm
    await page.getByRole("button", { name: "Delete event" }).click();
    const confirmInput = page.getByLabel("Type the event name to confirm");
    await expect(confirmInput).toBeVisible();
    const confirmBtn = page.getByRole("button", { name: "Confirm delete" });
    await expect(confirmBtn).toBeDisabled();
    await confirmInput.fill(eventName);
    await expect(confirmBtn).toBeEnabled();
    await confirmBtn.click();

    // Redirected back to events list; event is gone
    await expect(page).toHaveURL(/\/admin\/events$/);
    await expect(page.getByText(eventName)).not.toBeVisible();
  });

  test("can set and clear phase dates on the detail page @015-US3", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");

    // Create a throwaway event with no phases initially
    const unique = uniqueSuffix();
    const eventName = `E2E Phases ${unique}`;
    await page.getByRole("button", { name: "New event" }).click();
    await page.getByLabel("Name*").fill(eventName);
    await page.getByLabel("Identity").selectOption("open");
    await page.getByRole("button", { name: "Create event" }).click();
    await page
      .getByRole("listitem")
      .filter({ hasText: eventName })
      .getByRole("link", { name: "Manage" })
      .click();

    // Set proposal phase start and end
    const proposalGroup = page.getByRole("group", { name: "Proposal phase" });
    await proposalGroup.getByLabel("Start").fill("2020-09-01T09:00");
    await proposalGroup.getByLabel("End").fill("2020-09-15T17:00");
    await page.getByRole("button", { name: "Save phases" }).click();
    await expect(page.getByText("Saved!")).toBeVisible();

    // Navigate away and back to confirm persistence. Click the back link
    // (soft navigation) instead of page.goto: a hard navigation right after
    // the save aborts the server action's still-streaming revalidation
    // response, which Firefox reports as an uncaught "TypeError: Error in
    // input stream".
    await page.getByRole("link", { name: "← Events" }).click();
    await expect(page).toHaveURL(/\/admin\/events$/);
    await page
      .getByRole("listitem")
      .filter({ hasText: eventName })
      .getByRole("link", { name: "Manage" })
      .click();
    await expect(
      page.getByRole("group", { name: "Proposal phase" }).getByLabel("Start")
    ).toHaveValue("2020-09-01T09:00");
    await expect(
      page.getByRole("group", { name: "Proposal phase" }).getByLabel("End")
    ).toHaveValue("2020-09-15T17:00");

    // Validation: end before start shows an error
    await page
      .getByRole("group", { name: "Proposal phase" })
      .getByLabel("Start")
      .fill("2020-09-20T09:00");
    await page
      .getByRole("group", { name: "Proposal phase" })
      .getByLabel("End")
      .fill("2020-09-01T09:00");
    await page.getByRole("button", { name: "Save phases" }).click();
    await expect(
      page.getByText(/proposal phase end must be after its start/i)
    ).toBeVisible();

    // Clear the phase dates
    await page
      .getByRole("group", { name: "Proposal phase" })
      .getByLabel("Start")
      .fill("");
    await page
      .getByRole("group", { name: "Proposal phase" })
      .getByLabel("End")
      .fill("");
    await page.getByRole("button", { name: "Save phases" }).click();
    await expect(page.getByText("Saved!")).toBeVisible();

    // Clean up
    await page.getByRole("button", { name: "Delete event" }).click();
    await page.getByLabel("Type the event name to confirm").fill(eventName);
    await page.getByRole("button", { name: "Confirm delete" }).click();
    await expect(page).toHaveURL(/\/admin\/events$/);
  });
});

test.describe("Admin UI days", () => {
  test("can add, edit, and delete days on an event detail page @015-US4", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");

    // Create a throwaway event so we never touch seeded events
    const unique = uniqueSuffix();
    const eventName = `E2E Days ${unique}`;
    await page.getByRole("button", { name: "New event" }).click();
    await page.getByLabel("Name*").fill(eventName);
    await page.getByLabel("Identity").selectOption("open");
    await page.getByRole("button", { name: "Create event" }).click();
    await page
      .getByRole("listitem")
      .filter({ hasText: eventName })
      .getByRole("link", { name: "Manage" })
      .click();

    const daysSection = page.getByRole("region", { name: "Days" });

    // Add a day
    await daysSection.getByRole("button", { name: "Add day" }).click();
    await daysSection.getByLabel("Start*").fill("2020-10-01T09:00");
    await daysSection.getByLabel("End*").fill("2020-10-01T18:00");
    await daysSection.getByLabel("Bookings open*").fill("2020-10-01T09:00");
    await daysSection.getByLabel("Bookings close*").fill("2020-10-01T17:30");
    await daysSection.getByRole("button", { name: "Add day" }).click();

    // router.refresh() re-fetches the server component — wait for the day
    // to appear in the refreshed list
    await expect(
      page.getByRole("region", { name: "Days" }).getByRole("listitem")
    ).toHaveCount(1);

    // Edit the day — router.refresh() also happens after save
    await page
      .getByRole("region", { name: "Days" })
      .getByRole("button", { name: /Edit day/ })
      .click();
    await page
      .getByRole("region", { name: "Days" })
      .getByLabel("End*")
      .fill("2020-10-01T20:00");
    await page
      .getByRole("region", { name: "Days" })
      .getByRole("button", { name: "Save" })
      .click();
    // Server component refreshes; wait for Days section to re-appear
    await expect(
      page.getByRole("region", { name: "Days" }).getByRole("listitem")
    ).toHaveCount(1);

    // Delete the day
    await page
      .getByRole("region", { name: "Days" })
      .getByRole("button", { name: /Delete day/ })
      .click();
    await page
      .getByRole("region", { name: "Days" })
      .getByRole("button", { name: "Confirm delete" })
      .click();
    // Server component refreshes; list should be empty
    await expect(
      page.getByRole("region", { name: "Days" }).getByRole("listitem")
    ).toHaveCount(0);

    // Validation: end before start shows error (no reload — action returns error)
    await page
      .getByRole("region", { name: "Days" })
      .getByRole("button", { name: "Add day" })
      .click();
    await page
      .getByRole("region", { name: "Days" })
      .getByLabel("Start*")
      .fill("2020-10-01T18:00");
    await page
      .getByRole("region", { name: "Days" })
      .getByLabel("End*")
      .fill("2020-10-01T09:00");
    await page
      .getByRole("region", { name: "Days" })
      .getByLabel("Bookings open*")
      .fill("2020-10-01T09:00");
    await page
      .getByRole("region", { name: "Days" })
      .getByLabel("Bookings close*")
      .fill("2020-10-01T17:30");
    await page
      .getByRole("region", { name: "Days" })
      .getByRole("button", { name: "Add day" })
      .click();
    await expect(page.getByText(/day end must be after start/i)).toBeVisible();

    // Clean up
    await page.getByRole("button", { name: "Delete event" }).click();
    await page.getByLabel("Type the event name to confirm").fill(eventName);
    await page.getByRole("button", { name: "Confirm delete" }).click();
    await expect(page).toHaveURL(/\/admin\/events$/);
  });
});

test.describe("Admin UI guest assignment", () => {
  test("can assign and remove guests from an event @016-US3", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");

    // Create a throwaway event
    const unique = uniqueSuffix();
    const eventName = `E2E Guests ${unique}`;
    await page.getByRole("button", { name: "New event" }).click();
    await page.getByLabel("Name*").fill(eventName);
    await page.getByLabel("Identity").selectOption("open");
    await page.getByRole("button", { name: "Create event" }).click();
    await page
      .getByRole("listitem")
      .filter({ hasText: eventName })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Guests");

    const guests = page.getByRole("region", { name: "Guests" });
    await expect(guests).toBeVisible();

    // Work with fixed seeded guests. Other tests running in parallel may
    // create or delete guests, so never assert on global row counts here.
    // Each row has a "Select" checkbox (bulk) and an "Assign" checkbox (state).
    const aliceRow = guests.getByRole("row").filter({ hasText: "Alice Test" });
    const aliceAssign = aliceRow.getByRole("checkbox", { name: /^Assign / });
    await expect(aliceAssign).not.toBeChecked();

    // Assign Alice — click and wait for server-driven state update
    await aliceAssign.click();
    await expect(aliceAssign).toBeChecked();

    // Navigate away and back — assignment must persist. Soft navigation via
    // the back link avoids aborting the assignment action's revalidation
    // stream (Firefox: "TypeError: Error in input stream").
    await page.getByRole("link", { name: "← Events" }).click();
    await expect(page).toHaveURL(/\/admin\/events$/);
    await page
      .getByRole("listitem")
      .filter({ hasText: eventName })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Guests");
    await expect(
      page
        .getByRole("region", { name: "Guests" })
        .getByRole("checkbox", { checked: true })
    ).toHaveCount(1);

    // Filter: "Assigned" shows only Alice (assignments are event-scoped, so
    // parallel tests cannot add rows here); "Not assigned" hides Alice but
    // still shows other seeded guests
    const g2 = page.getByRole("region", { name: "Guests" });
    await g2.getByRole("button", { name: "Assigned", exact: true }).click();
    await expect(g2.getByRole("checkbox", { name: /^Assign / })).toHaveCount(1);
    await expect(
      g2.getByRole("row").filter({ hasText: "Alice Test" })
    ).toBeVisible();

    await g2.getByRole("button", { name: "Not assigned", exact: true }).click();
    await expect(
      g2.getByRole("row").filter({ hasText: "Alice Test" })
    ).toHaveCount(0);
    await expect(
      g2.getByRole("row").filter({ hasText: "Bob Test" })
    ).toBeVisible();

    // Switch back to All and remove the assignment
    await g2.getByRole("button", { name: "All", exact: true }).click();
    await g2.getByRole("checkbox", { checked: true }).click();
    await expect(g2.getByRole("checkbox", { checked: true })).toHaveCount(0);

    // Clean up — the delete control lives on the Config tab
    await openEventTab(page, "Config");
    await page.getByRole("button", { name: "Delete event" }).click();
    await page.getByLabel("Type the event name to confirm").fill(eventName);
    await page.getByRole("button", { name: "Confirm delete" }).click();
    await expect(page).toHaveURL(/\/admin\/events$/);
  });

  test("bulk assigns and removes selected guests @016-US3", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");

    // Fresh event so all seeded guests start unassigned.
    const unique = uniqueSuffix();
    const eventName = `E2E Bulk Guests ${unique}`;
    await page.getByRole("button", { name: "New event" }).click();
    await page.getByLabel("Name*").fill(eventName);
    await page.getByLabel("Identity").selectOption("open");
    await page.getByRole("button", { name: "Create event" }).click();
    await page
      .getByRole("listitem")
      .filter({ hasText: eventName })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Guests");

    const guests = page.getByRole("region", { name: "Guests" });
    const dataRows = guests
      .getByRole("row")
      .filter({ has: page.getByRole("checkbox", { name: /^Assign / }) });
    await expect(dataRows.first()).toBeVisible();
    const count = await dataRows.count();
    expect(count).toBeGreaterThan(1);

    // Select every row on the page, then bulk-assign.
    await guests.getByRole("checkbox", { name: "Select all" }).check();
    await guests.getByRole("button", { name: "Assign selected" }).click();
    await expect(
      guests.getByRole("checkbox", { name: /^Assign /, checked: true })
    ).toHaveCount(count);

    // Select every row again and bulk-remove.
    await guests.getByRole("checkbox", { name: "Select all" }).check();
    await guests.getByRole("button", { name: "Remove selected" }).click();
    await expect(
      guests.getByRole("checkbox", { name: /^Assign /, checked: true })
    ).toHaveCount(0);

    // Clean up — the delete control lives on the Config tab.
    await openEventTab(page, "Config");
    await page.getByRole("button", { name: "Delete event" }).click();
    await page.getByLabel("Type the event name to confirm").fill(eventName);
    await page.getByRole("button", { name: "Confirm delete" }).click();
    await expect(page).toHaveURL(/\/admin\/events$/);
  });

  test("shows an error and keeps the selection when a bulk action fails @016-US3", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");

    await page
      .getByRole("listitem")
      .filter({ hasText: "Hackathon" })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Guests");

    const guests = page.getByRole("region", { name: "Guests" });
    await guests.getByRole("checkbox", { name: "Select all" }).check();
    const bulkBar = page.getByRole("region", { name: "Bulk actions" });
    await expect(bulkBar).toBeVisible();

    // Simulate a network failure for the bulk server action.
    await page.route("**/*", (route) =>
      route.request().method() === "POST" ? route.abort() : route.continue()
    );

    await guests.getByRole("button", { name: "Assign selected" }).click();
    await expect(guests.getByText(/might not have been saved/)).toBeVisible();
    // Selection is kept so the user can retry.
    await expect(bulkBar).toBeVisible();
  });

  test("searches guests by name on the guests sub-route @016-US3", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");

    // Hackathon has all three seeded guests assigned.
    await page
      .getByRole("listitem")
      .filter({ hasText: "Hackathon" })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Guests");

    const guests = page.getByRole("region", { name: "Guests" });
    const dataRows = () =>
      guests
        .getByRole("row")
        .filter({ has: page.getByRole("checkbox", { name: /^Assign / }) });

    // Server-side search narrows the result set; the URL carries the query.
    await guests
      .getByRole("searchbox", { name: "Search", exact: true })
      .fill("Ali");
    await expect(page).toHaveURL(/[?&]q=Ali(&|$)/);
    await guests
      .getByRole("searchbox", { name: "Search", exact: true })
      .fill("Alice");
    await expect(page).toHaveURL(/[?&]q=Alice/);
    await expect(dataRows()).toHaveCount(1);
    await expect(dataRows().first()).toContainText("Alice Test");
    await expect(guests.getByRole("cell", { name: "Bob Test" })).toHaveCount(0);

    // A single page of results: pagination reports page 1 of 1.
    await expect(
      guests.getByRole("button", { name: "Page 1", exact: true })
    ).toHaveAttribute("aria-current", "page");
    await expect(
      guests.getByRole("button", { name: "Next page" })
    ).toBeDisabled();

    // Browser back drops the whole query, not just the refinement — and the
    // search input must follow the URL, not keep showing the stale query.
    await page.goBack();
    await expect(page).not.toHaveURL(/[?&]q=/);
    await expect(
      guests.getByRole("cell", { name: "Bob Test", exact: true })
    ).toBeVisible();
    await expect(
      guests.getByRole("searchbox", { name: "Search", exact: true })
    ).toHaveValue("");
  });
});

test.describe("Admin UI locations", () => {
  // These tests share the locations table and affect each other's sortIndex
  // calculations, so they must run serially.
  test.describe.configure({ mode: "serial" });

  test.describe("Location assignment", () => {
    test("can assign and remove locations from an event @017-US3", async ({
      page,
    }) => {
      await adminLogin(page);
      await page.goto("/admin/events");

      // Create a throwaway event (seeded locations are linked to seeded events
      // only, so a fresh event starts with none assigned)
      const unique = uniqueSuffix();
      const eventName = `E2E Locations ${unique}`;
      await page.getByRole("button", { name: "New event" }).click();
      await page.getByLabel("Name*").fill(eventName);
      await page.getByLabel("Identity").selectOption("open");
      await page.getByRole("button", { name: "Create event" }).click();
      await page
        .getByRole("listitem")
        .filter({ hasText: eventName })
        .getByRole("link", { name: "Manage" })
        .click();
      await openEventTab(page, "Locations");

      const locations = page.getByRole("region", { name: "Locations" });
      await expect(locations).toBeVisible();

      // Work with fixed seeded locations. The "Admin UI locations" tests create
      // and delete locations concurrently in other workers, so never assert on
      // global row counts here.
      const mainHallRow = locations
        .getByRole("row")
        .filter({ hasText: "Main Hall" });
      // Each row has a "Select" checkbox (bulk) and an "Assign" checkbox (state).
      const mainHallAssign = mainHallRow.getByRole("checkbox", {
        name: /^Assign /,
      });
      await expect(mainHallAssign).not.toBeChecked();

      // Assign Main Hall — click and wait for server-driven update
      await mainHallAssign.click();
      await expect(mainHallAssign).toBeChecked();

      // Navigate away and back — assignment must persist. Soft navigation via
      // the back link avoids aborting the assignment action's revalidation
      // stream (Firefox: "TypeError: Error in input stream").
      await page.getByRole("link", { name: "← Events" }).click();
      await expect(page).toHaveURL(/\/admin\/events$/);
      await page
        .getByRole("listitem")
        .filter({ hasText: eventName })
        .getByRole("link", { name: "Manage" })
        .click();
      await openEventTab(page, "Locations");
      await expect(
        page
          .getByRole("region", { name: "Locations" })
          .getByRole("checkbox", { checked: true })
      ).toHaveCount(1);

      // Filter: "Assigned" shows only Main Hall (assignments are event-scoped,
      // so parallel tests cannot add rows here); "Not assigned" hides Main Hall
      // but still shows other seeded locations
      const l2 = page.getByRole("region", { name: "Locations" });
      await l2.getByRole("button", { name: "Assigned", exact: true }).click();
      await expect(
        l2.getByRole("row").filter({ hasNot: page.getByRole("columnheader") })
      ).toHaveCount(1);
      await expect(
        l2.getByRole("row").filter({ hasText: "Main Hall" })
      ).toBeVisible();

      await l2
        .getByRole("button", { name: "Not assigned", exact: true })
        .click();
      await expect(
        l2.getByRole("row").filter({ hasText: "Main Hall" })
      ).toHaveCount(0);
      await expect(
        l2.getByRole("row").filter({ hasText: "Workshop Room" })
      ).toBeVisible();

      // Switch back to All and remove the assignment
      await l2.getByRole("button", { name: "All", exact: true }).click();
      await l2
        .getByRole("checkbox", { name: /^Assign /, checked: true })
        .click();
      await expect(
        l2.getByRole("checkbox", { name: /^Assign /, checked: true })
      ).toHaveCount(0);

      // Bulk: select all rows on the page, assign, then remove. Assert on fixed
      // seeded locations, not row counts (parallel tests create/delete rows).
      // Starting a selection must not shift the table (the bulk bar reserves
      // its space), or the checkbox moves away from under the pointer.
      const selectAll = l2.getByRole("checkbox", { name: "Select all" });
      const boxBeforeSelect = await selectAll.boundingBox();
      await selectAll.check();
      expect(await selectAll.boundingBox()).toEqual(boxBeforeSelect);
      await l2.getByRole("button", { name: "Assign selected" }).click();
      await expect(
        l2.getByRole("checkbox", { name: "Assign Main Hall" })
      ).toBeChecked();
      await expect(
        l2.getByRole("checkbox", { name: "Assign Workshop Room" })
      ).toBeChecked();

      await l2.getByRole("checkbox", { name: "Select all" }).check();
      await l2.getByRole("button", { name: "Remove selected" }).click();
      await expect(
        l2.getByRole("checkbox", { name: /^Assign /, checked: true })
      ).toHaveCount(0);

      // Clean up — the delete control lives on the Config tab
      await openEventTab(page, "Config");
      await page.getByRole("button", { name: "Delete event" }).click();
      await page.getByLabel("Type the event name to confirm").fill(eventName);
      await page.getByRole("button", { name: "Confirm delete" }).click();
      await expect(page).toHaveURL(/\/admin\/events$/);
    });
  });

  test("disables row assign toggles while a bulk action is in flight @017-US3", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");

    await page
      .getByRole("listitem")
      .filter({ hasText: "Hackathon" })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Locations");

    const locations = page.getByRole("region", { name: "Locations" });
    await locations.getByRole("checkbox", { name: "Select Main Hall" }).check();
    await expect(
      page.getByRole("region", { name: "Bulk actions" })
    ).toBeVisible();

    // Hold the bulk server action's POST so the pending window is observable,
    // then abort it below so no seeded assignment is actually mutated.
    const heldPosts: Route[] = [];
    await page.route("**/*", (route) =>
      route.request().method() === "POST"
        ? heldPosts.push(route)
        : route.continue()
    );

    await locations.getByRole("button", { name: "Assign selected" }).click();

    // While the bulk mutation is pending, row toggles must be disabled —
    // otherwise an individual toggle can race the in-flight bulk request.
    await expect(
      locations.getByRole("checkbox", { name: "Assign Main Hall" })
    ).toBeDisabled();
    await expect(
      locations.getByRole("checkbox", { name: "Assign Workshop Room" })
    ).toBeDisabled();

    for (const route of heldPosts) await route.abort();
    await page.unroute("**/*");
    await expect(
      locations.getByText(/might not have been saved/)
    ).toBeVisible();
    await expect(
      locations.getByRole("checkbox", { name: "Assign Workshop Room" })
    ).toBeEnabled();
  });

  test("clears the bulk selection when the filter changes @017-US3", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");

    // Fresh event so all seeded locations start "Not assigned".
    const unique = uniqueSuffix();
    const eventName = `E2E Loc Selection ${unique}`;
    await page.getByRole("button", { name: "New event" }).click();
    await page.getByLabel("Name*").fill(eventName);
    await page.getByLabel("Identity").selectOption("open");
    await page.getByRole("button", { name: "Create event" }).click();
    await page
      .getByRole("listitem")
      .filter({ hasText: eventName })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Locations");

    const locations = page.getByRole("region", { name: "Locations" });
    await expect(locations).toBeVisible();

    // Select a location for a bulk action while on the default "All" filter.
    await locations.getByRole("checkbox", { name: "Select Main Hall" }).check();
    const bulkBar = locations.getByRole("region", { name: "Bulk actions" });
    await expect(bulkBar).toBeVisible();

    // Switching the filter changes which rows are visible. The selection must
    // not survive it — otherwise a bulk action would hit now-hidden rows.
    await locations
      .getByRole("button", { name: "Assigned", exact: true })
      .click();
    await expect(bulkBar).toHaveCount(0);

    // Clean up — the delete control lives on the Config tab.
    await openEventTab(page, "Config");
    await page.getByRole("button", { name: "Delete event" }).click();
    await page.getByLabel("Type the event name to confirm").fill(eventName);
    await page.getByRole("button", { name: "Confirm delete" }).click();
    await expect(page).toHaveURL(/\/admin\/events$/);
  });
});

test.describe("Admin UI proposals", () => {
  test("lists proposals with hosts on the event detail page @018-US1", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");

    // Hackathon is seeded with proposals; open its detail page
    await page
      .getByRole("listitem")
      .filter({ hasText: "Hackathon" })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Proposals");

    const proposals = page.getByRole("region", { name: "Proposals" });
    await expect(proposals).toBeVisible();

    // A known seeded, event-specific proposal with a known host
    const row = proposals.getByRole("listitem").filter({
      hasText: "Hackathon Lightning Talks: Community Showcase",
    });
    await expect(row).toBeVisible();
    await expect(row).toContainText("Alice Test");

    // Server-side search: a title substring narrows to one row and the URL
    // carries the query.
    await proposals
      .getByRole("searchbox", { name: "Search", exact: true })
      .fill("Community Showcase");
    await expect(page).toHaveURL(/[?&]q=/);
    await expect(proposals.getByRole("listitem")).toHaveCount(1);
    await expect(row).toBeVisible();

    // Searching a host name matches their proposals and hides others.
    await proposals
      .getByRole("searchbox", { name: "Search", exact: true })
      .fill("Alice Test");
    await expect(row).toBeVisible();
    await expect(
      proposals
        .getByRole("listitem")
        .filter({ hasText: "Networking & Coffee Chat" })
    ).toHaveCount(0);
  });

  test("shows the last valid page when a stale page param is out of range @018-US1", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");
    await page
      .getByRole("listitem")
      .filter({ hasText: "Hackathon" })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Proposals");

    const proposals = page.getByRole("region", { name: "Proposals" });
    await expect(proposals).toBeVisible();

    // Simulate a stale bookmarked link pointing past the last page: the
    // server should redirect back to a valid page instead of rendering an
    // empty list.
    await page.goto(`${page.url()}?page=999`);
    await expect(proposals.getByRole("listitem").first()).toBeVisible();
  });

  test("can edit a proposal's title and hosts on the event detail page @018-US1", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");
    await page
      .getByRole("listitem")
      .filter({ hasText: "Hackathon" })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Proposals");

    const proposals = page.getByRole("region", { name: "Proposals" });
    // Use the seeded Panel proposal (not asserted by the list test) and revert
    // at the end so the shared seed data stays intact.
    const original = "Hackathon Panel: Industry Leaders Share Their Insights";
    const unique = uniqueSuffix();
    const edited = `Panel EDITED ${unique}`;

    await proposals
      .getByRole("listitem")
      .filter({ hasText: original })
      .getByRole("button", { name: /^Edit/ })
      .click();

    // Add a host through the searchable multi-select (opens on focus).
    await proposals.getByLabel("Hosts", { exact: true }).click();
    await page.keyboard.type("Alice");
    await page.getByRole("option", { name: "Alice Test" }).click();
    await page.keyboard.press("Escape");

    await proposals.getByLabel("Title*").fill(edited);
    await proposals.getByRole("button", { name: "Save", exact: true }).click();

    // Server refreshes; the renamed proposal shows the added host
    const editedRow = proposals
      .getByRole("listitem")
      .filter({ hasText: edited });
    await expect(editedRow).toBeVisible();
    await expect(editedRow).toContainText("Alice Test");

    // Revert title and hosts to keep the seed data clean for other tests
    await editedRow.getByRole("button", { name: /^Edit/ }).click();
    await proposals.getByRole("button", { name: "Remove Alice Test" }).click();
    await proposals.getByLabel("Title*").fill(original);
    await proposals.getByRole("button", { name: "Save", exact: true }).click();
    const revertedRow = proposals
      .getByRole("listitem")
      .filter({ hasText: original });
    await expect(revertedRow).toBeVisible();
    await expect(revertedRow).not.toContainText("Alice Test");
  });

  test("deletes a proposal via named confirm @018-US1", async ({ page }) => {
    // Create a fresh proposal so we never permanently delete seeded data
    await page.goto("/Hackathon/proposals");
    await selectUser(page, /Bob Test/i);
    await page.getByRole("link", { name: /Add Proposal/i }).click();
    const title = `E2E Delete Test ${uniqueSuffix()}`;
    await page.getByLabel("Title").fill(title);
    await Promise.all([
      page.waitForURL(/\/Hackathon\/proposals$/),
      page.getByRole("button", { name: "Submit" }).click(),
    ]);

    // Switch to admin and delete the proposal we just created
    await adminLogin(page);
    await page.goto("/admin/events");
    await page
      .getByRole("listitem")
      .filter({ hasText: "Hackathon" })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Proposals");

    const proposals = page.getByRole("region", { name: "Proposals" });
    const row = proposals.getByRole("listitem").filter({ hasText: title });
    await expect(row).toBeVisible();

    await row.getByRole("button", { name: /^Delete/ }).click();

    // Named confirm: the button is gated on typing the exact title
    const confirmBtn = proposals.getByRole("button", {
      name: "Confirm delete",
    });
    await expect(confirmBtn).toBeDisabled();
    await proposals
      .getByLabel("Type the proposal title to confirm")
      .fill(title);
    await expect(confirmBtn).toBeEnabled();
    await confirmBtn.click();

    // The proposal is gone after the server refresh
    await expect(
      proposals.getByRole("listitem").filter({ hasText: title })
    ).toHaveCount(0);
  });
});

test.describe("Admin UI sessions", () => {
  test("lists sessions with host, time and location on the event detail page @018-US2", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");

    // Web Unconference is seeded with an opening keynote (read-only assertion).
    await page
      .getByRole("listitem")
      .filter({ hasText: "Web Unconference" })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Sessions");

    const sessions = page.getByRole("region", { name: "Sessions" });
    await expect(sessions).toBeVisible();

    const row = sessions.getByRole("listitem").filter({
      hasText: "Opening Keynote - Web Unconference",
    });
    await expect(row).toBeVisible();
    // Keynote is hosted by a seeded guest and placed in the first location
    await expect(row).toContainText("Test");

    // Server-side search: a title substring narrows to one row and the URL
    // carries the query.
    await sessions
      .getByRole("searchbox", { name: "Search", exact: true })
      .fill("Opening Keynote");
    await expect(page).toHaveURL(/[?&]q=/);
    await expect(sessions.getByRole("listitem")).toHaveCount(1);
    await expect(row).toBeVisible();

    // Searching a host name matches their sessions and hides others.
    await sessions
      .getByRole("searchbox", { name: "Search", exact: true })
      .fill("Charlie Test");
    await expect(row).toBeVisible();
    await expect(
      sessions.getByRole("listitem").filter({ hasText: "Lunch Break" })
    ).toHaveCount(0);
  });

  test("shows the last valid page when a stale page param is out of range @018-US2", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");
    await page
      .getByRole("listitem")
      .filter({ hasText: "Web Unconference" })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Sessions");

    const sessions = page.getByRole("region", { name: "Sessions" });
    await expect(sessions).toBeVisible();

    // Simulate a stale bookmarked link pointing past the last page: the
    // server should redirect back to a valid page instead of rendering an
    // empty list.
    await page.goto(`${page.url()}?page=999`);
    await expect(sessions.getByRole("listitem").first()).toBeVisible();
  });

  test("can edit a session on the event detail page @018-US2", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");
    // Hackathon's keynote is not asserted by other specs; edit + revert.
    await page
      .getByRole("listitem")
      .filter({ hasText: "Hackathon" })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Sessions");

    const sessions = page.getByRole("region", { name: "Sessions" });
    const original = "Opening Keynote - Hackathon";
    const edited = `Keynote EDITED ${uniqueSuffix()}`;

    await sessions
      .getByRole("listitem")
      .filter({ hasText: original })
      .getByRole("button", { name: /^Edit/ })
      .click();

    await sessions.getByLabel("Title*").fill(edited);
    await sessions.getByRole("button", { name: "Save", exact: true }).click();

    await expect(
      sessions.getByRole("listitem").filter({ hasText: edited })
    ).toBeVisible();

    // Revert to keep the shared seed data intact
    await sessions
      .getByRole("listitem")
      .filter({ hasText: edited })
      .getByRole("button", { name: /^Edit/ })
      .click();
    await sessions.getByLabel("Title*").fill(original);
    await sessions.getByRole("button", { name: "Save", exact: true }).click();
    await expect(
      sessions.getByRole("listitem").filter({ hasText: original })
    ).toBeVisible();
  });

  test("creates a session and deletes it again @018-US2", async ({ page }) => {
    await adminLogin(page);
    await page.goto("/admin/events");
    await page
      .getByRole("listitem")
      .filter({ hasText: "Hackathon" })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Sessions");

    const sessions = page.getByRole("region", { name: "Sessions" });
    const title = `Lunch Blocker ${uniqueSuffix()}`;

    await sessions.getByRole("button", { name: "Add session" }).click();
    await sessions.getByLabel("Title*").fill(title);
    await sessions.getByLabel("Blocker").check();

    const rooms = sessions.getByRole("group", { name: "Locations" });
    await rooms.getByRole("checkbox", { name: "All locations" }).check();
    for (const box of await rooms.getByRole("checkbox").all()) {
      await expect(box).toBeChecked();
    }

    // Pick a host through the searchable multi-select (opens on focus).
    await sessions.getByRole("combobox", { name: "Hosts" }).click();
    await page.keyboard.type("Alice");
    await page.getByRole("option", { name: "Alice Test" }).click();
    await page.keyboard.press("Escape");

    await sessions.getByRole("button", { name: "Create", exact: true }).click();

    // Search for the unique title so pagination cannot hide the new row. Wait
    // for the single-result list to commit before clicking into the row: the
    // list is sorted by title, so the row moves when the search commits, and a
    // click straddling that reflow is swallowed (mouseup lands elsewhere).
    await sessions
      .getByRole("searchbox", { name: "Search", exact: true })
      .fill(title);
    await expect(sessions.getByRole("listitem")).toHaveCount(1);
    const row = sessions.getByRole("listitem").filter({ hasText: title });
    await expect(row).toBeVisible();
    await expect(row).toContainText("blocker");
    await expect(row).toContainText("admin-managed");
    await expect(row).toContainText("Alice Test");
    await expect(row).not.toContainText("· —");

    // Clean up so the shared seed stays stable for other tests.
    await row.getByRole("button", { name: /^Delete/ }).click();
    await sessions.getByLabel("Type the session title to confirm").fill(title);
    await sessions.getByRole("button", { name: "Confirm delete" }).click();
    await expect(row).toHaveCount(0);
  });

  test("hosting a session adds a guest from outside the event, after a confirmation @023-US4", async ({
    page,
  }) => {
    await adminLogin(page);
    await gotoUsers(page);
    const unique = uniqueSuffix();
    const name = `Outside Host ${unique}`;
    await page.getByLabel("Name", { exact: true }).fill(name);
    await page.getByLabel("Email").fill(`outside-${unique}@test.example`);
    await page.getByRole("button", { name: "Add user" }).click();
    await expect(page.getByLabel("Name", { exact: true })).toHaveValue("");
    await expect(await findUser(page, name)).toBeVisible();

    await page.goto("/admin/events");
    await page
      .getByRole("listitem")
      .filter({ hasText: "Hackathon" })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Sessions");
    const sessions = page.getByRole("region", { name: "Sessions" });
    const title = `Outside Hosted ${unique}`;

    await sessions.getByRole("button", { name: "Add session" }).click();
    await sessions.getByLabel("Title*").fill(title);
    await sessions.getByLabel("Blocker").check();
    await sessions.getByRole("combobox", { name: "Hosts" }).click();
    // The whole name: the picker shows 20 matches, and earlier attempts
    // (retries) leave other "Outside Host" users behind.
    await page.keyboard.type(name);
    await page.getByRole("option", { name }).click();
    await page.keyboard.press("Escape");
    await sessions.getByRole("button", { name: "Create", exact: true }).click();

    const dialog = page.getByRole("dialog", { name: "Add to this event?" });
    await expect(dialog).toContainText(`Add ${name} to this event?`);
    await dialog.getByRole("button", { name: "Add", exact: true }).click();

    await sessions
      .getByRole("searchbox", { name: "Search", exact: true })
      .fill(title);
    await expect(sessions.getByRole("listitem")).toHaveCount(1);
    const row = sessions.getByRole("listitem").filter({ hasText: title });
    await expect(row).toContainText(name);

    await row.getByRole("button", { name: /^Delete/ }).click();
    await sessions.getByLabel("Type the session title to confirm").fill(title);
    await sessions.getByRole("button", { name: "Confirm delete" }).click();
    await expect(
      sessions.getByRole("listitem").filter({ hasText: title })
    ).toHaveCount(0);

    // The user is now a member of the shared seeded event: keep the seed stable.
    await gotoUsers(page);
    const user = await findUser(page, name);
    await user.getByRole("button", { name: "Delete", exact: true }).click();
    await user.getByRole("button", { name: "Confirm delete" }).click();
    await expect(user).toHaveCount(0);
  });

  test("shows a rejected new session's error in its form @018-US2", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");
    await page
      .getByRole("listitem")
      .filter({ hasText: "Hackathon" })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Sessions");
    const sessions = page.getByRole("region", { name: "Sessions" });

    await sessions.getByRole("button", { name: "Add session" }).click();
    const form = sessions.getByRole("form", { name: "New session" });
    await form.getByLabel("Title*").fill(`Backwards ${uniqueSuffix()}`);
    await form.getByLabel("Day").selectOption({ index: 1 });
    await form.getByLabel(/^Start/).fill("11:00");
    await form.getByLabel(/^End/).fill("10:00");
    await form.getByLabel(/^Break before/).uncheck();
    await form.getByRole("button", { name: "Create", exact: true }).click();

    await expect(form.getByRole("alert")).toContainText(
      "End time must be after start time"
    );
  });

  test("adds the break before a new session unless told not to @018-US2", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");
    await page
      .getByRole("listitem")
      .filter({ hasText: "Hackathon" })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Sessions");
    const sessions = page.getByRole("region", { name: "Sessions" });

    const create = async (title: string, breakBefore: boolean) => {
      await sessions.getByRole("button", { name: "Add session" }).click();
      await sessions.getByLabel("Title*").fill(title);
      await sessions.getByLabel("Day").selectOption({ index: 1 });
      await sessions.getByLabel(/^Start/).fill("10:00");
      await sessions.getByLabel(/^End/).fill("11:00");
      const breakBox = sessions.getByLabel(/^Break before/);
      await expect(breakBox).toBeChecked();
      if (!breakBefore) await breakBox.uncheck();
      await expect(
        sessions.getByText(`Starts at ${breakBefore ? "10:10" : "10:00"}`)
      ).toBeVisible();
      await sessions
        .getByRole("button", { name: "Create", exact: true })
        .click();
      await expect(sessions.getByLabel("Title*")).toHaveCount(0);
    };

    const suffix = uniqueSuffix();
    const withBreak = `Talk ${suffix}`;
    const keynote = `Keynote ${suffix}`;
    await create(withBreak, true);
    await create(keynote, false);

    const search = sessions.getByRole("searchbox", {
      name: "Search",
      exact: true,
    });
    for (const [title, start] of [
      [withBreak, "10:10"],
      [keynote, "10:00"],
    ]) {
      await search.fill(title);
      await expect(sessions.getByRole("listitem")).toHaveCount(1);
      const row = sessions.getByRole("listitem").filter({ hasText: title });
      await expect(row).toContainText(
        new RegExp(`T${start} – \\d{4}-\\d{2}-\\d{2}T11:00`)
      );
      await row.getByRole("button", { name: /^Delete/ }).click();
      await sessions
        .getByLabel("Type the session title to confirm")
        .fill(title);
      await sessions.getByRole("button", { name: "Confirm delete" }).click();
      await expect(row).toHaveCount(0);
    }
  });

  test("takes a new session's capacity from its room until one is typed @018-US2", async ({
    page,
  }) => {
    await adminLogin(page);
    await page.goto("/admin/events");
    await page
      .getByRole("listitem")
      .filter({ hasText: "Hackathon" })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Sessions");
    const sessions = page.getByRole("region", { name: "Sessions" });

    await sessions.getByRole("button", { name: "Add session" }).click();
    const form = sessions.getByRole("form", { name: "New session" });
    const rooms = form.getByRole("group", { name: "Locations" });
    const capacity = form.getByLabel("Capacity");

    await rooms.getByRole("checkbox", { name: "Workshop Room" }).check();
    await expect(capacity).toHaveValue("30");
    await rooms.getByRole("checkbox", { name: "Boardroom" }).check();
    await expect(capacity).toHaveValue("0");
    await rooms.getByRole("checkbox", { name: "Workshop Room" }).uncheck();
    await expect(capacity).toHaveValue("10");

    await capacity.fill("12");
    await rooms.getByRole("checkbox", { name: "Main Hall" }).check();
    await expect(capacity).toHaveValue("12");
  });

  test("duplicates a session onto another day @018-US2", async ({ page }) => {
    await adminLogin(page);
    await page.goto("/admin/events");
    await page
      .getByRole("listitem")
      .filter({ hasText: "Hackathon" })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Sessions");
    const sessions = page.getByRole("region", { name: "Sessions" });
    const title = `Lunch ${uniqueSuffix()}`;

    await sessions.getByRole("button", { name: "Add session" }).click();
    const form = sessions.getByRole("form", { name: "New session" });
    await form.getByLabel("Title*").fill(title);
    await form.getByLabel("Blocker").check();
    await form.getByLabel("Day").selectOption({ index: 1 });
    await form.getByLabel(/^Start/).fill("12:30");
    await form.getByLabel(/^End/).fill("13:30");
    await form.getByRole("button", { name: "Create", exact: true }).click();
    await expect(form).toHaveCount(0);

    await sessions
      .getByRole("searchbox", { name: "Search", exact: true })
      .fill(title);
    // The new session can already be on the unfiltered first page; a search
    // landing after Duplicate would reset the copy's form.
    await expect(sessions.getByText("1 result", { exact: true })).toBeVisible();
    const rows = sessions.getByRole("listitem").filter({ hasText: title });
    await expect(rows).toHaveCount(1);
    await rows.getByRole("button", { name: `Duplicate ${title}` }).click();

    const copy = sessions.getByRole("form", { name: `Copy of ${title}` });
    await expect(copy.getByLabel("Title*")).toHaveValue(title);
    await expect(copy.getByLabel("Blocker")).toBeChecked();
    await expect(copy.getByLabel(/^Start/)).toHaveValue("12:30");
    await copy.getByLabel("Day").selectOption({ index: 2 });
    await copy.getByRole("button", { name: "Create", exact: true }).click();

    await expect(rows).toHaveCount(2);
    const dates = (await rows.allTextContents()).map(
      (text) => /(\d{4}-\d{2}-\d{2})T12:30/.exec(text)?.[1]
    );
    expect(dates.every(Boolean)).toBe(true);
    expect(new Set(dates).size).toBe(2);

    for (let i = 0; i < 2; i++) {
      await rows
        .first()
        .getByRole("button", { name: /^Delete/ })
        .click();
      await sessions
        .getByLabel("Type the session title to confirm")
        .fill(title);
      await sessions.getByRole("button", { name: "Confirm delete" }).click();
      await expect(rows).toHaveCount(1 - i);
    }
  });

  test("deletes a session via named confirm @018-US2", async ({ page }) => {
    await adminLogin(page);
    await page.goto("/admin/events");
    // Open Source Summit's keynote is not referenced by other specs, so it is
    // safe to permanently delete from the shared seed.
    await page
      .getByRole("listitem")
      .filter({ hasText: "Open Source Summit" })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Sessions");

    const sessions = page.getByRole("region", { name: "Sessions" });
    const title = "Opening Keynote - Open Source Summit";
    const row = sessions.getByRole("listitem").filter({ hasText: title });
    await expect(row).toBeVisible();

    await row.getByRole("button", { name: /^Delete/ }).click();

    const confirmBtn = sessions.getByRole("button", { name: "Confirm delete" });
    await expect(confirmBtn).toBeDisabled();
    await sessions.getByLabel("Type the session title to confirm").fill(title);
    await expect(confirmBtn).toBeEnabled();
    await confirmBtn.click();

    await expect(
      sessions.getByRole("listitem").filter({ hasText: title })
    ).toHaveCount(0);
  });

  test("removes an RSVP from a session via standard confirm @018-US3", async ({
    page,
  }) => {
    // Create the RSVP to remove through the public UI first. Yuki Tanaka is
    // guaranteed a clean "no prior RSVP" state on the keynote by the seed and
    // is used by no other spec (Bob Test's keynote slot belongs to
    // rsvp.spec.ts).
    await page.goto("/Web-Unconference");
    // Open the header name picker, then filter to Yuki (who sorts last and
    // would otherwise fall outside the combobox's visible options).
    await page.getByRole("button", { name: /your name/i }).click();
    await page.getByLabel("My name is:").click();
    await page.keyboard.type("Yuki Tanaka");
    await page.getByRole("option", { name: /Yuki Tanaka/i }).click();
    await page
      .getByRole("link", { name: /Opening Keynote/ })
      .first()
      .click();
    const dialog = page.getByRole("dialog", { name: "Session details" });
    await dialog.getByRole("button", { name: "RSVP", exact: true }).click();
    await expect(dialog.getByRole("button", { name: "Un-RSVP" })).toBeVisible();

    // Remove it again as admin
    await adminLogin(page);
    await page.goto("/admin/events");
    await page
      .getByRole("listitem")
      .filter({ hasText: "Web Unconference" })
      .getByRole("link", { name: "Manage" })
      .click();
    await openEventTab(page, "Sessions");

    const sessions = page.getByRole("region", { name: "Sessions" });
    const row = sessions
      .getByRole("listitem")
      .filter({ hasText: "Opening Keynote - Web Unconference" });
    await expect(row).toBeVisible();

    // Expand the RSVPs disclosure and remove Yuki Tanaka
    await row.getByText(/^RSVPs \(/).click();
    await expect(row.getByText("Yuki Tanaka")).toBeVisible();
    await row.getByRole("button", { name: "Remove RSVP Yuki Tanaka" }).click();
    await row.getByRole("button", { name: "Confirm" }).click();

    await expect(row.getByText("Yuki Tanaka")).toHaveCount(0);
  });
});

async function makeImage(width: number, height: number): Promise<Buffer> {
  return sharp({
    create: { width, height, channels: 3, background: { r: 90, g: 60, b: 30 } },
  })
    .png()
    .toBuffer();
}

async function deleteLocation(page: Page, name: string) {
  const region = page.getByRole("region", { name: "Locations" });
  const row = region.getByRole("listitem").filter({ hasText: name });
  await row.getByRole("button", { name: "Delete", exact: true }).click();
  await row.getByLabel("Location name confirmation").fill(name);
  await row.getByRole("button", { name: "Confirm delete" }).click();
  await expect(row).toHaveCount(0);
}

test.describe("Admin UI locations", () => {
  // These tests share the locations table and affect each other's sortIndex
  // calculations, so they must run serially.
  test.describe.configure({ mode: "serial" });

  // Reaching the page through the nav only ever renders it in the browser;
  // reloading is the one route that also renders it on the server, so it is
  // what catches browser-only globals leaking into module scope.
  test("renders on the server when reloaded @017-US1", async ({ page }) => {
    await adminLogin(page);
    await gotoLocations(page);
    // A reload that cuts off a location photo mid-download makes Firefox log
    // "Image corrupt or truncated", which the console guard fails on.
    await expect
      .poll(() =>
        page.evaluate(() => [...document.images].every((img) => img.complete))
      )
      .toBe(true);

    const response = await page.reload();
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("button", { name: "New location" })
    ).toBeVisible();
  });

  test("reports invalid fields individually @017-US1", async ({ page }) => {
    await adminLogin(page);
    await gotoLocations(page);
    const region = page.getByRole("region", { name: "Locations" });

    await region.getByRole("button", { name: "New location" }).click();
    await region.getByLabel("Capacity").fill("");
    await region.getByRole("button", { name: "Add location" }).click();
    // Each message shows twice: inline at its field, and in the summary by
    // the submit button.
    await expect(region.getByText("Name is required").first()).toBeVisible();
    await expect(
      region.getByText("Capacity must be a non-negative whole number").first()
    ).toBeVisible();

    // A fractional capacity must produce the same message rather than the
    // browser's own step-mismatch bubble.
    await region.getByLabel("Name*").fill("Half a room");
    await region.getByLabel("Capacity").fill("1.5");
    await region.getByRole("button", { name: "Add location" }).click();
    await expect(region.getByText("Name is required")).toHaveCount(0);
    await expect(
      region.getByText("Capacity must be a non-negative whole number").first()
    ).toBeVisible();

    await region.getByRole("button", { name: "Cancel" }).click();
  });

  test("can create, edit, reorder, and delete locations @017-US1", async ({
    page,
  }) => {
    await adminLogin(page);
    await gotoLocations(page);
    const region = page.getByRole("region", { name: "Locations" });

    const unique = uniqueSuffix();
    const nameA = `E2E Room A ${unique}`;
    const nameB = `E2E Room B ${unique}`;

    // Create a location with details and an event assignment
    await region.getByRole("button", { name: "New location" }).click();
    await region.getByLabel("Name*").fill(nameA);
    await region.getByLabel("Capacity").fill("25");
    await region.getByLabel("Bookable").check();
    await region.getByLabel("Hackathon").check();
    await region.getByRole("button", { name: "Add location" }).click();

    const rowA = region.getByRole("listitem").filter({ hasText: nameA });
    await expect(rowA).toBeVisible();
    await expect(rowA.getByText("max 25 · bookable · Hackathon")).toBeVisible();

    // Create a second location; new locations are appended at the end
    await region.getByRole("button", { name: "New location" }).click();
    await region.getByLabel("Name*").fill(nameB);
    await region.getByRole("button", { name: "Add location" }).click();
    const myRows = region
      .getByRole("listitem")
      .filter({ hasText: `${unique}` });
    await expect(myRows).toHaveCount(2);
    await expect(myRows.first()).toContainText(nameA);

    // Reorder: move B above A
    await region.getByRole("button", { name: `Move ${nameB} up` }).click();
    await expect(myRows.first()).toContainText(nameB);

    // Edit A
    const renamed = `${nameA} Renamed`;
    await rowA.getByRole("button", { name: "Edit" }).click();
    const editForm = region
      .getByRole("listitem")
      .filter({ has: page.getByRole("button", { name: "Save" }) });
    await editForm.getByLabel("Name*").fill(renamed);
    await editForm.getByRole("button", { name: "Save" }).click();
    await expect(
      region.getByRole("listitem").filter({ hasText: renamed })
    ).toBeVisible();

    // Deleting requires typing the location name
    const rowRenamed = region
      .getByRole("listitem")
      .filter({ hasText: renamed });
    await rowRenamed
      .getByRole("button", { name: "Delete", exact: true })
      .click();
    await expect(rowRenamed.getByText(/Type the location name/)).toBeVisible();
    const confirmButton = rowRenamed.getByRole("button", {
      name: "Confirm delete",
    });
    await expect(confirmButton).toBeDisabled();
    await rowRenamed
      .getByLabel("Location name confirmation")
      .fill("wrong name");
    await expect(confirmButton).toBeDisabled();
    await rowRenamed.getByLabel("Location name confirmation").fill(renamed);
    await confirmButton.click();
    await expect(rowRenamed).toHaveCount(0);

    await deleteLocation(page, nameB);
  });

  test("uploads a location image and rejects invalid ones @017-US2", async ({
    page,
  }) => {
    await adminLogin(page);
    await gotoLocations(page);
    const region = page.getByRole("region", { name: "Locations" });

    // A seeded room photo, which ships in public/ rather than the uploads
    // volume — the other way an image can reach this page.
    await expectImageLoaded(region.getByRole("img", { name: "Main Hall" }));

    const name = `E2E Photo Room ${uniqueSuffix()}`;
    await region.getByRole("button", { name: "New location" }).click();
    await region.getByLabel("Name*").fill(name);

    await region.getByLabel("Image", { exact: true }).setInputFiles({
      name: "room.png",
      mimeType: "image/png",
      buffer: Buffer.from("not a picture"),
    });
    const crop = page.getByRole("dialog", { name: "Choose the part to show" });
    await expect(crop.getByText("cannot be shown here")).toBeVisible();
    await crop.getByRole("button", { name: "Use this part" }).click();
    await region.getByRole("button", { name: "Add location" }).click();
    // Reported inline and repeated in the summary by the submit button.
    await expect(
      page.getByText("File is not a valid image").first()
    ).toBeVisible();

    // Any shape is accepted: the organizer picks the 4:3 part to keep.
    await region.getByLabel("Image", { exact: true }).setInputFiles({
      name: "room.png",
      mimeType: "image/png",
      buffer: await makeImage(800, 800),
    });
    await crop.getByRole("button", { name: "Use this part" }).click();
    // The location was kept without its image, so the form now saves it.
    await region.getByRole("button", { name: "Save", exact: true }).click();
    const row = region.getByRole("listitem").filter({ hasText: name });
    await expect(row).toBeVisible();
    // Loaded, not just present: this page runs on the admin cookie alone, so
    // an image gated on the site cookie would show up here as a broken box.
    await expectImageLoaded(row.getByRole("img", { name }));

    await deleteLocation(page, name);
  });
});
