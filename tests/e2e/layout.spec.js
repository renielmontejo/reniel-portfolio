import { expect, test } from "@playwright/test";
import { missingPath, pages } from "./pages";

const profileOf = (page) =>
  page.getByRole("complementary", { name: "Profile", exact: true });
const technicalProfileOf = (page) =>
  page.getByRole("complementary", { name: "Technical profile" });

for (const width of [320, 360, 768, 1024, 1120, 1440]) {
  test(`no page scrolls sideways at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of [...pages.map((entry) => entry.path), missingPath]) {
      await page.goto(path);
      const overflow = await page.evaluate(() => {
        const root = document.documentElement;
        return root.scrollWidth - root.clientWidth;
      });
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });
}

for (const { width, columns } of [
  { width: 360, columns: 1 },
  { width: 768, columns: 2 },
  { width: 1440, columns: 3 },
]) {
  test(`${width}px has ${columns} column(s) and one technical profile`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");

    // Role selectors skip hidden elements, so this counts the visible ones.
    await expect(technicalProfileOf(page)).toHaveCount(1);
    await expect(technicalProfileOf(page)).toBeVisible();

    // Regions in the same column share a left edge.
    const leftEdges = new Set();
    for (const region of [
      profileOf(page),
      page.getByRole("main"),
      technicalProfileOf(page),
    ]) {
      leftEdges.add(Math.round((await region.boundingBox()).x));
    }
    expect(leftEdges.size).toBe(columns);
  });
}

for (const width of [768, 1440]) {
  test(`the profile stays in place while scrolling at ${width}px`, async ({
    page,
  }) => {
    const height = 700;
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.getByRole("main").evaluate((main) => {
      main.style.minHeight = "3000px";
    });

    const before = await profileOf(page).boundingBox();
    await page.evaluate(() => window.scrollTo(0, 1500));
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(1500);

    const after = await profileOf(page).boundingBox();
    expect(after).toEqual(before);
    expect(after.y).toBe(0);
    expect(after.height).toBe(height);
  });
}
