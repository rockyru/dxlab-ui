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

test("dialog: composed parts open, label the dialog, and Cancel and Save both close it", async ({ page }) => {
  await open(page, "dialog");
  const trigger = stage(page).getByRole("button", { name: "Rename project" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Rename project" });
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveAccessibleDescription("The project URL changes too.");
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await dialog.getByRole("button", { name: "Save" }).click();
  await expect(dialog).toBeHidden();
  await trigger.click();
  await dialog.getByRole("button", { name: "Close dialog" }).click();
  await expect(dialog).toBeHidden();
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

test("table: sortable headers cycle ascending, descending, off", async ({ page }) => {
  await open(page, "table");
  const table = stage(page).getByRole("table", { name: "Workers" });
  const firstWorker = () => table.locator("tbody tr").first().locator("td").first();
  // The demo starts sorted by requests, highest first.
  const requests = table.getByRole("columnheader", { name: /Requests/ });
  await expect(requests).toHaveAttribute("aria-sort", "descending");
  await expect(firstWorker()).toHaveText("api-gateway");

  const worker = table.getByRole("columnheader", { name: /Worker/ });
  await worker.getByRole("button").click();
  await expect(worker).toHaveAttribute("aria-sort", "ascending");
  await expect(requests).toHaveAttribute("aria-sort", "none");
  await expect(firstWorker()).toHaveText("api-gateway");
  await worker.getByRole("button").click();
  await expect(worker).toHaveAttribute("aria-sort", "descending");
  await expect(firstWorker()).toHaveText("image-resizer");
  await worker.getByRole("button").click();
  await expect(worker).toHaveAttribute("aria-sort", "none");

  // An empty cell shows a dash, even in a column with a formatter.
  const cron = table.locator("tbody tr", { hasText: "cron-digest" });
  await expect(cron.locator("td").last()).toHaveText("—");
  // A table that fits adds no extra tab stop.
  await expect(stage(page).locator(".dx-table-root")).not.toHaveAttribute("tabindex", /.*/);

  // Empty p99 sorts last in both directions.
  const p99 = table.getByRole("columnheader", { name: /p99/ });
  await p99.getByRole("button").click();
  await expect(table.locator("tbody tr").last().locator("td").first()).toHaveText("cron-digest");
  await p99.getByRole("button").click();
  await expect(table.locator("tbody tr").last().locator("td").first()).toHaveText("cron-digest");
  await expect(firstWorker()).toHaveText("image-resizer");
});

test("scroll-area: the viewport scrolls from the keyboard", async ({ page }) => {
  await open(page, "scroll-area");
  const region = stage(page).getByRole("region", { name: "Release notes" });
  await region.focus();
  await expect(region).toBeFocused();
  await page.keyboard.press("End");
  await expect.poll(() => region.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
});

test("separator: decorative lines are hidden, the label stays visible", async ({ page }) => {
  await open(page, "separator");
  await expect(stage(page).getByText("or", { exact: true })).toBeVisible();
  await expect(stage(page).getByRole("separator")).toHaveCount(0);
  const vertical = stage(page).locator(".dx-separator--vertical").first();
  const box = await vertical.boundingBox();
  expect(box && box.height).toBeGreaterThan(10);
});

test("resizable: the handle resizes from the keyboard", async ({ page }) => {
  await open(page, "resizable");
  const handle = stage(page).getByRole("separator", { name: "Resize Files and Editor" });
  const status = stage(page).locator(".dx-resizable-status");
  await expect(status).toHaveText("32% / 68%");
  await handle.focus();
  await page.keyboard.press("ArrowRight");
  await expect(status).not.toHaveText("32% / 68%");
  // maxSize 60 caps the files panel.
  await page.keyboard.press("End");
  await expect(status).toHaveText("60% / 40%");
});

test("aspect-ratio: the frame keeps the chosen ratio", async ({ page }) => {
  await open(page, "aspect-ratio");
  const art = stage(page).getByRole("img", { name: /Abstract cover art/ });
  const ratio = async () => {
    const b = await art.boundingBox();
    return b ? Math.round((b.width / b.height) * 100) / 100 : 0;
  };
  await expect.poll(ratio).toBeCloseTo(16 / 9, 1);
  await stage(page).getByRole("button", { name: "1:1" }).click();
  await expect(stage(page).getByRole("button", { name: "1:1" })).toHaveAttribute("aria-pressed", "true");
  await expect.poll(ratio).toBeCloseTo(1, 1);
});

test("date-range-picker: a preset fills the range, keyboard picks a custom one, Apply commits", async ({ page }) => {
  await open(page, "date-range-picker");
  const trigger = stage(page).getByRole("button", { name: /Reporting period/ });
  const status = stage(page).locator(".dx-date-range-status");
  await expect(status).toHaveText("No range yet");

  await trigger.click();
  const dialog = page.getByRole("dialog").filter({ has: page.getByRole("group", { name: "Presets" }) });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Apply" })).toBeDisabled();
  const last7 = dialog.getByRole("button", { name: "Last 7 days" });
  await last7.click();
  await expect(last7).toHaveAttribute("aria-pressed", "true");
  await expect(dialog.getByText(/· 7 days$/)).toBeVisible();

  // Cancel keeps the old value.
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await expect(dialog).toBeHidden();
  await expect(status).toHaveText("No range yet");

  await trigger.click();
  await dialog.getByRole("button", { name: "Last 7 days" }).click();
  await dialog.getByRole("button", { name: "Apply" }).click();
  await expect(dialog).toBeHidden();
  const p = (n: number) => String(n).padStart(2, "0");
  const t = new Date();
  const s = new Date(t.getFullYear(), t.getMonth(), t.getDate() - 6);
  const iso = (d: Date) => `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  await expect(status).toHaveText(`${iso(s)} → ${iso(t)}`);
  await expect(trigger).not.toContainText("Pick a date range");

  // Custom range from the keyboard: focus starts on the range end.
  await trigger.click();
  await expect(dialog).toBeVisible();
  await expect(page.locator(":focus")).toHaveAttribute("data-value", iso(t));
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("Enter");
  await expect(dialog.getByText("Pick an end date")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  await expect(dialog.getByText(/· 2 days$/)).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Last 7 days" })).toHaveAttribute("aria-pressed", "false");
  await dialog.getByRole("button", { name: "Apply" }).click();
  const a = new Date(t.getFullYear(), t.getMonth(), t.getDate() - 2);
  const b = new Date(t.getFullYear(), t.getMonth(), t.getDate() - 1);
  await expect(status).toHaveText(`${iso(a)} → ${iso(b)}`);
});

test("date-range-picker: fits a phone screen", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await open(page, "date-range-picker");
  await stage(page).getByRole("button", { name: /Reporting period/ }).click();
  const dialog = page.getByRole("dialog").filter({ has: page.getByRole("group", { name: "Presets" }) });
  await expect(dialog).toBeVisible();
  const box = await dialog.boundingBox();
  expect(box && box.x >= 0 && box.x + box.width <= 375).toBe(true);
});

test("docs search: ⌘K opens a centred overlay above the page", async ({ page }) => {
  await page.goto("/tokens", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /Search docs/ }).click();
  const dialog = page.getByRole("dialog", { name: "Search DXLAB UI documentation" });
  await expect(dialog).toBeVisible();
  const overlay = page.locator(".dx-modal-backdrop");
  await expect(overlay).toHaveCSS("position", "fixed");
  // The page header stays where it was instead of being pushed down.
  const header = await page.locator(".dx-docs-brand").boundingBox();
  expect(header && header.y).toBeLessThan(60);
  const box = await dialog.boundingBox();
  const vw = page.viewportSize()!.width;
  expect(box && Math.abs(box.x + box.width / 2 - vw / 2)).toBeLessThan(4);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("toggle: click and Space flip aria-pressed", async ({ page }) => {
  await open(page, "toggle");
  const bold = stage(page).getByRole("button", { name: "Bold" });
  await expect(bold).toHaveAttribute("aria-pressed", "true");
  await bold.click();
  await expect(bold).toHaveAttribute("aria-pressed", "false");
  await page.keyboard.press("Space");
  await expect(bold).toHaveAttribute("aria-pressed", "true");
});

test("toggle-group: arrow keys move focus, multiple mode toggles independently", async ({ page }) => {
  await open(page, "toggle-group");
  const align = stage(page).getByRole("group", { name: "Text alignment" });
  await align.getByText("Left").focus();
  await page.keyboard.press("ArrowRight");
  await expect(align.getByText("Center")).toBeFocused();
  const formats = stage(page).getByRole("group", { name: "Formatting" });
  const italic = formats.getByRole("button", { name: "Italic" });
  await expect(formats.getByRole("button", { name: "Bold" })).toHaveAttribute("aria-pressed", "true");
  await italic.click();
  await expect(italic).toHaveAttribute("aria-pressed", "true");
  await expect(formats.getByRole("button", { name: "Bold" })).toHaveAttribute("aria-pressed", "true");
  await expect(formats.getByRole("button", { name: "Underline" })).toBeDisabled();
});

test("calendar: arrow keys move the focused day and Enter selects it", async ({ page }) => {
  await open(page, "calendar");
  const selected = stage(page).locator('[data-selected]');
  await expect(selected).toHaveText("10");
  await selected.focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  await expect(stage(page).locator("[data-selected]")).toHaveText("11");
});

test("native-select: a real select with optgroups changes value", async ({ page }) => {
  await open(page, "native-select");
  const select = stage(page).getByRole("combobox", { name: "Edge region" });
  await select.selectOption("fra");
  await expect(select).toHaveValue("fra");
  await expect(select.locator("optgroup[label='Europe'] option")).toHaveCount(2);
});

test("carousel: the track is focusable, arrows and buttons move slides", async ({ page }) => {
  await open(page, "carousel");
  const region = stage(page).getByRole("region", { name: "Release highlights" });
  const prev = region.getByRole("button", { name: "Previous slide" });
  const next = region.getByRole("button", { name: "Next slide" });
  await expect(prev).toBeDisabled();
  await expect(region.getByRole("group", { name: "1 of 5" })).toBeVisible();
  await region.locator(".dx-carousel__track").focus();
  await page.keyboard.press("ArrowRight");
  await expect(prev).toBeEnabled();
  // 5 slides, 2 per view: wait for each scroll to settle before the next click.
  await expect(region.getByRole("group", { name: "1 of 5" })).not.toHaveAttribute("data-active");
  for (const last of ["4 of 5", "5 of 5"]) {
    await next.click();
    await expect(region.getByRole("group", { name: last })).toHaveAttribute("data-active", "");
  }
  await expect(next).toBeDisabled();
});

test("spinner, empty and item: status role, heading and link row", async ({ page }) => {
  await open(page, "spinner");
  await expect(stage(page).getByRole("status").filter({ hasText: "Deploying to edge" })).toHaveCount(1);
  await open(page, "empty");
  await expect(stage(page).getByRole("heading", { name: "No deployments yet" })).toBeVisible();
  await open(page, "item");
  await expect(stage(page).getByRole("link", { name: /Registry docs/ })).toHaveAttribute("href", "#item-demo");
});
