import { chromium } from "@playwright/test";
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";

const target = "artifacts/screenshots";
const origin = process.env.E2E_BASE_URL ?? "http://127.0.0.1:3000";
const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const executablePath = process.env.CINEHOUR_BROWSER ?? (existsSync(chrome) ? chrome : undefined);
const desktop = { width: 1440, height: 1050 };
const mobile = { width: 390, height: 844 };
const captures = [
  ["homepage-desktop", "/", desktop],
  ["homepage-mobile", "/", mobile],
  ["discover-desktop", "/discover", desktop],
  ["discover-mobile", "/discover", mobile],
  ["movie-details", "/movie/693134", desktop],
  ["series-details", "/series/100088", desktop],
  ["universe", "/universes/star-wars", desktop],
  ["profile-guest", "/profile", desktop],
  ["library-guest", "/library", desktop],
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
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  for (const [name, path, viewport, theme = "dark"] of captures) {
    errors = [];
    await page.setViewportSize(viewport);
    const response = await page.goto(origin + path, { waitUntil: "networkidle", timeout: 45000 });
    await page.locator("h1").first().waitFor({ state: "visible" });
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
    }));
    await page.screenshot({ path: `${target}/${name}.png`, fullPage: true, animations: "disabled" });
    audit.push({ name, path, status: response.status(), ...data, errors });
    console.log(name, response.status(), `overflow=${data.overflow}`, `brokenImages=${data.brokenImages.length}`, `browserErrors=${errors.length}`);
  }
} finally {
  await browser.close();
  await writeFile(`${target}/audit.json`, JSON.stringify(audit, null, 2) + "\n");
}
