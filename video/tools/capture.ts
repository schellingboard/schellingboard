// Captures the app screens the video shows, in each language, into public/shots/<locale>/.
// Each PNG gets a JSON file with the boxes of the elements the camera and cursor go to.
//
//   make screenshots ARGS=--serve      # in another terminal: the seeded server
//   SCREENSHOTS_URL=http://localhost:1234 bun x tsx tools/capture.ts      # everything
//   SCREENSHOTS_URL=… bun x tsx tools/capture.ts de schedule             # one shot

import {
  type Browser,
  expect,
  firefox,
  type Locator,
  type Page,
} from "@playwright/test";
import fs from "fs";
import { DateTime } from "luxon";
import path from "path";

import { LOCALES } from "../src/timeline";
import type { Box } from "../src/types";
import { repoRoot, videoRoot } from "./paths";
import { adminLogin, login, selectUser } from "./sign-in";

const SITE_PASSWORD = "screenshots";
const ATTENDEE = "Hana Kobayashi";

// 1280x720 CSS px keeps the UI large enough to read in a video; 1.5x makes it 1080p.
const VIEWPORTS = {
  desktop: { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 },
  mobile: { viewport: { width: 360, height: 736 }, deviceScaleFactor: 2.5 },
};

function readCatalog(locale: string): Map<string, string> {
  const po = fs.readFileSync(
    path.join(repoRoot, "apps/web/locales", locale, "messages.po"),
    "utf8"
  );
  const catalog = new Map<string, string>();
  const unquote = (block: string) =>
    [...block.matchAll(/"((?:[^"\\]|\\.)*)"/g)]
      .map((m) => JSON.parse(`"${m[1]}"`) as string)
      .join("");
  for (const entry of po.split(/\n\s*\n/)) {
    const id = /^msgid ((?:".*"\n?)+)/m.exec(entry);
    const str = /^msgstr ((?:".*"\n?)+)/m.exec(entry);
    if (id && str && !/^msgctxt/m.test(entry)) {
      const value = unquote(str[1]);
      if (value) catalog.set(unquote(id[1]), value);
    }
  }
  return catalog;
}

type T = {
  (msgid: string): string;
  /** A translated message whose {placeholders} match anything. */
  re: (msgid: string, flags?: string) => RegExp;
};

function translator(locale: string): T {
  const catalog =
    locale === "en" ? new Map<string, string>() : readCatalog(locale);
  const placeholders = (id: string) => id.replace(/\{[^}]+\}/g, "{}");
  const loose = new Map(
    [...catalog].map(([id, str]) => [placeholders(id), str])
  );
  const t = ((msgid: string) =>
    catalog.get(msgid) ?? loose.get(placeholders(msgid)) ?? msgid) as T;
  t.re = (msgid, flags) =>
    new RegExp(
      "^" +
        t(msgid)
          .split(/\{[^}]+\}/)
          .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
          .join(".+") +
        "$",
      flags
    );
  return t;
}

type Ctx = {
  page: Page;
  t: T;
  boxes: Record<string, Locator>;
  /** Saves the page as it is now, with the boxes set so far, as `<name>.png`. */
  snap: (name: string) => Promise<void>;
};
type Shot = {
  name: string;
  kind?: keyof typeof VIEWPORTS;
  admin?: boolean;
  timezoneId?: string;
  /** Calls ctx.snap for each step it shows; without any, the page is saved at the end. */
  setup: (ctx: Ctx) => Promise<void>;
};

async function settle(page: Page) {
  await page.waitForLoadState("networkidle");
  await page.evaluate(() =>
    Promise.all(
      Array.from(document.images).map((img) =>
        img.complete ? Promise.resolve() : img.decode().catch(() => undefined)
      )
    )
  );
  await page.evaluate(() => (document.activeElement as HTMLElement)?.blur());
  await page.mouse.move(0, 0);
  await page.waitForTimeout(600);
}

const openEvent = async ({ page }: Ctx, event: string) => {
  await page.getByRole("link", { name: event, exact: true }).first().click();
  await page.waitForLoadState("networkidle");
};

