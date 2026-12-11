import assert from "node:assert/strict";
import { test } from "node:test";
import { uiComponents } from "../app/data/uiLibrary.ts";
import { checkParity } from "../scripts/prop-parity.mjs";

/**
 * Known, deliberate differences between the Vue and React APIs. Each entry is
 * one exact line from the parity report and the reason it is allowed. Keep
 * this list short: a new entry needs a reason a reviewer would accept.
 */
const ALLOWED: Record<string, Record<string, string>> = {
  field: {
    'prop "controlId" is in React but not Vue':
      "React's `id` already belongs to the wrapper <div>, so the control's id needs its own name; Vue's `id` is that same control id.",
  },
  tabs: {
    'prop "panels" is in React but not Vue': "React's `panels` map is Vue's one named slot per tab value.",
  },
  "navigation-menu": {
    'v-model "open" has no React value prop': "Vue `v-model:open` is React `value` / `onValueChange`, Radix's name for the open item.",
  },
  menubar: {
    'v-model "open" has no React value prop': "Vue `v-model:open` is React `value` / `onValueChange`, Radix's name for the open menu.",
  },
  accordion: {
    'prop "type" defaults to "single" in Vue, nothing in React': "React's props are a union on `type`; an absent `type` takes the single branch.",
    'prop "collapsible" defaults to true in Vue, nothing in React': "React applies `collapsible ?? true` in the single branch.",
  },
  progress: {
    'prop "modelValue" is in Vue but not React': "A read-only value: Vue names it `modelValue` so `v-model` works, React names it `value`.",
    'prop "value" is in React but not Vue': "See `modelValue`.",
  },
  table: {
    'prop "emptyText" is in Vue but not React': "React's `empty` takes text or a node, covering both Vue's `emptyText` and its #empty slot.",
    'type DxTableColumn: prop "cell" is in React but not Vue': "React renders custom cells with `cell(row)`; Vue uses a `#cell-<key>` slot.",
  },
  resizable: {
    'type DxResizablePanel: prop "content" is in React but not Vue': "React passes panel content as `content`; Vue uses a named slot per panel.",
  },
  "code-block": {
    'prop "language" defaults to "vue" in Vue, "tsx" in React': "Each framework defaults to its own component language.",
  },
};

test("Vue and React registry items expose the same props, events and defaults", () => {
  const report = checkParity(uiComponents);
  const unexpected: string[] = [];
  const used = new Set<string>();
  for (const { slug, issues } of report) {
    for (const issue of issues) {
      if (ALLOWED[slug]?.[issue]) used.add(`${slug}: ${issue}`);
      else unexpected.push(`${slug}: ${issue}`);
    }
  }
  assert.deepEqual(unexpected, [], `Vue and React APIs differ:\n  ${unexpected.join("\n  ")}`);

  const stale = Object.entries(ALLOWED).flatMap(([slug, issues]) =>
    Object.keys(issues).map((issue) => `${slug}: ${issue}`).filter((line) => !used.has(line)),
  );
  assert.deepEqual(stale, [], `Remove allowlist entries that no longer apply:\n  ${stale.join("\n  ")}`);
});

test("React registry sources style with --dx-* tokens, not fixed palette colours", async () => {
  const { readdirSync, readFileSync } = await import("node:fs");
  const dir = new URL("../registry/react/", import.meta.url);
  // Fixed colours ignore the dark and wash surfaces; use var(--dx-*) instead.
  const fixed = /(?<![\w-])(?:[a-z-]+:)*(?:bg|text|border|ring|fill|stroke|outline|from|to|via)-(?:white|black|(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3})(?![\w-])/g;
  const hits: string[] = [];
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".tsx"))) {
    const source = readFileSync(new URL(file, dir), "utf8");
    for (const m of source.matchAll(fixed)) hits.push(`${file}: ${m[0]}`);
  }
  assert.deepEqual(hits, []);
});
