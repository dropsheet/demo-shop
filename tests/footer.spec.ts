import { expect, test } from "@playwright/test";

test("footer renders the network check text and a Back to top link", async ({ page }) => {
  await page.goto("./");
  await expect(page.getByText("Network check 2026-12-10 (3)")).toBeVisible();
  const link = page.getByRole("link", { name: "Back to top" });
  await expect(link).toBeVisible();
  await link.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});