const openProposals = async (ctx: Ctx, event: string) => {
  const { page, t } = ctx;
  await openEvent(ctx, event);
  const tab = page.getByRole("link", { name: t("Proposals"), exact: true });
  const list = page.getByRole("heading", {
    name: t.re("{eventName} Session Proposals", "i"),
  });
  await tab.or(list).first().waitFor();
  if (await tab.isVisible()) await tab.click();
  await page.waitForURL(/\/proposals/);
};

const openUserMenu = async ({ page, t }: Ctx, item: string) => {
  await page.getByRole("button", { name: t.re("Your name: {name}") }).click();
  await page.getByRole("menuitem", { name: t(item) }).click();
};

const clickable = (page: Page, name: string) =>
  page
    .getByRole("button", { name, exact: true })
    .or(page.getByRole("link", { name, exact: true }))
    .first();

const filterButton = (page: Page, text: string) =>
  page.getByRole("button").filter({ hasText: text }).first();

/** The grid's hour label, in 12- or 24-hour style depending on the language. */
const hourLabel = (hour: number) =>
  new RegExp(`^(${hour % 12 || 12} ?[AP]M|0?${hour}([:.]00)?( Uhr| h)?)$`);

const scrollTo = async (page: Page, target: Locator, offset = 150) => {
  await target.first().evaluate((el, o) => {
    el.scrollIntoView({ block: "start" });
    let box = el.parentElement;
    while (box && box.scrollTop === 0) box = box.parentElement;
    (box ?? document.scrollingElement)?.scrollBy(0, -o);
  }, offset);
};

// Hana starts out without the demo session, which has room and clashes with
// none of hers.
const DEMO_SESSION =
  "The Future of AI: Transforming Industries Through Machine Learning";
const CLASHING = "Design Systems: Creating Consistency at Scale";
const sessionOnGrid = (page: Page, title: string) =>
  page.getByText(title, { exact: true }).locator("visible=true").first();

const mySchedule = ({ page, t }: Ctx) =>
  page.getByRole("button", { name: t("My schedule"), exact: true });

const rsvpButtons = ({ page, t }: Ctx) => {
  const dialog = page.getByRole("dialog");
  return {
    dialog,
    rsvp: dialog.getByRole("button", { name: t("RSVP"), exact: true }),
    unRsvp: dialog.getByRole("button", { name: t("Un-RSVP"), exact: true }),
  };
};

const leaveSession = async (ctx: Ctx, title: string) => {
  await sessionOnGrid(ctx.page, title).click();
  const { dialog, rsvp, unRsvp } = rsvpButtons(ctx);
  await rsvp.or(unRsvp).first().waitFor();
  if (await unRsvp.isVisible()) {
    await unRsvp.click();
    await rsvp.waitFor();
  }
  await ctx.page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
};

