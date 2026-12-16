// A copy of tests/e2e/helpers/{auth,user,admin}.ts, kept so the video needs
// nothing from the root install. When a capture fails to sign in, compare.

import { expect, type Locator, type Page } from "@playwright/test";

const ADMIN_USERNAME = "site-admin";
const ADMIN_PASSWORD = "schelling";

export async function login(page: Page, password: string) {
  const passwordInput = page.getByLabel("Password", { exact: true });
  if (!(await passwordInput.isVisible())) {
    await page.goto("/");
    if (new URL(page.url()).pathname !== "/login") return;
  }
  await passwordInput.fill(password);
  await page.click('button[type="submit"]');
  await expect(passwordInput).toBeHidden();
  await page.waitForLoadState("load");
}

// The header's buttons can be clicked before React hydrates them, and such a
// click is dropped; clicking again until the target opens is what works.
async function tapUntilOpen(trigger: Locator, opened: Locator) {
  await expect(async () => {
    if (!(await opened.isVisible())) await trigger.click();
    await expect(opened).toBeVisible({ timeout: 2000 });
  }).toPass();
}

export async function selectUser(page: Page, name: string, password: string) {
  const nameBox = page.getByLabel("My name is:");
  const chip = page.getByRole("button", { name: /your name/i });
  const logOut = page.getByRole("menuitem", { name: "Log out" });
  await tapUntilOpen(chip, logOut.or(nameBox));
  if (await logOut.isVisible()) {
    await logOut.click();
    await page.waitForURL((url) => url.pathname === "/login");
    await login(page, password);
    await tapUntilOpen(chip, nameBox);
  }
  await nameBox.fill(name);
  await page.getByRole("option", { name }).click();
  await expect(nameBox).toBeHidden();
  await expect(
    page.getByRole("button", { name: /^Your name: / })
  ).toBeVisible();
}

export async function adminLogin(page: Page, password: string) {
  await page.goto("/admin");
  const identifier = page.getByLabel("Email or username");
  const sitePassword = page.getByLabel("Password", { exact: true });
  const events = page.getByRole("heading", { name: "Events" });
  await expect(identifier.or(sitePassword).or(events)).toBeVisible();
  if (await sitePassword.isVisible()) await login(page, password);

  await expect(identifier.or(events)).toBeVisible();
  if (await identifier.isVisible()) {
    const submit = page.getByRole("button", { name: "Log in" });
    // A value typed before hydration shows in the field but not in the form's
    // state, so fill until the form accepts it.
    await expect(async () => {
      await identifier.fill("");
      await identifier.fill(ADMIN_USERNAME);
      const adminPassword = page.getByLabel("Password or emailed code");
      await adminPassword.fill("");
      await adminPassword.fill(ADMIN_PASSWORD);
      await expect(submit).toBeEnabled({ timeout: 2000 });
    }).toPass();
    await submit.click();
  }
  await expect(page).toHaveURL(/\/admin\/events$/);
  await expect(events).toBeVisible();
}
