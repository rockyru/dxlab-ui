import AxeBuilder from "@axe-core/playwright";
import { test, expect, type Page } from "@playwright/test";

// WCAG 2.1 A/AA checks with axe-core on every component page and the main
// site pages. Component pages are scanned on the live preview stage, so a
// failure points at the component rather than the docs chrome around it.
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];

function report(violations: Awaited<ReturnType<AxeBuilder["analyze"]>>["violations"]) {
  return violations
    .map((v) => `${v.id} (${v.impact}): ${v.help}\n  ${v.nodes.map((n) => n.target.join(" ")).join("\n  ")}`)
    .join("\n");
}

async function scan(page: Page, include?: string) {
  let builder = new AxeBuilder({ page }).withTags(TAGS);
  if (include) builder = builder.include(include);
  const { violations } = await builder.analyze();
  expect(report(violations)).toBe("");
}

test.describe("a11y: site pages", () => {
  for (const path of ["/", "/tokens", "/cli", "/native"]) {
    test(`${path} has no WCAG A/AA violations`, async ({ page }) => {
      await page.goto(path, { waitUntil: "networkidle" });
      await scan(page);
    });
  }
});

test.describe("a11y: component previews", () => {
  test("every component stage has no WCAG A/AA violations", async ({ page, request }) => {
    test.setTimeout(240_000);
    const res = await request.get("/r/registry.json");
    expect(res.status()).toBe(200);
    const { items } = (await res.json()) as { items: { name: string; type: string }[] };
    const slugs = items.filter((i) => i.type !== "registry:theme").map((i) => i.name);
    expect(slugs.length).toBeGreaterThan(30);

    const failures: string[] = [];
    for (const slug of slugs) {
      await page.goto(`/${slug}`, { waitUntil: "networkidle" });
      await expect(page.locator(".dx-specimen-canvas").first()).toBeVisible();
      const { violations } = await new AxeBuilder({ page })
        .withTags(TAGS)
        .include(".dx-specimen-canvas")
        .analyze();
      if (violations.length) failures.push(`/${slug}\n${report(violations)}`);
    }
    expect(failures, failures.join("\n\n")).toEqual([]);
  });

  test("open combobox listbox has no violations", async ({ page }) => {
    await page.goto("/combobox", { waitUntil: "networkidle" });
    await page.locator(".dx-specimen-canvas").first().getByRole("combobox", { name: "Edge region" }).click();
    await expect(page.getByRole("listbox")).toBeVisible();
    await scan(page, '[role="listbox"]');
  });

  test("open popover, alert dialog and context menu have no violations", async ({ page }) => {
    // Scan the settled state, not a frame of the opening fade.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/popover", { waitUntil: "networkidle" });
    await page.locator(".dx-specimen-canvas").first().getByRole("button", { name: "Cache settings" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await scan(page, ".dx-popover");

    await page.goto("/alert-dialog", { waitUntil: "networkidle" });
    await page.locator(".dx-specimen-canvas").first().getByRole("button", { name: "Delete Worker" }).click();
    await expect(page.getByRole("alertdialog")).toBeVisible();
    await scan(page, ".dx-alert-dialog");

    await page.goto("/context-menu", { waitUntil: "networkidle" });
    await page.locator(".dx-specimen-canvas").first().getByText("Right-click worker.ts").click({ button: "right" });
    await expect(page.getByRole("menu")).toBeVisible();
    await scan(page, ".dx-context-menu");
  });

  test("command dialog, open navigation menu and open menubar have no violations", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/command", { waitUntil: "networkidle" });
    await page.locator(".dx-specimen-canvas").first().getByRole("button", { name: "Open as dialog" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await scan(page, ".dx-command-dialog");

    await page.goto("/navigation-menu", { waitUntil: "networkidle" });
    await page.locator(".dx-specimen-canvas").first().getByRole("button", { name: "Platform" }).click();
    await expect(page.getByRole("link", { name: /Workers/ })).toBeVisible();
    await scan(page, ".dx-nav-menu");

    await page.goto("/menubar", { waitUntil: "networkidle" });
    await page.locator(".dx-specimen-canvas").first().getByRole("menuitem", { name: "View" }).click();
    await expect(page.getByRole("menu")).toBeVisible();
    await scan(page, ".dx-menubar__content");
  });
});