const shots: Shot[] = [
  {
    name: "home",
    setup: async () => {},
  },
  {
    name: "proposals",
    setup: async (ctx) => {
      const { page, t, snap } = ctx;
      await openProposals(ctx, "Hackathon");
      ctx.boxes.add = clickable(page, t("Add Proposal"));
      ctx.boxes.ideas = clickable(page, t("Need ideas?"));
      ctx.boxes.hostWanted = filterButton(page, t("Host wanted"));
      await snap("proposals");

      await clickable(page, t("Add Proposal")).click();
      const title = page.getByLabel(t("Title")).first();
      await title.waitFor();
      await title.fill("Juggling for programmers");
      const ideas = page
        .getByRole("button", { name: t("Need ideas?"), exact: true })
        .last();
      ctx.boxes.title = title;
      ctx.boxes.ideas = ideas;
      await snap("proposal-form");

      await ideas.click();
      const dialog = page.getByRole("dialog").last();
      await dialog.waitFor();
      ctx.boxes.dialog = dialog;
      await snap("proposal-ideas");
    },
  },
  {
    name: "host-wanted",
    setup: async (ctx) => {
      const { page, t } = ctx;
      await openProposals(ctx, "Hackathon");
      const filter = filterButton(page, t("Host wanted"));
      await filter.click();
      await page.waitForTimeout(800);
      ctx.boxes.hostWanted = filter;
      ctx.boxes.firstRow = page.getByRole("row").nth(1);
    },
  },
  {
    name: "proposal-comments",
    setup: async (ctx) => {
      const { page } = ctx;
      await openProposals(ctx, "Hackathon");
      const dialog = page.getByRole("dialog");
      const count = dialog.getByRole("heading", { name: /^\d+ \S+$/ });
      for (let row = 1; row < 20; row++) {
        await page.getByRole("row").nth(row).getByRole("link").first().click();
        await count.waitFor();
        if (parseInt(await count.innerText()) >= 2) break;
        await page.keyboard.press("Escape");
        await dialog.waitFor({ state: "hidden" });
      }
      await count.scrollIntoViewIfNeeded();
      await count.evaluate((el) => el.scrollIntoView({ block: "start" }));
      ctx.boxes.dialog = dialog;
      ctx.boxes.comments = count;
    },
  },
  {
    name: "proposals-vote",
    setup: async (ctx) => {
      await openProposals(ctx, "Open Source Summit");
      ctx.boxes.vote = ctx.page
        .getByRole("row")
        .nth(1)
        .getByRole("button")
        .first();
    },
  },
  {
    name: "quick-voting",
    setup: async (ctx) => {
      const { page, t } = ctx;
      await openProposals(ctx, "Open Source Summit");
      await page.getByRole("link", { name: t("Go to Quick Voting!") }).click();
      await page.waitForURL(/quick-voting/);
      const heading = page.getByRole("heading", { name: /^[1-9]\d* \S+$/ });
      for (let i = 0; i < 25 && !(await heading.isVisible()); i++) {
        await page.getByRole("button", { name: t("Skip") }).click();
        await page.waitForTimeout(700);
      }
      await expect(heading).toBeVisible();
      ctx.boxes.interested = page.getByRole("button", {
        name: t("Interested"),
      });
      ctx.boxes.maybe = page.getByRole("button", { name: t("Maybe") });
      ctx.boxes.skip = page.getByRole("button", { name: t("Skip") });
      ctx.boxes.comments = heading;
      const progress = page.getByText(
        t.re("You have voted on {count} / {total} proposals")
      );
      ctx.boxes.progress = progress;
      const before = await progress.innerText();
      await ctx.snap("quick-voting");

      await page.getByRole("button", { name: t("Interested") }).click();
      await expect(progress).not.toHaveText(before);
      ctx.boxes.interested = page.getByRole("button", {
        name: t("Interested"),
      });
      ctx.boxes.maybe = page.getByRole("button", { name: t("Maybe") });
      await ctx.snap("quick-voting-next");
    },
  },
  {
    name: "schedule",
    setup: async (ctx) => {
      const { page, snap } = ctx;
      await openEvent(ctx, "Web Unconference");
      await leaveSession(ctx, DEMO_SESSION);
      await page.evaluate(() =>
        document.querySelectorAll("*").forEach((el) => el.scrollTo(0, 0))
      );
      ctx.boxes.session = sessionOnGrid(page, DEMO_SESSION);
      await snap("schedule");

      await sessionOnGrid(page, DEMO_SESSION).click();
      const { dialog, rsvp, unRsvp } = rsvpButtons(ctx);
      await rsvp.waitFor();
      ctx.boxes.rsvp = rsvp;
      ctx.boxes.title = dialog.getByRole("heading").first();
      await snap("session");

      await rsvp.click();
      await unRsvp.waitFor();
      ctx.boxes.rsvp = unRsvp;
      ctx.boxes.title = dialog.getByRole("heading").first();
      await snap("session-rsvp");

      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      ctx.boxes.mySchedule = mySchedule(ctx);
      await snap("schedule-top");

      await mySchedule(ctx).click();
      await page.waitForTimeout(800);
      ctx.boxes.mySchedule = mySchedule(ctx);
      ctx.boxes.session = sessionOnGrid(page, DEMO_SESSION);
      await snap("my-schedule");

      await scrollTo(page, page.getByText(hourLabel(12)), 120);
      ctx.boxes.lunch = page.getByText("Lunch Break").locator("visible=true");
      ctx.boxes.clash = sessionOnGrid(page, CLASHING);
      await snap("my-schedule-later");
    },
  },
  {
    name: "availability",
    setup: async (ctx) => {
      const { page, t } = ctx;
      await openUserMenu(ctx, "Settings");
      const heading = page.getByRole("heading", {
        name: t("1-on-1s"),
        exact: true,
      });
      await heading.waitFor();
      await scrollTo(page, heading, 100);
      ctx.boxes.heading = heading;
    },
  },
  {
    name: "book-from-grid",
    setup: async (ctx) => {
      const { page, t } = ctx;
      await openEvent(ctx, "Web Unconference");
      // The last day's 4:10 PM is the one slot where people are free and Hana is not busy.
      const slot = page
        .getByRole("link", { name: t.re("Arrange a 1-on-1 at {time}") })
        .and(
          page.getByRole("link", { name: /(?<!\d)(4:10\s?PM|16[:.]10)(?!\d)/ })
        )
        .last();
      await scrollTo(page, slot, 300);
      ctx.boxes.slot = slot;
      await ctx.snap("book-grid");

      await slot.click();
      await page.waitForTimeout(800);
      await ctx.snap("book-from-grid");
    },
  },
  {
    name: "kiosk",
    timezoneId: "Europe/Berlin",
    setup: async ({ page }) => {
      const dayOne = DateTime.now()
        .setZone("Europe/Berlin")
        .plus({ days: 14 })
        .set({ hour: 14, minute: 35, second: 0, millisecond: 0 });
      await page.goto("/Web-Unconference?dev=1");
      await page
        .getByLabel("Pick date and time")
        .fill(dayOne.toFormat("yyyy-MM-dd'T'HH:mm"));
      await page.getByText(dayOne.toFormat("yyyy-MM-dd")).waitFor();
      await page.waitForLoadState("networkidle");
      await page.goto("/Web-Unconference?kiosk=1");
      await page.getByTestId("now-line").waitFor();
      await page.waitForTimeout(1500);
    },
  },
  {
    name: "mobile-schedule",
    kind: "mobile",
    setup: async ({ page, t }) => {
      await page.getByRole("button", { name: t("Open menu") }).click();
      await page.getByRole("link", { name: "Web Unconference" }).click();
      await page.getByRole("group", { name: t("Schedule view") }).waitFor();
    },
  },
  {
    name: "admin-event",
    admin: true,
    setup: async ({ page }) => {
      await page
        .getByRole("listitem")
        .filter({ hasText: "Web Unconference" })
        .getByRole("link")
        .last()
        .click();
      await page.getByRole("heading", { name: "Web Unconference" }).waitFor();
    },
  },
  {
    name: "admin-statistics",
    admin: true,
    setup: async ({ page, t }) => {
      await page
        .getByRole("listitem")
        .filter({ hasText: "Web Unconference" })
        .getByRole("link")
        .last()
        .click();
      await page.getByRole("heading", { name: "Web Unconference" }).waitFor();
      await page
        .getByRole("link", { name: t("Statistics"), exact: true })
        .last()
        .click();
      await page.getByRole("img").first().waitFor();
    },
  },
];

