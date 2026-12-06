import { expect, test } from "@playwright/test";

test("full page loads images and local assets without runtime errors or overflow", async ({ page }) => {
  const failures: string[] = [];
  const base = new URL(test.info().project.use.baseURL as string);
  page.on("pageerror", (error) => failures.push(error.message));
  page.on("response", (response) => {
    if (new URL(response.url()).origin === base.origin && response.status() >= 400) {
      failures.push(`${response.status()} ${response.url()}`);
    }
  });
  await page.goto("./");
  await expect(page.locator("#booking h2")).toBeAttached();
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 700) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(80);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await expect(page.locator(".smart-image--fallback")).toHaveCount(0);
  await expect.poll(() => page.locator("img:visible").evaluateAll((images) =>
    images.filter((image) => !image.complete || image.naturalWidth === 0).map((image) => image.src),
  )).toEqual([]);
  expect(failures).toEqual([]);
});

