import { test, expect } from "@playwright/test";

test.describe("given that I visit the CV page", async () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/cv");
  });

  test("it should have the expected design @visual", async ({ page }) => {
    await expect(page).toHaveScreenshot({ fullPage: true });
  });

  test('given I click on "spaced repetition learning" it should open https://ncase.me/remember/ in a new tab', async ({
    page,
  }) => {
    const newPagePromise = page.waitForEvent("popup");
    await page
      .getByRole("link", { name: "spaced repetition learning" })
      .click();
    const newPage = await newPagePromise;
    await expect(newPage).toHaveURL("https://ncase.me/remember/");
    await expect(
      newPage
        .getByText("So, how's Memory and Inspiration doing in schools?")
        .first()
    ).toBeVisible();
    await newPage.close();
  });
});
