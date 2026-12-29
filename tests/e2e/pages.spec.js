import { expect, test } from "@playwright/test";
import { missingPath, pages } from "./pages";

for (const { path, link, heading, title } of pages) {
  test(`${path} has the right status, heading, title and active link`, async ({
    page,
  }) => {
    const response = await page.goto(path);
    expect(response.status()).toBe(200);

    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText(heading);
    await expect(page).toHaveTitle(title);

    const current = page
      .getByRole("navigation", { name: "Main" })
      .locator('[aria-current="page"]');
    await expect(current).toHaveCount(1);
    await expect(current).toHaveText(link);
  });
}

test("every page has a unique title", async ({ page }) => {
  const titles = [];
  for (const { path } of pages) {
    await page.goto(path);
    titles.push(await page.title());
  }
  expect(new Set(titles).size).toBe(pages.length);
});

// Remove at launch, together with the robots setting in src/app/layout.js.
test("every page is hidden from search engines", async ({ page }) => {
  for (const { path } of pages) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]'), path).toHaveAttribute(
      "content",
      "noindex, nofollow",
    );
  }
});

test("an unknown URL returns 404 with links to Overview and Projects", async ({
  page,
}) => {
  const response = await page.goto(missingPath);
  expect(response.status()).toBe(404);

  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1 })).toHaveText(
    "Page not found",
  );
  await expect(main.getByRole("link", { name: "Overview" })).toHaveAttribute(
    "href",
    "/",
  );
  await expect(main.getByRole("link", { name: "Projects" })).toHaveAttribute(
    "href",
    "/projects",
  );
});

test("the security headers are present", async ({ request }) => {
  for (const path of [...pages.map((page) => page.path), missingPath]) {
    const headers = (await request.get(path)).headers();
    expect(headers, path).toMatchObject({
      "x-content-type-options": "nosniff",
      "referrer-policy": "strict-origin-when-cross-origin",
      "x-frame-options": "DENY",
      "permissions-policy": "camera=(), microphone=(), geolocation=()",
    });
  }
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  for (const { path, heading } of pages) {
    test(`${path} is readable`, async ({ page }) => {
      await page.goto(path);
      await expect(
        page.getByRole("heading", { level: 1, name: heading }),
      ).toBeVisible();
      await expect(page.getByRole("main").getByText(/^\[/).first()).toBeVisible();
      await expect(
        page.getByRole("complementary", { name: "Profile", exact: true }),
      ).toBeVisible();
      await expect(
        page.getByRole("complementary", { name: "Technical profile" }),
      ).toBeVisible();
    });
  }

  test("the navigation links work", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("navigation", { name: "Main" })
      .getByRole("link", { name: "About" })
      .click();
    await expect(page).toHaveURL("/about");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("About Me");
  });
});