// The guest's language is saved to their account, so each visit sets it, and
// sets it back afterwards: the sign-in helpers look for English labels.
async function saveLocale(page: Page, locale: string) {
  const res = await page.request.put("/api/v1/me/locale", {
    data: { locale },
    headers: { "Idempotency-Key": crypto.randomUUID() },
  });
  if (!res.ok()) throw new Error(`Saving the locale failed: ${res.status()}`);
}

function newContext(browser: Browser, baseURL: string, shot: Shot) {
  return browser.newContext({
    ...VIEWPORTS[shot.kind ?? "desktop"],
    hasTouch: true,
    baseURL,
    colorScheme: "light",
    timezoneId: shot.timezoneId,
    locale: "en-US",
  });
}

async function signIn(page: Page, locale: string, shot: Shot) {
  await page.goto("/");
  await login(page, SITE_PASSWORD);
  await selectUser(page, ATTENDEE, SITE_PASSWORD);
  if (shot.admin) await adminLogin(page, SITE_PASSWORD);
  await saveLocale(page, locale);
  await page.reload();
  await page.waitForLoadState("networkidle");
}

async function take(
  browser: Browser,
  baseURL: string,
  locale: string,
  shot: Shot,
  dir: string
) {
  const context = await newContext(browser, baseURL, shot);
  const page = await context.newPage();
  page.setDefaultTimeout(30_000);
  try {
    await signIn(page, locale, shot);
    const viewport = VIEWPORTS[shot.kind ?? "desktop"];
    const scale = viewport.deviceScaleFactor;
    let snapped = 0;
    const ctx: Ctx = {
      page,
      t: translator(locale),
      boxes: {},
      snap: async (name) => {
        await settle(page);
        const boxes: Record<string, Box> = {};
        for (const [key, locator] of Object.entries(ctx.boxes)) {
          const b = await locator.first().boundingBox();
          const { width, height } = viewport.viewport;
          if (
            !b ||
            b.x + b.width < 0 ||
            b.y + b.height < 0 ||
            b.x > width ||
            b.y > height
          )
            throw new Error(`${name}: "${key}" is not on screen`);
          boxes[key] = {
            x: b.x * scale,
            y: b.y * scale,
            width: b.width * scale,
            height: b.height * scale,
          };
        }
        await page.screenshot({ path: path.join(dir, `${name}.png`) });
        const { width, height } = viewport.viewport;
        fs.writeFileSync(
          path.join(dir, `${name}.json`),
          JSON.stringify(
            { width: width * scale, height: height * scale, boxes },
            null,
            2
          ) + "\n"
        );
        ctx.boxes = {};
        snapped++;
      },
    };
    await shot.setup(ctx);
    if (!snapped) await ctx.snap(shot.name);
  } catch (err) {
    await page.screenshot({ path: path.join(dir, `${shot.name}.failed.png`) });
    throw err;
  } finally {
    await saveLocale(page, "en").catch(() => {});
    await context.close();
  }
}

