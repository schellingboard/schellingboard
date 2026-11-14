import { expect, Page } from "@playwright/test";

// The seeded site admin (scripts/seed/data/guests.ts).
const ADMIN_USERNAME = "site-admin";
const ADMIN_PASSWORD = "schelling";

/**
 * Opens /admin as the seeded site admin, signing in on the way. Ends on the
 * events list.
 */
export async function adminLogin(page: Page) {
  await page.goto("/admin");
  const identifier = page.getByLabel("Email or username");
  const events = page.getByRole("heading", { name: "Events" });
  await expect(identifier.or(events)).toBeVisible();
  if (await identifier.isVisible()) {
    const submit = page.getByRole("button", { name: "Log in" });
    // Filled twice: a value typed before hydration shows in the field but not
    // in the form's state, and filling it again unchanged sends no event.
    await expect(async () => {
      await identifier.fill("");
      await identifier.fill(ADMIN_USERNAME);
      const password = page.getByLabel("Password or emailed code");
      await password.fill("");
      await password.fill(ADMIN_PASSWORD);
      await expect(submit).toBeEnabled({ timeout: 2000 });
    }).toPass();
    await submit.click();
  }
  await expect(page).toHaveURL(/\/admin\/events$/);
  await expect(events).toBeVisible();
}
