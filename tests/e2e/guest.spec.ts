import { expect, test } from "@playwright/test";

test("homepage navigation, feature controls and local watchlist", async ({ page, context }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /dune.*part two/is })).toBeVisible();
  await page.getByRole("button", { name: "Next featured title" }).click();
  await expect(page.getByRole("heading", { name: "Interstellar", exact: true, level: 2 })).toBeVisible();
  await page.getByRole("button", { name: "Previous featured title" }).click();
  await page.getByRole("link", { name: "Explore title" }).click();
  await expect(page.getByRole("heading", { name: "Dune: Part Two" })).toBeVisible();
  await page.getByRole("button", { name: "Save to watchlist" }).click();
  await expect(page.getByRole("button", { name: "Saved on this device" })).toHaveAttribute("aria-pressed", "true");
  const secondPage = await context.newPage();
  await secondPage.goto("/library");
  await expect(secondPage.getByRole("link", { name: "Dune: Part Two" })).toBeVisible();
  await secondPage.reload();
  await expect(secondPage.getByRole("link", { name: "Dune: Part Two" })).toBeVisible();
  await secondPage.getByRole("button", { name: "Remove" }).click();
  await expect(secondPage.getByText("Save a film or series", { exact: false })).toBeVisible();
  await secondPage.getByRole("button", { name: "Undo" }).click();
  await expect(secondPage.getByRole("link", { name: "Dune: Part Two" })).toBeVisible();
});

test("global search suggestions, keyboard choice and results", async ({ page }) => {
  await page.goto("/");
  const search = page.getByRole("combobox", { name: "Search movies, series and people" });
  await search.fill("Interstellar");
  await expect(page.getByRole("option", { name: /Interstellar/ }).first()).toBeVisible();
  await search.press("ArrowDown");
  await search.press("Enter");
  await expect(page).toHaveURL(/\/movie\/157336/);
  await page.goto("/search?q=The%20Last%20of%20Us&type=tv");
  await page.getByRole("link", { name: "The Last of Us", exact: true }).first().click();
  await expect(page.getByRole("heading", { name: "The Last of Us", level: 1 })).toBeVisible();
  await page.getByRole("link", { name: /Season 1.*9 episodes/ }).click();
  await page.getByRole("link", { name: /Long, Long Time/ }).click();
  await expect(page.getByRole("heading", { name: "Long, Long Time", level: 1 })).toBeVisible();
});

test("catalogue filters, mood explanations and roulette", async ({ page }) => {
  await page.goto("/movies?language=te");
  await expect(page.getByRole("heading", { name: "Movies", level: 1 })).toBeVisible();
  await expect(page.getByLabel("Original language")).toHaveValue("te");
  await page.getByLabel("Original language").selectOption("ko");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page).toHaveURL(/language=ko/);
  await page.goto("/discover?mood=mind");
  await expect(page.getByRole("heading", { name: "Recommended for you" })).toBeVisible();
  await expect(page.getByRole("checkbox", { name: "Something mind-bending" })).toBeChecked();
  await expect(page.getByText("Mind-bending pick based on its genres").first()).toBeVisible();
  await page.getByLabel("What would you love to watch?").fill("Something in English under two hours");
  await page.getByRole("button", { name: "Find my picks" }).click();
  await expect(page.getByText("Up to 119 minutes", { exact: true })).toBeVisible();
  await page.goto("/discover?mode=roulette&language=en");
  await expect(page.getByRole("heading", { name: "Your roulette pick" })).toBeVisible();
  const heading = page.locator("#results article h3");
  const original = await heading.textContent();
  await page.getByRole("button", { name: "Draw another title" }).click();
  await expect(heading).not.toHaveText(original ?? "");
});

