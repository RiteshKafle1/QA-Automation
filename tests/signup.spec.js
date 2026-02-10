import { test, expect } from "@playwright/test";

test("has title", async ({ page }) => {

  await page.goto("https://authorized-partner.vercel.app/");

  
  await expect(page).toHaveTitle("THE - Global Education Recruitment Platform");

  await page.close();
});
