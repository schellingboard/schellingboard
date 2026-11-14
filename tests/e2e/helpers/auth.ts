import { Page } from "@playwright/test";

/** Opens the site. The app asks for no site password; this keeps the specs' common entry point. */
export async function login(page: Page) {
  await page.goto("/");
}

export async function loginAndGoto(page: Page, path: string) {
  await page.goto(path);
}