test("themes, mobile navigation and responsive layouts", async ({ page }) => {
  await page.goto("/");
  const theme = page.getByRole("button", { name: "Switch color theme" });
  await theme.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  for (const width of [360, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 920 });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Discover" }).click();
  await expect(page.getByRole("heading", { name: /Tonight, I’m in the mood/ })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  const filter = page.getByRole("button", { name: "Filters and sorting" });
  await filter.click();
  const dialog = page.getByRole("dialog", { name: "Filters and sorting" });
  await expect(dialog).toBeVisible();
  await dialog.getByLabel("Original language").selectOption("te");
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(filter).toBeFocused();
});

test("franchise chronology, group filters and missing-page states", async ({ page }) => {
  await page.goto("/universes/star-wars");
  await expect(page.getByRole("heading", { name: "Star Wars", level: 1 })).toBeVisible();
  await expect(page.locator(".timeline li").first()).toContainText("A New Hope");
  await page.getByRole("link", { name: "Story order" }).click();
  await expect(page.locator(".timeline li").first()).toContainText("The Phantom Menace");
  await page.getByRole("link", { name: "Essentials" }).click();
  await expect(page.locator(".timeline li")).toHaveCount(9);
  await page.getByRole("link", { name: "Optional", exact: true }).click();
  await expect(page.locator(".timeline")).toContainText("Andor");
  await page.getByRole("link", { name: /Andor/ }).click();
  await expect(page.getByRole("heading", { name: /Andor/, level: 1 })).toBeVisible();
  await page.getByRole("link", { name: "Back to watch order" }).click();
  await expect(page).toHaveURL(/scope=optional#entry-tv-83867/);
  await page.goto("/watch-together?run=1&kind1=movie&kind2=tv");
  await expect(page.getByRole("heading", { name: "The group’s filters conflict" })).toBeVisible();
  await page.goto("/search?q=ZZZ-cinehour-no-matches-XYZ");
  await expect(page.getByRole("heading", { name: "No matches found" })).toBeVisible();
  const invalid = await page.goto("/movie/not-a-title");
  expect(invalid?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "This page isn’t in the programme." })).toBeVisible();
});

test("poster navigation restores browse filters and the selected result", async ({ page }) => {
  await page.goto("/world?language=ta");
  await page.getByRole("link", { name: "Kaithi", exact: true }).first().click();
  await expect(page.getByRole("heading", { name: "Kaithi", level: 1 })).toBeVisible();
  await page.getByRole("link", { name: "Back to results" }).click();
  await expect(page).toHaveURL(/\/world\?language=ta#pick-movie-587030/);
  await expect(page.locator("#pick-movie-587030")).toBeVisible();
});

test("private routes preserve their return destination and public routes use safe headers", async ({ page, request }) => {
  await page.goto("/settings");
  await expect(page.getByRole("heading", { name: "Welcome back" })).toBeVisible();
  await expect(page).toHaveURL(/login\?next=%2Fsettings/);
  await expect(page.getByLabel("Email address")).toBeVisible();
  await page.getByRole("link", { name: "Forgot password?" }).click();
  await expect(page.getByRole("button", { name: "Send reset link" })).toBeVisible();
  const home = await request.get("/");
  expect(home.ok()).toBe(true);
  expect(home.headers()["x-frame-options"]).toBe("DENY");
  expect(home.headers()["x-content-type-options"]).toBe("nosniff");
  const manifest = await request.get("/manifest.webmanifest");
  const data = await manifest.json();
  expect(data.display).toBe("standalone");
  for (const icon of data.icons) expect((await request.get(icon.src)).ok()).toBe(true);
  expect((await request.get("/offline.html")).ok()).toBe(true);
});

test("production service worker provides a generic offline fallback", async ({ page, context }) => {
  test.skip(process.env.E2E_PRODUCTION !== "1", "The service worker is registered by production builds.");
  await page.goto("/");
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  const cached = await page.evaluate(async () => {
    const keys = await caches.keys();
    const entries = await Promise.all(keys.filter(key => key.startsWith("cinehour-offline-")).map(async key =>
      (await (await caches.open(key)).keys()).map(request => new URL(request.url).pathname)));
    return entries.flat();
  });
  expect(cached).toEqual(["/offline.html"]);
  await context.setOffline(true);
  await page.goto("/library");
  await expect(page.getByRole("heading", { name: "CineHour is offline" })).toBeVisible();
  await context.setOffline(false);
});
