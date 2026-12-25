import { chromium } from "@playwright/test";
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";

const target = process.env.CINEHOUR_SCREENSHOTS ?? "artifacts/screenshots-2.0";
const origin = process.env.E2E_BASE_URL ?? "http://127.0.0.1:3000";
const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const executablePath = process.env.CINEHOUR_BROWSER ?? (existsSync(chrome) ? chrome : undefined);
const desktop = { width: 1440, height: 1050 };
const mobile = { width: 390, height: 844 };
const captures = [
  ["homepage-desktop", "/", desktop],
  ["homepage-laptop", "/", { width: 1280, height: 800 }],
  ["homepage-mobile", "/", mobile],
  ["discover-desktop", "/discover", desktop],
  ["discover-mobile", "/discover", mobile],
  ["mobile-filters", "/discover", mobile],
  ["recommendations", "/discover?mood=mind#results", desktop],
  ["movie-catalogue", "/movies", desktop],
  ["series-catalogue", "/series", desktop],
  ["movie-details", "/movie/693134", desktop],
  ["series-details", "/series/100088", desktop],
  ["ott-error", "/movie/693134", mobile],
  ["ott-fixture", "/movie/693134", desktop],
  ["universe-overview", "/universes", desktop],
  ["universe", "/universes/star-wars", desktop],
  ["world-cinema", "/world?country=IN", desktop],
  ["personality", "/person/137427", desktop],
  ["profile-guest", "/profile", desktop],
  ["library-guest", "/library", desktop],
  ["watch-together", "/watch-together", desktop],
  ["authentication", "/login", mobile],
  ["light-theme", "/", desktop, "light"],
  ["dark-theme", "/", desktop, "dark"],
];
await mkdir(target, { recursive: true });
const browser = await chromium.launch({ executablePath });
const audit = [];
try {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  let errors = [];
  let networkErrors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => { if (message.type() === "error" && !message.text().startsWith("Failed to load resource:")) errors.push(message.text()); });
  page.on("response", response => {
    if (response.status() >= 400) networkErrors.push({ path: new URL(response.url()).pathname, status: response.status() });
  });
  const ott = "**/api/watch/movie/693134?*";
  for (const [name, path, viewport, theme = "dark"] of captures) {
    await page.goto("about:blank");
    errors = [];
    networkErrors = [];
    if (name === "ott-fixture") await page.route(ott, route => route.fulfill({ json: {
      state: "available",
      groups: { flatrate: [{ provider_id: 1, provider_name: "Fixture subscription" }],
        rent: [{ provider_id: 2, provider_name: "Fixture rental" }] },
      link: "https://www.themoviedb.org/movie/693134/watch?locale=IN",
    } }));
    if (name === "ott-error") await page.route(ott, route => route.fulfill({ status: 503, json: { state: "error" } }));
    await page.setViewportSize(viewport);
    const response = await page.goto(origin + path, { waitUntil: "networkidle", timeout: 45000 });
    await page.locator("h1").first().waitFor({ state: "visible" });
    if (name === "mobile-filters") await page.getByRole("button", { name: "Filters and sorting" }).click();
    await page.evaluate(value => {
      document.documentElement.dataset.theme = value;
      for (const image of document.images) image.loading = "eager";
    }, theme);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.allSettled([...document.images].map(image => image.decode()));
    });
    const data = await page.evaluate(() => ({
      overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth),
      brokenImages: [...document.images].filter(image => image.complete && !image.naturalWidth).map(image => new URL(image.src).pathname),
      ttfbMs: Math.round(performance.getEntriesByType("navigation")[0]?.responseStart ?? 0),
      fcpMs: Math.round(performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0),
    }));
    await page.screenshot({ path: `${target}/${name}.png`, fullPage: name !== "mobile-filters", animations: "disabled" });
    audit.push({ name, path, status: response.status(), fixture: name.startsWith("ott-"), ...data, errors, networkErrors });
    if (name.startsWith("ott-")) await page.unroute(ott);
    console.log(name, response.status(), `overflow=${data.overflow}`, `brokenImages=${data.brokenImages.length}`, `browserErrors=${errors.length}`);
  }
} finally {
  await browser.close();
  await writeFile(`${target}/audit.json`, JSON.stringify(audit, null, 2) + "\n");
}
