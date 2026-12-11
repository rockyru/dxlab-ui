<script setup lang="ts">
import {
  DX_SHADCN_ITEM,
  SHADCN_VARIABLE_MAP,
  customThemeItemUrl,
  dxDesignTokens,
  registryItemUrl,
  themeItemName,
} from "~/data/uiLibrary";
import {
  ACCENT_PRESETS,
  ACCENT_PRESET_KEYS,
  ACCENT_TOKEN_KEYS,
  ACCENT_TOKEN_ROLES,
  deriveAccentTheme,
  diffOverrides,
  hasOverrides,
  normalizeColor,
  normalizeHex,
  themeToCss,
  type AccentTokenKey,
  type ThemeMode,
} from "~/data/themes";
import {
  parseColor,
  scoreTokenSet,
  toOpaqueHex,
  unscoredContrastPairs,
  type ContrastMode,
} from "~/data/contrast";
import { buildBreadcrumbSchema } from "~/utils/seoSchema";
import { customBaseTheme } from "~/composables/useUiHost";

usePageMeta(
  "dx-tokens Theme & Design Tokens — DXLAB UI",
  "The dx-tokens shadcn theme item: Signal Orange, Charcoal Ink, Warm Wash, and Dark Lab CSS variables for light and dark, plus Tailwind v4 tokens.",
  {
    image: "tools/workbench",
    imageAlt: "DXLAB UI — Design Tokens",
    schemaNodes: [
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "DXLAB UI", path: "/" },
        { name: "Design Tokens", path: "/tokens" },
      ]),
    ],
  },
);

const {
  exportCalibratedCss,
  calibratedTokens,
  accentPreset,
  customAccent,
  customOverrides,
  customBase,
  accentTheme,
  preferredFramework,
  registryOrigin,
} = useUiHost();
const copiedToken = ref("");

useUiToc([
  { id: "theme-builder", text: "Theme builder" },
  { id: "palette", text: "Color & surface tokens" },
  { id: "contrast", text: "Contrast scores" },
  { id: "css-variables", text: "CSS variables" },
  { id: "tailwind-v4", text: "Tailwind CSS v4" },
]);

async function copyVar(cssVar: string) {
  try {
    await navigator.clipboard.writeText(`var(${cssVar})`);
    copiedToken.value = cssVar;
    setTimeout(() => {
      if (copiedToken.value === cssVar) copiedToken.value = "";
    }, 1500);
  } catch {
    copiedToken.value = "";
  }
}

const TAILWIND_COLOR_TOKENS = [
  "dx-ink",
  "dx-muted",
  "dx-paper",
  "dx-wash",
  "dx-line",
  ...ACCENT_TOKEN_KEYS,
];
const tailwindV4Export = computed(() => {
  const light = calibratedTokens.value.light;
  return [
    '@import "tailwindcss";',
    "",
    "@theme {",
    ...TAILWIND_COLOR_TOKENS.map((k) => `  --color-${k}: ${light[k]};`),
    '  --font-sans: "Plus Jakarta Sans Variable", -apple-system, sans-serif;',
    "}",
  ].join("\n");
});

// --- Theme builder -------------------------------------------------------
const brandDraft = ref(customAccent.value);
watch(customAccent, (v) => (brandDraft.value = v));

function setBrand(value: string) {
  const hex = normalizeHex(value);
  if (!hex) return;
  customAccent.value = hex;
  customBase.value = null;
  customOverrides.value = {};
  accentPreset.value = "custom";
}

/** The theme derived from the brand colour alone (what the install URL starts from). */
const derivedTheme = computed(() => deriveAccentTheme(normalizeHex(customAccent.value) ?? "#7c3aed"));
/** The custom theme before overrides: its source preset, or the derived theme. */
const baseTheme = computed(() => customBaseTheme(customAccent.value, customBase.value));