async function main() {
  const args = process.argv.slice(2);
  const locales = args.filter((a) => LOCALES.includes(a as never));
  const names = args.filter((a) => !locales.includes(a));
  const unknown = names.filter((n) => !shots.some((s) => s.name === n));
  if (unknown.length) throw new Error(`Unknown shot(s): ${unknown.join(", ")}`);
  const selected = names.length
    ? shots.filter((s) => names.includes(s.name))
    : shots;

  const baseURL = process.env.SCREENSHOTS_URL;
  if (!baseURL)
    throw new Error(
      "Start the seeded server with `make screenshots ARGS=--serve` and set SCREENSHOTS_URL."
    );
  const browser = await firefox.launch();
  const failed: string[] = [];
  try {
    for (const locale of locales.length ? locales : LOCALES) {
      const dir = path.join(videoRoot, "public/shots", locale);
      fs.mkdirSync(dir, { recursive: true });
      for (const shot of selected) {
        process.stdout.write(`${locale}/${shot.name} … `);
        try {
          await take(browser, baseURL, locale, shot, dir);
          console.log("ok");
        } catch (err) {
          failed.push(`${locale}/${shot.name}`);
          console.log(`FAILED\n${err instanceof Error ? err.message : err}`);
        }
      }
    }
  } finally {
    await browser.close();
  }
  if (failed.length) {
    console.error(`Failed: ${failed.join(", ")}`);
    process.exit(1);
  }
}

main().then(
  () => process.exit(0),
  (err) => {
    console.error(err);
    process.exit(1);
  }
);
