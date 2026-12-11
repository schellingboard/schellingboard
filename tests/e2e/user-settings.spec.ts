import { login } from "./helpers/auth";
import { expect, test } from "./helpers/fixtures";
import { selectUser } from "./helpers/user";

test("header user menu reaches profile, edit profile, and settings @013-US5", async ({
  page,
}) => {
  await login(page);
  await page.goto("/Hackathon/proposals");
  await selectUser(page, /Amara Okafor/i);

  await page.getByRole("button", { name: /your name/i }).click();
  await page.getByRole("menuitem", { name: /my profile/i }).click();
  const profile = page.getByRole("dialog");
  await expect(
    profile.getByRole("heading", { level: 1, name: "Amara Okafor" })
  ).toBeVisible();
  await profile.getByRole("button", { name: "Close" }).click();

  await page.getByRole("button", { name: /your name/i }).click();
  await page.getByRole("menuitem", { name: /edit profile/i }).click();
  await expect(
    page.getByRole("heading", { name: /edit profile/i })
  ).toBeVisible();
  await expect(page.getByText(/email me when/i)).toHaveCount(0);

  await page.getByRole("button", { name: /your name/i }).click();
  await page.getByRole("menuitem", { name: /settings/i }).click();
  await expect(page.getByRole("heading", { name: "Settings" })).toBeVisible();
  // Switching names is unauthenticated, so the stored email address must
  // never be rendered — anyone could impersonate a guest and read it.
  await expect(page.getByText("amara.okafor@example.com")).toHaveCount(0);
});

test("email preferences persist @013-US5", async ({ page }) => {
  test.skip(
    !process.env.SMTP_URL && !process.env.SMTP_HOST,
    "SMTP is not configured — email settings are hidden (see docs/dev/testing.md)"
  );

  await login(page);
  await page.goto("/Hackathon/proposals");
  await selectUser(page, "Amara Okafor");
  await page.getByRole("button", { name: /your name/i }).click();
  await page.getByRole("menuitem", { name: /settings/i }).click();
  await expect(page.getByRole("heading", { name: "Settings" })).toBeVisible();

  const rsvpToggle = page.getByLabel(/RSVP.d to changes time or location/i);
  await expect(rsvpToggle).toBeChecked();
  await expect(
    page.getByLabel(/comments on a proposal I.m hosting/i)
  ).toBeChecked();
  await expect(
    page.getByLabel(/comments on a session I.m hosting/i)
  ).toBeChecked();
  await expect(page.getByLabel(/comments on my profile/i)).toBeChecked();
  await expect(
    page.getByLabel(
      /comments on a proposal, session or profile I.ve commented on/i
    )
  ).not.toBeChecked();
  const headsUpToggle = page.getByLabel(/hosting starts in an hour/i);
  await expect(headsUpToggle).toBeChecked();
  const countToggle = page.getByLabel(/record how many people attended/i);
  await expect(countToggle).toBeChecked();

  await rsvpToggle.uncheck();
  await countToggle.uncheck();
  await page.getByRole("button", { name: /^Save$/ }).click();
  const savedStatus = page
    .getByRole("form", { name: "Email settings" })
    .getByRole("status");
  await expect(savedStatus).toHaveText("Saved");
  await expect(savedStatus).toBeVisible();

  await page.getByLabel(/hosting changes time or location/i).uncheck();
  await expect(savedStatus).toBeHidden();

  await page.reload();
  await expect(
    page.getByLabel(/RSVP.d to changes time or location/i)
  ).not.toBeChecked();
  await expect(
    page.getByLabel(/record how many people attended/i)
  ).not.toBeChecked();
  await expect(page.getByLabel(/hosting starts in an hour/i)).toBeChecked();
});

test("settings page asks to select a name when none is chosen @013-US5", async ({
  page,
}) => {
  await login(page);
  await page.goto("/settings");

  await expect(
    page.getByText("Select your name to change your settings.")
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Settings" })).toHaveCount(0);
});
