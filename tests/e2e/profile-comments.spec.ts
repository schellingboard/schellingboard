import type { Page } from "@playwright/test";

import { login } from "./helpers/auth";
import { openReplyForm, postedComment, submitReply } from "./helpers/comments";
import { expect, test } from "./helpers/fixtures";
import { selectUser } from "./helpers/user";

// Each test comments on a different seeded guest's profile: the suite runs in
// parallel against one shared database, so two tests on the same profile
// would see each other's comments.
async function openProfile(page: Page, name: string) {
  await page.getByRole("link", { name }).click();
  const profile = page.getByRole("dialog", { name });
  await expect(profile).toBeVisible();
  return profile;
}

// selectUser logs out and back in; navigating before that settles aborts the
// request and drops the selection.
async function actAs(page: Page, name: string | RegExp) {
  await selectUser(page, name);
  await expect(page.getByRole("button", { name: /^Your name:/ })).toBeVisible();
}

test("posts a comment on a profile and shows it when the profile reopens @010-US3", async ({
  page,
}) => {
  await login(page);
  await page.goto("/Hackathon/people");
  await actAs(page, /Bob Test/i);

  const profile = await openProfile(page, "Alice Test");
  await expect(
    profile.getByRole("heading", { name: "0 comments" })
  ).toBeVisible();

  await profile.getByPlaceholder("Add a comment").fill("see you at the venue");
  await profile.getByRole("button", { name: "Comment", exact: true }).click();

  await expect(
    profile.getByRole("heading", { name: "1 comment" })
  ).toBeVisible();
  await expect(
    postedComment(profile, "see you at the venue").first()
  ).toBeVisible();

  // Comments load through their own endpoint when the profile opens, so
  // reopening must show them without any refresh.
  await page.keyboard.press("Escape");
  await expect(profile).toBeHidden();
  const reopened = await openProfile(page, "Alice Test");
  await expect(
    reopened.getByRole("heading", { name: "1 comment" })
  ).toBeVisible();
  await expect(
    postedComment(reopened, "see you at the venue").first()
  ).toBeVisible();
});

