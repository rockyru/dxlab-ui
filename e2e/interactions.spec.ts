import { test, expect, type Page } from "@playwright/test";

const stage = (page: Page) => page.locator(".dx-specimen-canvas").first();

async function open(page: Page, slug: string) {
  await page.goto(`/${slug}`, { waitUntil: "networkidle" });
  await expect(stage(page)).toBeVisible();
}

test("modal: focus moves in, Escape closes, focus returns to trigger", async ({ page }) => {
  await open(page, "modal");
  const trigger = stage(page).getByRole("button", { name: /open dialog/i });
  await trigger.focus();
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]')))
    .toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("select: open, choose with keyboard, value shows", async ({ page }) => {
  await open(page, "select");
  const trigger = stage(page).getByRole("combobox", { name: "Edge region" });
  const before = (await trigger.innerText()).trim();
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("listbox")).toBeVisible();
  // Wait until keyboard focus has moved onto an option.
  await expect(page.locator('[role="option"][data-highlighted]').first()).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.locator('[role="option"][aria-selected="false"][data-highlighted]')).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("listbox")).toBeHidden();
  await expect(trigger).not.toHaveText(before);
  await expect(trigger).toHaveText(/\S/);
});

test("date-picker: ArrowRight then Enter changes the trigger text", async ({ page }) => {
  await open(page, "date-picker");
  const trigger = stage(page).locator(".dx-date-picker__trigger");
  const before = (await trigger.innerText()).trim();
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  // Focus lands on the selected day; move one day right and pick it.
  await expect(page.locator(".dx-date-picker__day[data-focused]")).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  await expect(trigger).not.toHaveText(before);
});

test("tabs: ArrowRight moves the selection", async ({ page }) => {
  await open(page, "tabs");
  const tabs = stage(page).getByRole("tab");
  const first = tabs.nth(0);
  await expect(first).toHaveAttribute("aria-selected", "true");
  await first.focus();
  await page.keyboard.press("ArrowRight");
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  await expect(first).toHaveAttribute("aria-selected", "false");
});

test("switch: Space toggles aria-checked", async ({ page }) => {
  await open(page, "switch");
  const sw = stage(page).getByRole("switch").first();
  const before = await sw.getAttribute("aria-checked");
  await sw.focus();
  await page.keyboard.press("Space");
  await expect(sw).toHaveAttribute("aria-checked", before === "true" ? "false" : "true");
});

test("combobox: typing filters, Enter picks the highlighted option", async ({ page }) => {
  await open(page, "combobox");
  const input = stage(page).getByRole("combobox", { name: "Edge region" });
  await input.click();
  await expect(page.getByRole("listbox")).toBeVisible();
  await input.fill("tok");
  await expect(page.getByRole("option")).toHaveCount(1);
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("listbox")).toBeHidden();
  await expect(input).toHaveValue("Tokyo");
});

test("combobox: a query with no match shows the empty state", async ({ page }) => {
  await open(page, "combobox");
  const input = stage(page).getByRole("combobox", { name: "Edge region" });
  await input.click();
  await input.fill("zzz");
  await expect(page.locator(".dx-combobox__empty")).toHaveText("No matches");
});

test("radio-group: arrow keys move the selection and skip disabled options", async ({ page }) => {
  await open(page, "radio-group");
  const group = stage(page).getByRole("radiogroup", { name: "Runtime" });
  const workers = group.getByRole("radio", { name: "Workers" });
  await expect(workers).toBeChecked();
  await workers.focus();
  await page.keyboard.press("ArrowDown");
  await expect(group.getByRole("radio", { name: "Pages" })).toBeChecked();
  await page.keyboard.press("ArrowDown");
  await expect(workers).toBeChecked();
});

test("field: label focuses the control and errors are announced", async ({ page }) => {
  await open(page, "field");
  const input = stage(page).getByRole("textbox", { name: /Project name/ });
  await stage(page).getByText("Project name").click();
  await expect(input).toBeFocused();
  await input.fill("Bad Name");
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await expect(stage(page).getByRole("alert")).toHaveText(/lowercase/i);
});
