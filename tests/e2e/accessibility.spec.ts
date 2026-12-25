import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("key guest pages have no automated WCAG A or AA violations", async ({ page }) => {
  for (const route of ["/", "/discover", "/movie/693134", "/login", "/attribution"]) {
    await page.goto(route, { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(result.violations.map(issue => ({ rule: issue.id, elements: issue.nodes.map(node => node.target) })), route).toEqual([]);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/discover", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Switch color theme" }).click();
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(result.violations.map(issue => ({ rule: issue.id, elements: issue.nodes.map(node => node.target) }))).toEqual([]);
});
