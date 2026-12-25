import { expect, test } from "@playwright/test";

const email = process.env.E2E_ACCOUNT_EMAIL;
const password = process.env.E2E_ACCOUNT_PASSWORD;
test.use({ trace: "off", screenshot: "off", video: "off" });
test.skip(!email || !password, "Requires a verified disposable Supabase account.");
test.describe.configure({ mode: "serial" });

test("account persistence, editing, rankings and collection visibility", async ({ page, browser }) => {
  const suffix = Date.now().toString();
  const name = `CineHour test ${suffix}`;
  await page.goto("/login");
  await page.getByLabel("Email address").fill(email!);
  await page.getByLabel("Password", { exact: true }).fill(password!);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/profile$/);
  await page.goto("/settings");
  await page.getByLabel("Display name").fill(name);
  await page.getByRole("button", { name: "Save profile" }).click();
  await expect(page.getByText("Profile saved.")).toBeVisible();
  await page.reload();
  await expect(page.getByLabel("Display name")).toHaveValue(name);

  await page.goto("/movie/693134#title-actions");
  const watchlist = page.getByRole("button", { name: "Watchlist", exact: true });
  if (await watchlist.getAttribute("aria-pressed") !== "true") await watchlist.click();
  await expect(watchlist).toHaveAttribute("aria-pressed", "true");
  await page.goto("/library/watchlist");
  await expect(page.getByRole("link", { name: "Dune: Part Two" })).toBeVisible();
  await page.goto("/profile");
  await page.getByLabel("Rank 1", { exact: true }).first().selectOption("693134");
  await page.getByRole("button", { name: "Save ranking" }).first().click();
  await expect(page.getByText("Ranking saved.")).toBeVisible();
  await page.reload();
  await expect(page.getByLabel("Rank 1", { exact: true }).first()).toHaveValue("693134");

  await page.goto("/library/collections");
  await page.getByLabel("Name", { exact: true }).fill(name);
  await page.getByRole("button", { name: "Create collection" }).click();
  await expect(page.getByRole("heading", { name })).toBeVisible();
  const collectionURL = page.url();
  const anonymous = await browser.newContext();
  try {
    const guest = await anonymous.newPage();
    await guest.goto(collectionURL);
    await expect(guest.getByRole("heading", { name: "This page isn’t in the programme." })).toBeVisible();
    await page.getByLabel("Anyone with the collection link can view it").check();
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(page.getByText("Public collection", { exact: true })).toBeVisible();
    await guest.goto(collectionURL);
    await expect(guest.getByRole("heading", { name })).toBeVisible();
  } finally {
    await anonymous.close();
    page.once("dialog", dialog => dialog.accept());
    await page.getByRole("button", { name: "Delete collection" }).click();
  }
  await page.goto("/universes/star-wars");
  const first = page.locator(".timeline li").first();
  const watched = first.getByRole("button", { name: /^Mark watched$|^Watched$/ });
  if (await watched.getAttribute("aria-pressed") !== "true") await watched.click();
  await expect(page.getByRole("progressbar", { name: "Franchise progress" })).toHaveValue("1");
  await page.goto("/settings");
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("episode progress persists after refresh with live TMDB seasons", async ({ page }) => {
  await page.goto("/login?next=/series/100088/season/1");
  await page.getByLabel("Email address").fill(email!);
  await page.getByLabel("Password", { exact: true }).fill(password!);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/series\/100088\/season\/1/);
  const first = page.locator(".row-list li").first();
  const action = first.getByRole("button", { name: /^Mark watched$|^Watched$/ });
  await expect(action).toBeVisible();
  if (await action.getAttribute("aria-pressed") !== "true") await action.click();
  await expect(action).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await expect(action).toHaveAttribute("aria-pressed", "true");
});

test("two independent signed-in sessions see the same watchlist changes", async ({ browser, baseURL }) => {
  const firstContext = await browser.newContext({ baseURL });
  const secondContext = await browser.newContext({ baseURL });
  const titlePath = "/movie/438631#title-actions";
  const login = async (context: typeof firstContext) => {
    const page = await context.newPage();
    await page.goto(`/login?next=${encodeURIComponent(titlePath)}`);
    await page.getByLabel("Email address").fill(email!);
    await page.getByLabel("Password", { exact: true }).fill(password!);
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page).toHaveURL(/\/movie\/438631/);
    return page;
  };
  try {
    const [first, second] = await Promise.all([login(firstContext), login(secondContext)]);
    const ownButton = first.getByRole("button", { name: "Watchlist", exact: true });
    const otherButton = second.getByRole("button", { name: "Watchlist", exact: true });
    const before = await ownButton.getAttribute("aria-pressed");
    const target = before === "true" ? "false" : "true";
    try {
      await ownButton.click();
      await expect(first.getByText(target === "true" ? "Saved to watchlist." : "Removed from watchlist.", { exact: true })).toBeVisible();
      await second.reload();
      await expect(otherButton).toHaveAttribute("aria-pressed", target);
    } finally {
      await first.reload();
      if ((await ownButton.getAttribute("aria-pressed")) !== before) {
        await ownButton.click();
        await expect(first.getByText(before === "true" ? "Saved to watchlist." : "Removed from watchlist.", { exact: true })).toBeVisible();
      }
      await expect(ownButton).toHaveAttribute("aria-pressed", before ?? "false");
    }
  } finally {
    await Promise.all([firstContext.close(), secondContext.close()]);
  }
});