test("replies to a profile comment and permalinks to the reply @010-US3 @010-US5", async ({
  page,
}) => {
  await login(page);
  await page.goto("/Hackathon/people");
  await actAs(page, /Alice Test/i);

  const profile = await openProfile(page, "Bob Test");
  await profile.getByPlaceholder("Add a comment").fill("which airport?");
  await profile.getByRole("button", { name: "Comment", exact: true }).click();
  await expect(postedComment(profile, "which airport?").first()).toBeVisible();

  await openReplyForm(profile);
  await submitReply(profile, "whatever is closest to the venue");
  await expect(
    postedComment(profile, "closest to the venue").first()
  ).toBeVisible();

  // Each comment's timestamp links to that comment alone, parent and reply
  // getting distinct targets. Both have to be on the page before comparing:
  // with only the parent rendered, first and last are the same link.
  const timestamps = profile.getByRole("link", { name: /^\d/ });
  await expect(timestamps).toHaveCount(2);
  const permalink = await timestamps.last().getAttribute("href");
  expect(permalink).toMatch(/^\/Hackathon\/people\/[^/?]+#comment-/);

  // The permalink is a real profile URL: opening it cold lands on this
  // profile with the reply shown (and highlighted).
  await page.goto(permalink!);
  const opened = page.getByRole("dialog", { name: "Bob Test" });
  await expect(opened).toBeVisible();
  await expect(
    postedComment(opened, "closest to the venue").first()
  ).toBeVisible();
});

test("leaves a deep-linked profile scrollable back to its top @010-US5", async ({
  page,
}) => {
  // Short enough that the profile overflows its panel: the bug needs a profile
  // with something to scroll.
  await page.setViewportSize({ width: 800, height: 500 });
  await login(page);
  await page.goto("/Hackathon/people");
  await actAs(page, /Bob Test/i);

  const profile = await openProfile(page, "Wei Chen");
  const photo = profile.getByRole("button", {
    name: "Enlarge photo of Wei Chen",
  });
  const top = (await photo.boundingBox())!.y;

  await profile.getByPlaceholder("Add a comment").fill("see you in the hall");
  // The comment renders as soon as the reloaded thread arrives, while the
  // action that posted it is still streaming its response. The navigation below
  // would abort that stream, which Firefox reports as an uncaught NetworkError
  // the console guard fails on, so wait the stream out. The page's own
  // "networkidle" has long since fired, so waitForLoadState cannot say this.
  const posting = page.waitForResponse((r) => r.request().method() === "POST");
  await profile.getByRole("button", { name: "Comment", exact: true }).click();
  await expect(
    postedComment(profile, "see you in the hall").first()
  ).toBeVisible();
  await (await posting).finished();

  const permalink = await profile
    .getByRole("link", { name: /^\d/ })
    .first()
    .getAttribute("href");

  // Away first, so the permalink arrives as a fresh page load — the way it does
  // out of a notification mail — and with the photos held open, so the comments
  // arrive while the page is still loading. That is the window in which the
  // browser is still trying to jump to the hash itself, which is what a slow
  // connection buys and what makes this reproducible. Closing rather than
  // navigating: a push changes the URL without a document load to abort.
  await page.keyboard.press("Escape");
  await expect(profile).toBeHidden();
  let loadPhotos = () => {};
  const held = new Promise<void>((resolve) => (loadPhotos = resolve));
  await page.route(/\/(media|_next\/image)/, async (route) => {
    await held;
    await route.continue();
  });
  await page.goto(permalink!, { waitUntil: "commit" });
  const opened = page.getByRole("dialog", { name: "Wei Chen" });
  await expect(
    postedComment(opened, "see you in the hall").first()
  ).toBeVisible();
  loadPhotos();

  // Landing on the comment scrolls the profile down; scrolling back must reach
  // the photo it started at. That jump used to move the boxes around the
  // profile as well — the modal's clipped panels, which nothing can scroll
  // back — stranding the top of the profile out of reach.
  await page.mouse.move(400, 300);
  // One wheel event scrolls at most a page of the short panel.
  await expect
    .poll(async () => {
      await page.mouse.wheel(0, -5000);
      return (await photo.boundingBox())?.y;
    })
    .toBeCloseTo(top, 0);
});

// Linh and Jean-Pierre are nobody else's subject, so the comment count here is
// this test's alone.
test("opens a comment author's profile from the profile it was left on @010-US3", async ({
  page,
}) => {
  await login(page);
  await page.goto("/Hackathon/people");
  await actAs(page, "Linh Nguyen");

  await page.getByLabel("Search", { exact: true }).fill("Dubois");
  await expect(page).toHaveURL(/[?&]q=Dubois/);

  const profile = await openProfile(page, "Jean-Pierre Dubois");
  await profile.getByPlaceholder("Add a comment").fill("hello from Linh");
  await profile.getByRole("button", { name: "Comment", exact: true }).click();
  await expect(postedComment(profile, "hello from Linh").first()).toBeVisible();

  // The author's name is a real link to their profile, not a Prev/Next step,
  // so the panel has to pick the new profile up off the URL.
  await profile.getByRole("link", { name: "Linh Nguyen" }).first().click();
  const author = page.getByRole("dialog", { name: "Linh Nguyen" });
  await expect(author).toBeVisible();
  await expect(
    author.getByRole("heading", { name: "0 comments" })
  ).toBeVisible();

  // The link carries no list context, so the panel has to keep the search it
  // was opened over: closing still lands on the list reading started from.
  await author.getByRole("button", { name: "Close" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page).toHaveURL(/\/Hackathon\/people\?q=Dubois/);
  await expect(page.getByLabel("Search", { exact: true })).toHaveValue(
    "Dubois"
  );
});

// A section that can't reach its endpoint used to sit on a "Loading
// comments..." skeleton forever (profiles) or claim "0 comments" (sessions),
// both of which say something untrue about the thread.
test("says comments could not be loaded rather than showing an empty thread @010-US3", async ({
  page,
}) => {
  await login(page);
  await page.goto("/Hackathon/people");
  await page.route("**/api/v1/events/*/people/*/comments*", (route) =>
    route.fulfill({ status: 500, body: "{}" })
  );

  const profile = await openProfile(page, "Yuki Tanaka");

  await expect(
    profile.getByRole("heading", { name: "Comments could not be loaded" })
  ).toBeVisible();
  await expect(
    profile.getByRole("heading", { name: "0 comments" })
  ).toHaveCount(0);
  await expect(
    profile.getByRole("heading", { name: "Loading comments" })
  ).toHaveCount(0);
});

test("asks visitors without a name to select one before commenting @010-US3 @003-US1", async ({
  page,
}) => {
  await login(page);
  await page.goto("/Hackathon/people");

  const profile = await openProfile(page, "Charlie Test");

  await expect(
    profile.getByText("Select your name to leave a comment.")
  ).toBeVisible();
  await expect(profile.getByPlaceholder("Add a comment")).toHaveCount(0);
});

test("removes a comment left on your own profile @010-US8", async ({
  page,
}) => {
  await login(page);
  await page.goto("/Hackathon/people");
  await actAs(page, /Alice Test/i);
  const left = await openProfile(page, "Mohammed El-Sayed");
  await left.getByPlaceholder("Add a comment").fill("unwanted remark");
  await left.getByRole("button", { name: "Comment", exact: true }).click();
  await expect(postedComment(left, "unwanted remark").first()).toBeVisible();
  await left.getByRole("button", { name: "Close" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);

  await actAs(page, /Mohammed El-Sayed/i);
  const own = await openProfile(page, "Mohammed El-Sayed");
  await expect(postedComment(own, "unwanted remark").first()).toBeVisible();
  await expect(own.getByRole("button", { name: "Edit" })).toHaveCount(0);
  await own.getByRole("button", { name: "Delete" }).click();
  await page
    .getByRole("dialog", { name: "Delete comment" })
    .getByRole("button", { name: "Delete" })
    .click();

  await expect(postedComment(own, "unwanted remark")).toHaveCount(0);
});

test("lists the comments one wrote and opens the one clicked @010-US9", async ({
  page,
}) => {
  await login(page);
  await page.goto("/Hackathon/people");
  await actAs(page, "Hana Kobayashi");

  const profile = await openProfile(page, "Mei-Ling Wu");
  await profile.getByPlaceholder("Add a comment").fill("lovely talk last year");
  await profile.getByRole("button", { name: "Comment", exact: true }).click();
  await expect(
    postedComment(profile, "lovely talk last year").first()
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(profile).toBeHidden();

  await page.getByRole("button", { name: /your name/i }).click();
  await page.getByRole("menuitem", { name: "My comments" }).click();
  await expect(
    page.getByRole("heading", { name: "My comments" })
  ).toBeVisible();

  await page
    .getByRole("link", { name: /Profile: Mei-Ling Wu.*lovely talk last year/ })
    .click();
  const opened = page.getByRole("dialog", { name: "Mei-Ling Wu" });
  await expect(opened).toBeVisible();
  await expect(
    postedComment(opened, "lovely talk last year").first()
  ).toBeInViewport();
});
