import { defineConfig, devices } from "@playwright/test";
import { existsSync } from "node:fs";

const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const executablePath = process.env.CINEHOUR_BROWSER ?? (process.platform === "win32" && existsSync(chrome) ? chrome : undefined);
const local = process.env.E2E_BASE_URL ?? "http://127.0.0.1:3000";
export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 75000,
  expect: { timeout: 15000 },
  workers: 2,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    ...devices["Desktop Chrome"],
    baseURL: local,
    launchOptions: { executablePath },
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  webServer: process.env.E2E_BASE_URL ? undefined : {
    command: "npm run dev -- --hostname 127.0.0.1",
    url: local,
    reuseExistingServer: true,
    timeout: 90000,
    env: { NEXT_TELEMETRY_DISABLED: "1" },
  },
});
