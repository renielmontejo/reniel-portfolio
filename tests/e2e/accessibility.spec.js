import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { missingPath, pages } from "./pages";

const wcagTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const width of [360, 1440]) {
  for (const path of [...pages.map((entry) => entry.path), missingPath]) {
    test(`axe finds no WCAG 2.2 A or AA violations on ${path} at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .options({
          runOnly: { type: "tag", values: wcagTags },
          // The only WCAG 2.2 rule. axe turns it off by default.
          rules: { "target-size": { enabled: true } },
        })
        .analyze();
      const rulesRun = [...results.passes, ...results.violations].map(
        (rule) => rule.id,
      );
      expect(rulesRun).toContain("target-size");
      expect(results.violations).toEqual([]);
    });
  }
}

test("the skip link is first and moves focus to the main content", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
});

for (const viewport of [
  // Short enough that the page has to scroll to reach the heading.
  { width: 360, height: 400 },
  { width: 1440, height: 900 },
]) {
  test(`"Contact me" shows the contact heading at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await page
      .getByRole("complementary", { name: "Profile", exact: true })
      .getByRole("link", { name: "Contact me" })
      .click();
    await expect(page).toHaveURL("/services#contact");

    const heading = page.getByRole("heading", { name: "Start a project" });
    await expect(heading).toBeInViewport({ ratio: 1 });

    const nav = page.getByRole("navigation", { name: "Main" });
    await expect
      .poll(async () => {
        const navBox = await nav.boundingBox();
        return (await heading.boundingBox()).y - (navBox.y + navBox.height);
      })
      .toBeGreaterThanOrEqual(0);
  });
}
