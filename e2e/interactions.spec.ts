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

test("popover: opens as a named dialog, Escape closes and returns focus", async ({ page }) => {
  await open(page, "popover");
  const trigger = stage(page).getByRole("button", { name: "Cache settings" });
  await trigger.click();
  const panel = page.getByRole("dialog", { name: "Cache settings" });
  await expect(panel).toBeVisible();
  await expect(panel.getByRole("switch", { name: "Cache HTML at the edge" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("alert-dialog: Cancel has focus, backdrop click does not close, action runs", async ({ page }) => {
  await open(page, "alert-dialog");
  const trigger = stage(page).getByRole("button", { name: "Delete Worker" });
  await trigger.click();
  const dialog = page.getByRole("alertdialog", { name: "Delete edge-gateway?" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused();
  await page.mouse.click(5, 5);
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await dialog.getByRole("button", { name: "Delete Worker" }).click();
  await expect(dialog).toBeHidden();
  await expect(stage(page).getByRole("status")).toHaveText("edge-gateway deleted");
});

test("hover-card: opens on hover and on keyboard focus", async ({ page }) => {
  await open(page, "hover-card");
  const link = stage(page).getByRole("link", { name: "@mara" });
  await link.hover();
  await expect(page.getByText("Mara Santos")).toBeVisible();
  await page.mouse.move(0, 0);
  await expect(page.getByText("Mara Santos")).toBeHidden();
  await link.focus();
  await expect(page.getByText("Mara Santos")).toBeVisible();
});

test("context-menu: right-click opens, click and keyboard pick items", async ({ page }) => {
  await open(page, "context-menu");
  const area = stage(page).getByText("Right-click worker.ts");
  await area.click({ button: "right" });
  const menu = page.getByRole("menu");
  await expect(menu).toBeVisible();
  await menu.getByRole("menuitem", { name: /Rename/ }).click();
  await expect(menu).toBeHidden();
  await expect(stage(page).getByRole("status")).toHaveText("Chose: Rename");

  await area.click({ button: "right" });
  await expect(menu).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(menu).toBeHidden();
  await expect(stage(page).getByRole("status")).toHaveText("Chose: Open");
});

test("command: filters, arrow keys skip disabled items, Enter runs", async ({ page }) => {
  await open(page, "command");
  const input = stage(page).getByRole("combobox", { name: "Commands" });
  await input.click();
  await input.fill("logs");
  const list = stage(page).getByRole("listbox", { name: "Commands" });
  await expect(list.getByRole("option")).toHaveCount(1);
  await page.keyboard.press("Enter");
  await expect(stage(page).getByRole("status").last()).toHaveText("Ran: Tail logs");

  await input.fill("");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await expect(input).toHaveAttribute("aria-activedescendant", await list.getByRole("option", { name: "Analytics" }).getAttribute("id") ?? "");
  await input.fill("zzz");
  await expect(stage(page).locator(".dx-command__empty")).toHaveText("No results.");
  await expect(stage(page).getByRole("status").first()).toHaveText("No results.");
});

test("command: dialog mode opens, runs an item and closes", async ({ page }) => {
  await open(page, "command");
  const trigger = stage(page).getByRole("button", { name: "Open as dialog" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Command palette" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("combobox")).toBeFocused();
  await page.keyboard.type("kv");
  await page.keyboard.press("Enter");
  await expect(dialog).toBeHidden();
  await expect(stage(page).getByRole("status").last()).toHaveText("Ran: KV namespaces");
  await expect(trigger).toBeFocused();
});

test("navigation-menu: trigger opens a panel, Escape closes, links report", async ({ page }) => {
  await open(page, "navigation-menu");
  const nav = stage(page).getByRole("navigation", { name: "Docs site" });
  const trigger = nav.getByRole("button", { name: "Platform" });
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(nav.getByRole("link", { name: /Workers/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(nav.getByRole("link", { name: /Workers/ })).toBeHidden();

  await nav.getByRole("button", { name: "Docs" }).click();
  await expect(nav.getByRole("link", { name: /Get started/ })).toHaveAttribute("aria-current", "page");
  await nav.getByRole("link", { name: /API reference/ }).click();
  await expect(stage(page).getByRole("status")).toHaveText("Go to: API reference");
});

test("menubar: arrow keys move between menus, items and checkboxes work", async ({ page }) => {
  await open(page, "menubar");
  const bar = stage(page).getByRole("menubar", { name: "Editor" });
  await bar.getByRole("menuitem", { name: "File" }).click();
  await expect(page.getByRole("menu")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("menuitem", { name: /Undo/ })).toBeVisible();
  await page.getByRole("menuitem", { name: /Find/ }).click();
  await expect(page.getByRole("menu")).toBeHidden();
  await expect(stage(page).getByRole("status")).toHaveText("Chose: Edit → Find");

  await bar.getByRole("menuitem", { name: "View" }).click();
  const logs = page.getByRole("menuitemcheckbox", { name: "Show logs" });
  await expect(logs).toHaveAttribute("aria-checked", "true");
  await logs.click();
  await bar.getByRole("menuitem", { name: "View" }).click();
  await expect(page.getByRole("menuitemcheckbox", { name: "Show logs" })).toHaveAttribute("aria-checked", "false");
});

test("collapsible: toggles with click and keyboard", async ({ page }) => {
  await open(page, "collapsible");
  const trigger = stage(page).getByRole("button", { name: /Advanced settings/ });
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(stage(page).getByText("Usage model: standard")).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(stage(page).getByText("Usage model: standard")).toBeHidden();
});

test("navigation-menu: a panel near the right edge stays inside a phone viewport", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await open(page, "navigation-menu");
  const nav = stage(page).getByRole("navigation", { name: "Docs site" });
  await nav.getByRole("button", { name: "Docs" }).click();
  const link = nav.getByRole("link", { name: /API reference/ });
  await expect(link).toBeVisible();
  await expect
    .poll(async () => {
      const box = await page.locator(".dx-nav-menu__content[data-state='open']").boundingBox();
      return box ? box.x >= 0 && box.x + box.width <= 375 : false;
    })
    .toBe(true);
});

test("navigation-menu: an open panel re-fits when the window shrinks", async ({ page }) => {
  await open(page, "navigation-menu");
  const nav = stage(page).getByRole("navigation", { name: "Docs site" });
  await nav.getByRole("button", { name: "Platform" }).click();
  await expect(nav.getByRole("link", { name: /Queues/ })).toBeVisible();
  await page.setViewportSize({ width: 375, height: 800 });
  await expect
    .poll(async () => {
      const box = await page.locator(".dx-nav-menu__content[data-state='open']").boundingBox();
      return box ? box.x >= 0 && box.x + box.width <= 375 : false;
    })
    .toBe(true);
});

test("navigation-menu: items with no href and no links are skipped", async ({ page }) => {
  await open(page, "navigation-menu");
  const nav = stage(page).getByRole("navigation", { name: "Docs site" });
  await expect(nav.getByRole("listitem").filter({ hasText: "Changelog" })).toHaveCount(0);
});
