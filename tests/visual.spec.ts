import { expect, test } from "@playwright/test";

const phoneHref = "tel:+380501882003";
const phoneNumber = "050 188 20 03";
const packages = [
  { name: "Стандарт", price: "450 грн" },
  { name: "Топ", price: "600 грн" },
  { name: "Максимум", price: "750 грн" },
];

const shots = [
  { name: "hero", path: "./" },
  ...["benefits", "pricing", "route", "included", "outgoing", "trust", "territory", "faq", "booking"]
    .map((name) => ({ name, path: `./?shot=${name}` })),
];

test.describe("landing screenshots", () => {
  for (const shot of shots) {
    test(`${shot.name} screenshot`, async ({ page }, testInfo) => {
      await page.goto(shot.path, { waitUntil: "domcontentloaded" });
      await expect(page.locator("body")).toBeVisible();
      await page.waitForTimeout(600);
      await page.screenshot({
        path: `test-results/screenshots/${testInfo.project.name}-${shot.name}.png`,
        fullPage: false,
      });
    });
  }
});

test("phone booking preserves packages and old storage without submitting a lead", async ({ page }) => {
  const existing = '[{"id":"existing-record","name":"Test"}]';
  const events: string[] = [];
  page.on("console", (message) => events.push(message.text()));
  await page.addInitScript((value) => {
    localStorage.setItem("varta_school_leads", value);
  }, existing);
  await page.goto("./");
  const booking = page.locator("#booking");
  for (const item of packages) {
    await page.getByLabel(`Обрати пакет ${item.name}`).click();
    await expect(page).toHaveURL(/#booking$/);
    await expect(booking.locator(".booking-package-summary")).toContainText(`${item.name} — ${item.price}`);
  }
  await expect(booking.locator("form, input, textarea, .success-state")).toHaveCount(0);
  await expect(booking).not.toContainText("Дякуємо");
  await expect(booking).toContainText("Зателефонуйте, щоб узгодити дату, кількість учасників та формат гри");
  const phone = booking.getByRole("link", { name: "Зателефонувати для бронювання" });
  await expect(phone).toBeVisible();
  await expect(phone).toHaveAttribute("href", phoneHref);
  await expect(booking.locator(".booking-phone-number")).toHaveText(phoneNumber);
  await expect(booking.locator(".booking-phone-number")).toBeVisible();
  await expect(booking.locator(".booking-phone-number")).toHaveCSS("user-select", "text");
  // Exercise the real handler without launching the operating system's dialer.
  await phone.evaluate((element) => element.addEventListener("click", (event) => event.preventDefault()));
  await phone.click();
  if (process.env.PLAYWRIGHT_PRODUCTION !== "true") {
    expect(events.some((event) => event.includes("[analytics:cta_click]") && event.includes("phone_click"))).toBe(true);
  }
  expect(events.some((event) => /lead_submit|booking_confirmed/.test(event))).toBe(false);
  expect(await page.evaluate(() => localStorage.getItem("varta_school_leads"))).toBe(existing);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("outgoing game indication and selected package remain in phone booking", async ({ page }) => {
  await page.goto("./");
  await page.getByLabel("Обрати пакет Максимум").click();
  await page.getByRole("link", { name: "Обговорити виїзну гру", exact: true }).click();
  await expect(page).toHaveURL(/#booking$/);
  const summary = page.locator(".booking-package-summary");
  await expect(summary).toContainText("Максимум — 750 грн");
  await expect(summary).toContainText("Виїзна гра на локації замовника");
  await page.getByRole("link", { name: "Обговорити виїзну гру →", exact: true }).click();
  await expect(page).toHaveURL(/#booking$/);
  await expect(summary).toContainText("Максимум — 750 грн");
  await expect(summary).toContainText("Виїзна гра на локації замовника");
  expect(await page.evaluate(() => localStorage.getItem("varta_school_leads"))).toBeNull();
  await expect(page.locator("#booking form, #booking .success-state")).toHaveCount(0);
});
