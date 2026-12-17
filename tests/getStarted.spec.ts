import { test, expect } from "@playwright/test";

test("user can open Get started page", async ({ page }) => {
  // 1. გახსენი საიტი
  await page.goto("https://playwright.dev/");

  // 2. დააჭირე ლინკს
  await page.getByRole("link", { name: "Get started" }).click();

  // 3. შეამოწმე, რომ სწორი გვერდი გაიხსნა
  await expect(page.getByRole("heading", { name: "Installation" })).toBeVisible();
});