const tokenDrafts = reactive<Record<string, string>>({});
const draftKey = (mode: ThemeMode, key: AccentTokenKey) => `${mode}:${key}`;
watch(
  accentTheme,
  (t) => {
    for (const mode of ["light", "dark"] as const)
      for (const key of ACCENT_TOKEN_KEYS) tokenDrafts[draftKey(mode, key)] = t[mode][key];
  },
  { immediate: true, deep: true },
);

/**
 * Edits one token. On a preset, the preset becomes the custom theme's base
 * first, so the edit changes only that token and Reset returns to the preset.
 * A value that is not a plain colour is refused and the field shows the
 * current value again.
 */
function editToken(mode: ThemeMode, key: AccentTokenKey, value: string) {
  const color = normalizeColor(value);
  if (!color) {
    tokenDrafts[draftKey(mode, key)] = accentTheme.value[mode][key];
    return;
  }
  if (accentPreset.value !== "custom") {
    customBase.value = accentPreset.value;
    customAccent.value = ACCENT_PRESETS[accentPreset.value].theme.light["dx-accent"];
    customOverrides.value = {};
    accentPreset.value = "custom";
  }
  const next = {
    light: { ...customOverrides.value.light },
    dark: { ...customOverrides.value.dark },
  };
  next[mode][key] = color;
  customOverrides.value = next;
}

function isEdited(mode: ThemeMode, key: AccentTokenKey) {
  if (accentPreset.value !== "custom") return false;
  const v = customOverrides.value[mode]?.[key];
  return v !== undefined && v !== baseTheme.value[mode][key];
}

function resetToken(mode: ThemeMode, key: AccentTokenKey) {
  const without = Object.fromEntries(
    Object.entries(customOverrides.value[mode] ?? {}).filter(([k]) => k !== key),
  );
  customOverrides.value = { ...customOverrides.value, [mode]: without };
}

/** Colour-picker value for a token: its colour without any transparency. */
function pickerValue(value: string) {
  const hex = normalizeHex(value);
  if (hex) return hex;
  const c = parseColor(value);
  return c ? `#${c.slice(0, 3).map((n) => Math.round(n).toString(16).padStart(2, "0")).join("")}` : "#000000";
}

