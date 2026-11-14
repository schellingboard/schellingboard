import { adminLogin } from "./helpers/admin";
import { expect, test } from "./helpers/fixtures";
import { uniqueSuffix } from "./helpers/unique";

test("a guest protects their name, then deletes their account and is signed out @023-US8", async ({
  page,
  browser,
}) => {
  const unique = uniqueSuffix();
  const guestName = `E2E Leaving ${unique}`;
  const eventName = `E2E Leaving Event ${unique}`;

  await adminLogin(page);
  await page.goto("/admin/users");
  await page.getByLabel("Name", { exact: true }).fill(guestName);
  await page.getByLabel("Username", { exact: true }).fill(`lv-${unique}`);
  await page.getByRole("button", { name: "Add user" }).click();
  await expect(
    page.getByRole("listitem").filter({ hasText: guestName })
  ).toBeVisible();

  await page.goto("/admin/events");
  await page.getByRole("button", { name: "New event" }).click();
  await page.getByLabel("Name*").fill(eventName);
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
  const guests = page.getByRole("region", { name: "Guests" });
  await guests.getByPlaceholder("Search name or email…").fill(guestName);
  const row = guests.getByRole("row").filter({ hasText: guestName });
  const assign = row.getByRole("checkbox", { name: /^Assign / });
  await assign.click();
  await expect(assign).toBeChecked();
  await row.getByRole("button", { name: `New link for ${guestName}` }).click();
  const link = await row
    .getByRole("textbox", { name: `Join link for ${guestName}` })
    .inputValue();

  const attendee = await browser.newContext();
  const visitor = await attendee.newPage();
  await visitor.goto(link);
  await expect(visitor).not.toHaveURL(/\/join\//);
  await visitor.goto("/");
  await visitor.getByRole("button", { name: /your name/i }).click();
  await visitor.getByRole("menuitem", { name: /settings/i }).click();

  const remove = visitor.getByRole("button", { name: "Delete my account" });
  await expect(remove).toBeDisabled();
  await expect(remove).toHaveAccessibleDescription(
    /Protect your name above first/
  );

  await visitor.getByRole("button", { name: "Set a password" }).click();
  await visitor
    .getByLabel("New password (at least 8 characters)")
    .fill("a long enough password");
  await visitor.getByRole("button", { name: "Set password" }).click();
  await expect(visitor.getByRole("status")).toHaveText("Password set");

  await remove.click();
  await expect(visitor.getByText("0 comments, 0 1-on-1s")).toBeVisible();
  const confirm = visitor.getByRole("button", { name: "Confirm delete" });
  await expect(confirm).toBeDisabled();
  await visitor.getByLabel("Type your name to confirm").fill(guestName);
  await confirm.click();

  await expect(visitor).toHaveURL(/\/$/);
  await expect(
    visitor.getByRole("link", { name: "Log in", exact: true })
  ).toBeVisible();
  await attendee.close();

  await page.goto("/admin/users");
  await expect(page.getByRole("heading", { name: "Users" })).toBeVisible();
  await expect(
    page.getByRole("listitem").filter({ hasText: guestName })
  ).toHaveCount(0);
});
