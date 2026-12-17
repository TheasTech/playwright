// import { test, expect } from "@playwright/test";

import {test,expect} from "@playwright/test";

test("user can add item to cart", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await page.getByPlaceholder("username").fill("standard_user");
    await page.getByPlaceholder("password").fill("secret_sauce");
    await page.getByRole("button", {name:"login" }).click();
    await page.getByRole("button", {name:"add to cart"}).first().click();
    await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
});