/** A picked colour for a token, keeping the token's own transparency. */
function pickToken(mode: ThemeMode, key: AccentTokenKey, hex: string) {
  const alpha = parseColor(accentTheme.value[mode][key])?.[3] ?? 1;
  const rgb = parseColor(hex);
  if (alpha < 1 && rgb) editToken(mode, key, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`);
  else editToken(mode, key, hex);
}

const themeName = computed(() => {
  if (accentPreset.value !== "custom") return ACCENT_PRESETS[accentPreset.value].label;
  return customBase.value ? `${ACCENT_PRESETS[customBase.value].label} (edited)` : `Custom ${customAccent.value}`;
});
// The custom item derives from ?accent, so every token that differs from
// that derivation (edits, or a whole edited preset) goes in the URL.
const themeInstallUrl = computed(() =>
  accentPreset.value === "custom"
    ? customThemeItemUrl(
        customAccent.value,
        diffOverrides(accentTheme.value, derivedTheme.value),
        preferredFramework.value,
        registryOrigin.value,
      )
    : registryItemUrl(themeItemName(accentPreset.value), preferredFramework.value, registryOrigin.value),
);
const themeInstallCmd = computed(
  () => `npx ${preferredFramework.value === "vue" ? "shadcn-vue" : "shadcn"}@latest add "${themeInstallUrl.value}"`,
);
const shadcnBridgeCmd = computed(
  () =>
    `npx ${preferredFramework.value === "vue" ? "shadcn-vue" : "shadcn"}@latest add ${registryItemUrl(DX_SHADCN_ITEM, preferredFramework.value, registryOrigin.value)}`,
);
const shadcnBridgeCss = `:root,
.dark {
${Object.entries(SHADCN_VARIABLE_MAP)
  .map(([name, value]) => `  --${name}: ${value};`)
  .join("\n")}
}`;
const themeCss = computed(() => themeToCss(accentTheme.value, `DXLAB UI ${themeName.value} accent theme`));
const themeEdited = computed(
  () => accentPreset.value === "custom" && hasOverrides(customOverrides.value),
);

const contrastScores = computed(() => scoreTokenSet(calibratedTokens.value));
const contrastUnscored = computed(() =>
  unscoredContrastPairs(calibratedTokens.value),
);
const contrastFailures = computed(
  () => contrastScores.value.filter((s) => !s.pass).length,
);
const contrastColumns = [
  { key: "pair", label: "Pair" },
  { key: "sample", label: "Sample" },
  { key: "ratio", label: "Ratio", align: "right" as const, sortable: true },
  { key: "level", label: "WCAG" },
];
function contrastRows(mode: ContrastMode) {
  const paper = calibratedTokens.value[mode]["dx-paper"] ?? "#ffffff";
  return contrastScores.value
    .filter((s) => s.mode === mode)
    .map((s) => {
      const bg = toOpaqueHex(s.bgValue, paper) ?? s.bgValue;
      return {
        pair: s.label,
        tokens: `--${s.fg} on --${s.bg}`,
        fg: toOpaqueHex(s.fgValue, bg) ?? s.fgValue,
        bg,
        sample: "Aa",
        ratio: s.ratio,
        level: s.level,
        required: s.required,
        pass: s.pass ? "yes" : "no",
      };
    });
}

const tokenGroups = [
  "Brand & Signal",
  "Surfaces & Lines",
  "Semantic Feedback",
] as const;
</script>

<template>
  <article class="dx-doc-article">
    <DxPageLayout width="wide">
      <template #header>
        <DxPageHeader
          title="Design tokens"
          :crumbs="[
            { label: 'Docs', to: '/' },
            { label: 'Design tokens' },
          ]"
        >
          DXLAB UI pairs Charcoal Ink (<code>#211C19</code>), crisp paper
          surfaces, warm background washes (<code>#FFF9F5</code>), and
          selective Signal Orange (<code>#FF5722</code>). Click any swatch to
          copy its <code>var(--dx-*)</code> reference.
        </DxPageHeader>
      </template>

      <section class="dx-doc-section" aria-labelledby="theme-builder">
      <h2 id="theme-builder">Theme builder</h2>
      <p>
        Components read only <code>--dx-*</code> variables, so a project
        changes its look by overriding the accent tokens after
        <code>dx-tokens</code>. Pick a preset or your brand colour; the
        builder derives every accent token at WCAG AA (labels on
        <code>--dx-accent-fill</code> stay white), and you can edit any token
        by hand. The whole site, the contrast scores below and the exports
        follow your choice.
      </p>

      <div class="dx-theme-presets" role="group" aria-label="Accent theme">
        <button
          v-for="key in ACCENT_PRESET_KEYS"
          :key="key"
          type="button"
          :aria-pressed="accentPreset === key"
          :class="['dx-theme-preset', { 'is-active': accentPreset === key }]"
          @click="accentPreset = key"
        >
          <span
            class="dx-theme-preset-swatch"
            :style="{ background: ACCENT_PRESETS[key].theme.light['dx-accent'] }"
            aria-hidden="true"
          />
          <span>
            <strong>{{ ACCENT_PRESETS[key].label }}</strong>
            <small>{{ ACCENT_PRESETS[key].description }}</small>
          </span>
        </button>
        <div
          :class="['dx-theme-preset', { 'is-active': accentPreset === 'custom' }]"
        >
          <input
            type="color"
            class="dx-theme-preset-picker"
            :value="pickerValue(customAccent)"
            aria-label="Brand colour"
            @input="setBrand(($event.target as HTMLInputElement).value)"
          >
          <span>
            <strong>Your brand</strong>
            <input
              v-model="brandDraft"
              class="dx-theme-hex"
              aria-label="Brand colour hex"
              spellcheck="false"
              maxlength="7"
              @change="setBrand(brandDraft)"
              @keydown.enter="setBrand(brandDraft)"
            >
          </span>
        </div>
      </div>

      <div class="dx-theme-preview" aria-label="Theme preview">
        <DxButton variant="primary">Primary action</DxButton>
        <DxButton variant="secondary">Secondary</DxButton>
        <a href="#theme-builder" class="dx-theme-preview-link">Accent link</a>
        <span class="dx-theme-preview-chip">Soft accent</span>
        <span class="dx-theme-preview-check" aria-hidden="true">✓</span>
      </div>

      <h3 class="dx-theme-subhead">Accent tokens</h3>
      <div class="dx-theme-tokens" role="table" aria-label="Accent tokens, light and dark">
        <div class="dx-theme-token-row is-head" role="row">
          <span role="columnheader">Token</span>
          <span role="columnheader">Light</span>
          <span role="columnheader">Dark</span>
        </div>
        <div v-for="key in ACCENT_TOKEN_KEYS" :key="key" class="dx-theme-token-row" role="row">
          <span role="cell">
            <code>--{{ key }}</code>
            <small>{{ ACCENT_TOKEN_ROLES[key] }}</small>
          </span>
          <span v-for="mode in (['light', 'dark'] as const)" :key="mode" role="cell" class="dx-theme-token-cell">
            <input
              type="color"
              class="dx-theme-token-picker"
              :value="pickerValue(accentTheme[mode][key])"
              :aria-label="`--${key} (${mode}) colour`"
              @input="pickToken(mode, key, ($event.target as HTMLInputElement).value)"
            >
            <input
              v-model="tokenDrafts[draftKey(mode, key)]"
              class="dx-theme-hex"
              :aria-label="`--${key} (${mode}) value`"
              spellcheck="false"
              @change="editToken(mode, key, tokenDrafts[draftKey(mode, key)] ?? '')"
              @keydown.enter="editToken(mode, key, tokenDrafts[draftKey(mode, key)] ?? '')"
            >
            <button
              v-if="isEdited(mode, key)"
              type="button"
              class="dx-theme-reset"
              :aria-label="`Reset --${key} (${mode}) to the derived value`"
              @click="resetToken(mode, key)"
            >
              Reset
            </button>
          </span>
        </div>
      </div>
      <p v-if="contrastFailures" class="dx-theme-warning" role="status">
        {{ contrastFailures }} token pair{{ contrastFailures === 1 ? "" : "s" }}
        in this theme fall{{ contrastFailures === 1 ? "s" : "" }} below WCAG AA.
        See <a href="#contrast">Contrast scores</a>, or reset the edited tokens.
      </p>
      <p class="dx-theme-note">
        Values take <code>#hex</code>, <code>rgb()</code> or <code>rgba()</code>.
        <template v-if="themeEdited">Edited tokens are kept in the install URL below.</template>
      </p>

      <h3 class="dx-theme-subhead">Use it in your project</h3>
      <p>
        Install the theme with the CLI ({{ preferredFramework === "vue" ? "Vue" : "React" }};
        switch in the preferences rail). It depends on <code>dx-tokens</code>,
        so the CLI writes the full token set and then this accent over it.
      </p>
      <DxCodeBlock language="bash" filename="terminal" :code="themeInstallCmd" />
      <p>Or paste the overrides into your global stylesheet, after the dx-tokens variables:</p>
      <DxCodeBlock language="css" filename="dx-theme.css" :code="themeCss" />
      <p class="dx-theme-note">
        Upgrading from an earlier dx-tokens: <code>--dx-on-accent</code> is
        now white and is drawn on the new <code>--dx-accent-fill</code>.
        Update <code>dx-tokens</code> and the installed components together.
        Components from before this change paint <code>--dx-accent</code>
        under the white label, and your own CSS that pairs those two should
        move to <code>--dx-accent-fill</code>.
      </p>
    </section>

    <section class="dx-doc-section" aria-labelledby="shadcn-variables">
      <h2 id="shadcn-variables">Use with shadcn components</h2>
      <p>
        Already using shadcn or shadcn-vue? Install <code>dx-shadcn</code> and
        shadcn's own variables (<code>--background</code>, <code>--primary</code>,
        <code>--border</code>, <code>--ring</code>, <code>--radius</code>…) are
        set from the <code>--dx-*</code> tokens, so both libraries share one theme,
        accent presets and custom themes included. It replaces the values those
        variables had in your stylesheet.
      </p>
      <DxCodeBlock language="bash" filename="terminal" :code="shadcnBridgeCmd" />
      <p>Or paste the mapping after the dx-tokens variables:</p>
      <DxCodeBlock language="css" filename="dx-shadcn.css" :code="shadcnBridgeCss" />
    </section>

      <section class="dx-doc-section" aria-labelledby="palette">
      <h2 id="palette">Color &amp; surface tokens</h2>
      <div
        v-for="grp in tokenGroups"
        :key="grp"
        style="margin-bottom: 20px"
      >
        <strong
          style="
            display: block;
            font-size: 13px;
            margin-bottom: 10px;
            color: var(--dx-ink);
          "
        >
          {{ grp }}
        </strong>
        <div
          style="
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
            gap: 10px;
          "
        >
          <button
            v-for="tok in dxDesignTokens.filter((t) => t.group === grp)"
            :key="tok.cssVar"
            type="button"
            style="
              display: flex;
              align-items: center;
              gap: 11px;
              padding: 10px 12px;
              border-radius: var(--dx-radius-md);
              border: 1px solid var(--dx-line);
              background: var(--dx-paper);
              text-align: left;
            "
            @click="copyVar(tok.cssVar)"
          >
            <span
              :style="{
                width: '32px',
                height: '32px',
                borderRadius: 'var(--dx-radius-sm)',
                background: tok.value,
                border: '1px solid rgba(33, 28, 25, 0.15)',
                flexShrink: 0,
              }"
              aria-hidden="true"
            />
            <div style="min-width: 0; flex: 1">
              <div style="display: flex; justify-content: space-between; font-size: 12.5px">
                <strong style="color: var(--dx-ink)">{{ tok.name }}</strong>
                <code style="font-size: 11px; color: var(--dx-accent-ink)">
                  {{ copiedToken === tok.cssVar ? "Copied" : tok.value }}
                </code>
              </div>
              <code style="font-size: 11px; color: var(--dx-muted)">
                {{ tok.cssVar }}
              </code>
            </div>
          </button>
        </div>
      </div>
    </section>

    <section class="dx-doc-section" aria-labelledby="contrast">
      <h2 id="contrast">Contrast scores</h2>
      <p>
        WCAG 2.2 ratios for the token pairs the components draw with, measured
        from <code>dx-tokens</code> with the accent theme you chose, in light and dark. Body text
        needs 4.5:1 (1.4.3); input borders and focus rings need 3:1 (1.4.11).
        <template v-if="contrastFailures">
          {{ contrastFailures }} pair{{ contrastFailures === 1 ? "" : "s" }}
          fall below the ratio their use requires.
        </template>
        <template v-else-if="!contrastUnscored.length">
          Every pair meets the ratio its use requires.
        </template>
        <template v-if="contrastUnscored.length">
          {{ contrastUnscored.length }} pair{{ contrastUnscored.length === 1 ? "" : "s" }}
          could not be scored:
          {{ contrastUnscored.map((p) => `--${p.fg} on --${p.bg} (${p.mode})`).join(", ") }}.
        </template>
        The same scores ship in the <code>dx-tokens</code> registry item under
        <code>meta.contrast</code>.
      </p>
      <div v-for="mode in (['light', 'dark'] as const)" :key="mode" class="dx-contrast-mode">
        <h3 :id="`contrast-${mode}`">{{ mode === "light" ? "Light" : "Dark" }}</h3>
        <DxDataTable
          :columns="contrastColumns"
          :rows="contrastRows(mode)"
          :aria-label="`${mode === 'light' ? 'Light' : 'Dark'} mode contrast scores`"
        >
          <template #cell-pair="{ row }">
            <span style="display: block; color: var(--dx-ink)">{{ row.pair }}</span>
            <code style="font-size: 11px; color: var(--dx-muted)">{{ row.tokens }}</code>
          </template>
          <template #cell-sample="{ row }">
            <span
              class="dx-contrast-sample"
              :style="{ color: String(row.fg), background: String(row.bg) }"
              aria-hidden="true"
            />
          </template>
          <template #cell-ratio="{ row }">
            <code>{{ Number(row.ratio).toFixed(2) }}:1</code>
          </template>
          <template #cell-level="{ row }">
            <span
              class="dx-badge"
              :class="row.pass === 'yes' ? 'dx-badge-success' : 'dx-badge-danger'"
            >
              {{ row.level }}<template v-if="row.pass === 'no'"> · needs {{ row.required }}:1</template>
            </span>
          </template>
        </DxDataTable>
      </div>
    </section>

    <section class="dx-doc-section" aria-labelledby="css-variables">
      <h2 id="css-variables">CSS variables</h2>
      <p>
        Every <code>dx-tokens</code> variable with the accent theme and radius
        you chose, light and dark.
      </p>
      <DxCodeBlock
        language="css"
        filename="dxlab-tokens.css"
        :code="exportCalibratedCss()"
      />
    </section>

    <section class="dx-doc-section" aria-labelledby="tailwind-v4">
      <h2 id="tailwind-v4">Tailwind CSS v4</h2>
      <p>Drop into your main stylesheet when using Tailwind CSS v4.</p>
      <DxCodeBlock language="css" filename="app.css" :code="tailwindV4Export" />
    </section>

      <template #footer>
        <nav class="dx-doc-pager" aria-label="Documentation pagination">
          <NuxtLink to="/cli" class="dx-doc-pager-card">
            <small>
              <UiIcon name="arrow-left" :size="13" />
              <span>Previous</span>
            </small>
            <strong>Installation &amp; CLI</strong>
          </NuxtLink>

          <NuxtLink to="/native" class="dx-doc-pager-card is-next">
            <small>
              <span>Next</span>
              <UiIcon name="arrow-right" :size="13" />
            </small>
            <strong>React Native &amp; Expo</strong>
          </NuxtLink>
        </nav>
      </template>
    </DxPageLayout>
  </article>
</template>

<style scoped>
.dx-theme-presets {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 10px;
  margin: 16px 0;
}
.dx-theme-preset {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  padding: 11px 12px;
  border: 1px solid var(--dx-line);
  border-radius: var(--dx-radius-md);
  background: var(--dx-paper);
  text-align: left;
}
.dx-theme-preset.is-active {
  border-color: var(--dx-ink);
  box-shadow: 0 0 0 1px var(--dx-ink);
}
.dx-theme-preset strong {
  display: block;
  font-size: 13px;
  color: var(--dx-ink);
}
.dx-theme-preset small {
  display: block;
  font-size: 11.5px;
  color: var(--dx-muted);
  line-height: 1.4;
}
.dx-theme-preset-swatch,
.dx-theme-preset-picker {
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--dx-ink) 15%, transparent);
}
.dx-theme-preset-picker,
.dx-theme-token-picker {
  padding: 0;
  overflow: hidden;
  cursor: pointer;
  background: none;
}
.dx-theme-preset-picker::-webkit-color-swatch-wrapper,
.dx-theme-token-picker::-webkit-color-swatch-wrapper {
  padding: 0;
}
.dx-theme-preset-picker::-webkit-color-swatch,
.dx-theme-token-picker::-webkit-color-swatch {
  border: none;
}
.dx-theme-hex {
  width: 100%;
  min-width: 0;
  margin-top: 3px;
  padding: 3px 6px;
  font: 12px var(--dx-mono);
  color: var(--dx-ink);
  background: var(--dx-paper);
  border: 1px solid var(--dx-border-input);
  border-radius: var(--dx-radius-sm);
}
.dx-theme-hex:focus-visible {
  outline: 2px solid var(--dx-accent);
  outline-offset: 1px;
}
.dx-theme-preview {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border: 1px solid var(--dx-line);
  border-radius: var(--dx-radius-lg);
  background: var(--dx-wash);
}
.dx-theme-preview-link {
  color: var(--dx-accent-ink);
  font-weight: 580;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.dx-theme-preview-chip {
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--dx-accent-soft);
  color: var(--dx-accent-ink);
  font-size: 12.5px;
  font-weight: 580;
}
.dx-theme-preview-check {
  display: inline-grid;
  place-items: center;
  width: 18px;
  height: 18px;
  border-radius: var(--dx-radius-sm);
  background: var(--dx-accent-fill);
  color: var(--dx-on-accent);
  font-size: 12px;
  font-weight: 700;
}
.dx-theme-subhead {
  font-size: 14px;
  margin: 22px 0 10px;
}
.dx-theme-tokens {
  border: 1px solid var(--dx-line);
  border-radius: var(--dx-radius-md);
  overflow: hidden;
}
.dx-theme-token-row {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr) minmax(0, 1fr);
  gap: 12px;
  align-items: center;
  padding: 9px 12px;
  border-top: 1px solid var(--dx-line);
  font-size: 12.5px;
}
.dx-theme-token-row:first-child {
  border-top: 0;
}
.dx-theme-token-row.is-head {
  background: var(--dx-surface-subtle);
  font-weight: 600;
  color: var(--dx-muted);
}
.dx-theme-token-row code {
  color: var(--dx-ink);
}
.dx-theme-token-row small {
  display: block;
  color: var(--dx-muted);
  font-size: 11px;
  line-height: 1.35;
}
.dx-theme-token-cell {
  display: flex;
  align-items: center;
  gap: 6px;
}
.dx-theme-token-cell .dx-theme-hex {
  margin-top: 0;
}
.dx-theme-token-picker {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  border-radius: var(--dx-radius-sm);
  border: 1px solid color-mix(in srgb, var(--dx-ink) 15%, transparent);
}
.dx-theme-reset {
  font-size: 11px;
  color: var(--dx-accent-ink);
  font-weight: 580;
}
.dx-theme-warning {
  margin-top: 10px;
  padding: 8px 12px;
  border: 1px solid var(--dx-danger-border);
  border-radius: var(--dx-radius-md);
  background: var(--dx-danger-bg);
  color: var(--dx-danger);
  font-size: 12.5px;
}
.dx-theme-warning a {
  color: inherit;
  text-decoration: underline;
}
.dx-theme-note {
  font-size: 12px;
  margin-top: 8px;
}
@media (max-width: 720px) {
  .dx-theme-token-row {
    grid-template-columns: 1fr;
  }
  .dx-theme-token-row.is-head {
    display: none;
  }
}
.dx-contrast-mode + .dx-contrast-mode {
  margin-top: 18px;
}
.dx-contrast-mode h3 {
  font-size: 13px;
  margin: 0 0 8px;
}
.dx-contrast-sample {
  display: inline-grid;
  place-items: center;
  width: 40px;
  height: 26px;
  border-radius: var(--dx-radius-sm);
  border: 1px solid rgba(33, 28, 25, 0.15);
  font-weight: 620;
  font-size: 13px;
}
/* A swatch, not text: it shows failing pairs on purpose, so the glyph is
   drawn with ::before and stays out of the page's own text-contrast audit. */
.dx-contrast-sample::before {
  content: "Aa";
}
</style>
