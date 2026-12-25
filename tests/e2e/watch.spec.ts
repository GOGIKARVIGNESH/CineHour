import { expect, test } from "@playwright/test";

test("streaming panel changes regions and recovers from a failed request using fixtures", async ({ page }) => {
  await page.route("**/api/watch-options", route => route.fulfill({
    json: { regions: [{ iso_3166_1: "IN", english_name: "India" }, { iso_3166_1: "GB", english_name: "United Kingdom" }] },
  }));
  let attempts = 0;
  await page.route("**/api/watch/movie/693134?*", route => {
    const region = new URL(route.request().url()).searchParams.get("region");
    if (region === "IN" && attempts++ === 0) return route.fulfill({ status: 503, json: { state: "error" } });
    if (region === "GB") return route.fulfill({ json: { state: "empty" } });
    return route.fulfill({ json: { state: "available", groups: { flatrate: [{ provider_id: 1, provider_name: "Fixture subscription" }],
      rent: [{ provider_id: 2, provider_name: "Fixture rental" }] }, link: "https://www.themoviedb.org/movie/693134/watch?locale=IN" } });
  });
  await page.goto("/movie/693134");
  const panel = page.getByRole("region", { name: "Where to watch" });
  await expect(panel.getByText("Couldn’t reach the provider catalogue.")).toBeVisible();
  await panel.getByRole("button", { name: "Retry" }).click();
  await expect(panel.getByText("Fixture subscription")).toBeVisible();
  await expect(panel.getByText("Fixture rental")).toBeVisible();
  await expect(panel.getByRole("link", { name: "Regional watch options" })).toHaveAttribute("href", /themoviedb\.org/);
  await panel.getByLabel("Streaming region").selectOption("GB");
  await expect(page).toHaveURL(/region=GB/);
  await expect(panel.getByText("No streaming options are listed in this region.")).toBeVisible();
  await expect(panel.getByRole("button", { name: "Retry" })).toHaveCount(0);
});
