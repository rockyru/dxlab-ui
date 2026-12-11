<script setup lang="ts">
import type { DxBadgeTone } from "~/components/dx/Badge.vue";
import type {
  DxButtonSize,
  DxButtonVariant,
} from "~~/registry/vue/button.vue";
import type { DxCalloutTone } from "~/components/dx/Callout.vue";
import type { DxIconName } from "~/data/ui/icons";
import { UI_RADIUS_PRESETS } from "~/composables/useUiHost";
import {
  buildAiComponentPrompt,
  buildShadcnCliCommand,
  buildShadcnRegistryItem,
  uiComponents,
} from "~/data/uiLibrary";
import {
  buildBreadcrumbSchema,
  ORG_ID,
  SITE_URL,
  WEBSITE_ID,
} from "~/utils/seoSchema";

definePageMeta({ key: (route) => route.path });

const slug = String(useRoute().params.slug || "");
const compIndex = uiComponents.findIndex((c) => c.slug === slug);
const comp = compIndex >= 0 ? uiComponents[compIndex] : undefined;

if (!comp) {
  throw createError({ statusCode: 404, statusMessage: "Component not found" });
}

const prevComp = compIndex > 0 ? uiComponents[compIndex - 1] : undefined;
const nextComp =
  compIndex < uiComponents.length - 1 ? uiComponents[compIndex + 1] : undefined;

usePageMeta(comp.seoTitle, comp.description, {
  image: "tools/workbench",
  imageAlt: `${comp.title} (<${comp.tag}>) — DXLAB UI`,
  schemaNodes: [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "DXLAB UI", path: "/" },
      { name: comp.title, path: `/${comp.slug}` },
    ]),
    {
      "@type": "SoftwareSourceCode",
      "@id": `${SITE_URL}/ui/${comp.slug}#component`,
      name: `${comp.title} (<${comp.tag}>)`,
      description: comp.description,
      programmingLanguage: ["Vue 3", "React", "TypeScript", "Tailwind CSS"],
      runtimePlatform: ["Nuxt 4", "Next.js"],
      url: `${SITE_URL}/ui/${comp.slug}`,
      author: { "@id": ORG_ID },
      isPartOf: { "@id": WEBSITE_ID },
    },
  ],
});

const { registryOrigin, theme, preferredFramework, radiusPreset, radiusVars } = useUiHost();

const previewMode = ref<"preview" | "code">("preview");
const showCode = computed({
  get: () => previewMode.value === "code",
  set: (on: boolean) => { previewMode.value = on ? "code" : "preview"; },
});
const codeFrameworks = [
  { value: "vue", label: "Vue 3" },
  { value: "react", label: "React" },
] as const;
function onCodeTabKey(e: KeyboardEvent) {
  codeFramework.value = codeFramework.value === "vue" ? "react" : "vue";
  const list = (e.currentTarget as HTMLElement).parentElement;
  nextTick(() =>
    list?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus(),
  );
}
const codeFramework = ref<"vue" | "react">(
  preferredFramework.value === "react" ? "react" : "vue",
);
watch(preferredFramework, (fw) => {
  codeFramework.value = fw === "react" ? "react" : "vue";
});
const previewKey = ref(0);
const viewports = [
  { value: "desktop", label: "Full width" },
  { value: "tablet", label: "Tablet, 768px" },
  { value: "mobile", label: "Mobile, 390px" },
] as const;
const installMode = ref<"cli" | "registry">("cli");
const viewport = ref<"desktop" | "tablet" | "mobile">("desktop");

const viewportLabel = computed(() =>
  viewport.value === "tablet"
    ? "768px"
    : viewport.value === "mobile"
      ? "390px"
      : "Fluid",
);

const canvasSurface = ref<"light" | "dark">(
  theme.value === "dark" ? "dark" : "light",
);
watch(theme, (t) => {
  canvasSurface.value = t === "dark" ? "dark" : "light";
});
const effectiveSurface = computed(() =>
  canvasSurface.value === "dark"
    ? "dark"
    : theme.value === "warm"
      ? "wash"
      : "paper",
);

const cliCommand = computed(() =>
  buildShadcnCliCommand(
    comp.slug,
    preferredFramework.value,
    registryOrigin.value,
  ),
);

const registryJsonString = computed(() =>
  JSON.stringify(
    buildShadcnRegistryItem(comp, preferredFramework.value, registryOrigin.value),
    null,
    2,
  ),
);

const aiPromptString = computed(() =>
  buildAiComponentPrompt(comp, preferredFramework.value, registryOrigin.value),
);

useUiToc(
  [
    { id: "preview", text: "Preview" },
    { id: "installation", text: "Installation" },
    { id: "usage", text: "Usage" },
    { id: "api-reference", text: "API reference" },
    { id: "accessibility", text: "Accessibility" },
  ],
  computed(() => ({
    title: comp.title,
    slug: comp.slug,
    tag: comp.tag,
    category: comp.category,
    aiPrompt: aiPromptString.value,
  })),
);

// Interactive Prop Knobs for Core Primitives
const btnVariant = ref<DxButtonVariant>("primary");
const btnSize = ref<DxButtonSize>("md");
const btnLabel = ref("Deploy to Cloudflare");
const btnLoading = ref(false);
const btnDisabled = ref(false);

/* Button style tokens (--dx-btn-*). Defaults mirror registry/vue/button.vue. */
const btnSwatches = [
  { value: "#ff5722", label: "Signal orange" },
  { value: "#232326", label: "Ink" },
  { value: "#4f46e5", label: "Indigo" },
  { value: "#2563eb", label: "Blue" },
  { value: "#2f7a57", label: "Green" },
  { value: "#b3243b", label: "Crimson" },
] as const;
const BTN_STYLE_DEFAULTS = {
  base: "#ff5722",
  radius: 8,
  highlight: 22,
  depth: 2,
  gradient: 10,
};
const btnStyle = reactive({ ...BTN_STYLE_DEFAULTS });
// The button's corner slider follows the Radius preference (md step).
const presetBtnRadius = () => parseInt(UI_RADIUS_PRESETS[radiusPreset.value].md, 10) || 0;
btnStyle.radius = presetBtnRadius();
watch(radiusPreset, () => {
  btnStyle.radius = presetBtnRadius();
});
const btnSliders = [
  { key: "radius", label: "Corner radius", min: 0, max: 24, unit: "px" },
  { key: "highlight", label: "Inset highlight", min: 0, max: 50, unit: "%" },
  { key: "depth", label: "Shadow depth", min: 0, max: 8, unit: "px" },
  { key: "gradient", label: "Surface gradient", min: 0, max: 30, unit: "%" },
] as const;
const btnTokens = computed(() => ({
  "--dx-btn-base": btnStyle.base,
  "--dx-btn-radius": `${btnStyle.radius}px`,
  "--dx-btn-highlight": (btnStyle.highlight / 100).toFixed(2),
  "--dx-btn-depth": `${btnStyle.depth}px`,
  "--dx-btn-gradient": `${btnStyle.gradient}%`,
}));
const btnTokensCss = computed(
  () =>
    `:root {\n${Object.entries(btnTokens.value)
      .map(([k, v]) => `  ${k}: ${v};`)
      .join("\n")}\n}`,
);
function pickBtnBase(hex: string) {
  btnStyle.base = hex;
  btnVariant.value = "primary";
}
function onSwatchKey(e: KeyboardEvent, dir: 1 | -1) {
  const i = btnSwatches.findIndex((x) => x.value === btnStyle.base);
  const n = btnSwatches.length;
  pickBtnBase(btnSwatches[(i + dir + n) % n]!.value);
  const group = (e.currentTarget as HTMLElement).parentElement;
  nextTick(() =>
    group?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus(),
  );
}
function resetBtnStyle() {
  Object.assign(btnStyle, BTN_STYLE_DEFAULTS, { radius: presetBtnRadius() });
}
const btnCssCopied = ref(false);
async function copyBtnCss() {
  try {
    await navigator.clipboard.writeText(btnTokensCss.value);
    btnCssCopied.value = true;
    setTimeout(() => (btnCssCopied.value = false), 1600);
  } catch {
    btnCssCopied.value = false;
  }
}

const badgeTone = ref<DxBadgeTone>("success");
const badgeText = ref("Edge Worker Ready");
const badgeDot = ref(true);
const badgePulse = ref(true);

const calloutTone = ref<DxCalloutTone>("tip");
const calloutTitle = ref("Keep private API keys on the server");

const progressVal = ref(72);
const progressTone = ref<"accent" | "ink" | "success">("accent");

const metricTrend = ref<"up" | "down" | "flat">("up");
const metricValue = ref("142.8k");
const metricDelta = ref("+18.4%");

const shellShowSidebar = ref(true);
const shellShowAside = ref(true);
const shellShowFooter = ref(true);

const layoutWidth = ref<"narrow" | "default" | "wide">("default");
const layoutAside = ref(true);

const iconName = ref<DxIconName>("app-shell");
const iconSize = ref<"14" | "16" | "20" | "24">("24");
const iconStroke = ref<"1.25" | "1.5" | "1.75" | "2">("1.5");
const iconFeatured: DxIconName[] = [
  "app-shell",
  "topbar",
  "sidebar",
  "page-layout",
  "button",
  "switch",
  "metric-card",
  "agent-trace",
  "terminal",
  "palette",
];

const hasCustomKnobs = computed(() =>
  [
    "button",
    "badge",
    "callout",
    "progress",
    "metric-card",
    "app-shell",
    "page-layout",
    "icon",
  ].includes(comp.slug),
);

const propColumns = [
  { key: "name", label: "Prop", sortable: true },
  { key: "type", label: "Type" },
  { key: "defaultValue", label: "Default" },
  { key: "description", label: "Description" },
];
</script>

<template>
  <article v-if="comp" class="dx-doc-article">
    <DxPageLayout width="wide">
      <template #header>
        <DxPageHeader
          :title="comp.title"
          :description="comp.description"
          :crumbs="[
            { label: 'Docs', to: '/' },
            {
              label: comp.category,
              to: {
                path: '/',
                query: { pillar: comp.pillar },
              },
            },
            { label: comp.title },
          ]"
        >
          <template #actions>
            <DxBadge mono>
              <DxIcon :name="comp.icon" :size="13" />
              <span>&lt;{{ comp.tag }}&gt;</span>
            </DxBadge>
          </template>
        </DxPageHeader>
      </template>

      <!-- 1. Preview & Source Section -->
    <section class="dx-doc-section" aria-labelledby="preview">
      <h2 id="preview">Preview</h2>

      <div class="dx-specimen" :data-view="previewMode">
        <div class="dx-specimen-bar">
          <DxSwitch
            v-model="showCode"
            size="sm"
            label="Show code"
          />
          <span class="dx-specimen-spacer" />
          <template v-if="previewMode === 'preview'">
            <div class="dx-specimen-tools" role="group" aria-label="Canvas surface">
              <button
                v-for="sf in (['light', 'dark'] as const)"
                :key="sf"
                type="button"
                class="dx-specimen-tool"
                :aria-pressed="canvasSurface === sf"
                :aria-label="sf === 'light' ? 'Light canvas' : 'Dark canvas'"
                :title="sf === 'light' ? 'Light canvas' : 'Dark canvas'"
                @click="canvasSurface = sf"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <template v-if="sf === 'light'">
                    <circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                  </template>
                  <path v-else d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
                </svg>
              </button>
            </div>
            <span class="dx-specimen-divider" aria-hidden="true" />
            <div class="dx-specimen-tools" role="group" aria-label="Viewport width">
              <button
                v-for="vp in viewports"
                :key="vp.value"
                type="button"
                class="dx-specimen-tool"
                :aria-pressed="viewport === vp.value"
                :aria-label="vp.label"
                :title="vp.label"
                @click="viewport = vp.value"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <template v-if="vp.value === 'desktop'">
                    <rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" />
                  </template>
                  <template v-else-if="vp.value === 'tablet'">
                    <rect x="5" y="3" width="14" height="18" rx="2" /><path d="M11 18h2" />
                  </template>
                  <template v-else>
                    <rect x="7.5" y="3" width="9" height="18" rx="2" /><path d="M11 18h2" />
                  </template>
                </svg>
              </button>
            </div>
            <span class="dx-specimen-divider" aria-hidden="true" />
            <button
              type="button"
              class="dx-specimen-tool"
              aria-label="Reset preview"
              title="Reset preview"
              @click="previewKey++"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" />
              </svg>
            </button>
          </template>
        </div>

        <template v-if="previewMode === 'preview'">
        <div class="dx-specimen-canvas" :data-dx-surface="effectiveSurface" :style="radiusVars">
          <span class="dx-specimen-tag">&lt;{{ comp.tag }}&gt;</span>
          <span class="dx-specimen-size">{{ viewportLabel }}</span>
          <div
            :key="previewKey"
            :class="[
              'dx-viewport-frame',
              viewport === 'tablet' ? 'dx-viewport-tablet' : '',
              viewport === 'mobile' ? 'dx-viewport-mobile' : '',
            ]"
          >
            <template v-if="comp.slug === 'button'">
              <DxButton
                :variant="btnVariant"
                :size="btnSize"
                :style="btnTokens"
                :loading="btnLoading"
                :disabled="btnDisabled"
              >
                {{ btnLabel }}
                <template #trailing>
                  <UiIcon name="arrow-right" :size="14" />
                </template>
              </DxButton>
            </template>

            <template v-else-if="comp.slug === 'badge'">
              <DxBadge :tone="badgeTone" :dot="badgeDot" :pulse="badgePulse">
                {{ badgeText }}
              </DxBadge>
            </template>

            <template v-else-if="comp.slug === 'callout'">
              <div style="width: 100%; max-width: 520px">
                <DxCallout
                  :tone="calloutTone"
                  :title="calloutTitle"
                  description="Store private API keys inside Cloudflare Worker runtime secrets rather than public bundle variables."
                />
              </div>
            </template>

            <template v-else-if="comp.slug === 'progress'">
              <div style="width: 100%; max-width: 420px">
                <DxProgress
                  label="Context window budget"
                  :value="progressVal"
                  :tone="progressTone"
                />
              </div>
            </template>

            <template v-else-if="comp.slug === 'metric-card'">
              <div style="width: 100%; max-width: 340px">
                <DxMetricCard
                  label="Edge Worker Requests"
                  :value="metricValue"
                  :delta="metricDelta"
                  :trend="metricTrend"
                  caption="p99 latency 4.2ms"
                  :sparkline="
                    metricTrend === 'down'
                      ? [84, 76, 70, 62, 54, 48, 39]
                      : [22, 31, 29, 46, 52, 68, 89]
                  "
                />
              </div>
            </template>

            <template v-else-if="comp.slug === 'app-shell'">
              <div style="width: 100%">
                <DxAppShell contained :surface="effectiveSurface">
                  <template #header>
                    <DxTopbar :sticky="false" nav-label="Interactive shell preview">
                      <template #brand>
                        <span class="dx-docs-brand" style="font-size: 14px">
                          <strong>DXLAB</strong>
                          <span class="dx-docs-brand-sep">/</span>
                          <span class="dx-docs-brand-sub" style="font-size: 12px">Cloud</span>
                        </span>
                      </template>
                      <template #nav>
                        <a href="#preview" class="is-active" @click.prevent>Overview</a>
                        <a href="#preview" @click.prevent>Workers</a>
                        <a href="#preview" @click.prevent>Logs</a>
                      </template>
                      <template #actions>
                        <DxBadge tone="accent" dot>Live</DxBadge>
                      </template>
                    </DxTopbar>
                  </template>

                  <template v-if="shellShowSidebar" #sidebar>
                    <DxSidebar
                      :groups="[
                        {
                          title: 'Workspace',
                          count: 3,
                          items: [
                            { key: 'overview', label: 'Overview', active: true },
                            { key: 'routes', label: 'Edge Routes' },
                            { key: 'keys', label: 'API Keys' },
                          ],
                        },
                      ]"
                    />
                  </template>

                  <DxPageHeader
                    title="Worker Overview"
                    description="Responsive 3-column shell with optional sidebar, aside, and footer."
                    :crumbs="[{ label: 'Console' }, { label: 'Overview' }]"
                  />
                  <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
                    <DxMetricCard label="Requests / 24h" value="1.42M" delta="+18%" trend="up" caption="" />
                    <DxMetricCard label="Edge p99" value="4.2ms" delta="-12%" trend="up" caption="" />
                  </div>

                  <template v-if="shellShowAside" #aside>
                    <div class="dx-rail-title">On this page</div>
                    <ol class="dx-toc-list">
                      <li class="is-active"><a href="#preview" @click.prevent>Telemetry</a></li>
                      <li><a href="#preview" @click.prevent>Bindings</a></li>
                    </ol>
                  </template>

                  <template v-if="shellShowFooter" #footer>
                    <span><strong>DXLAB Shell</strong> · 3-column layout</span>
                    <span>MIT</span>
                  </template>
                </DxAppShell>
              </div>
            </template>

            <template v-else-if="comp.slug === 'page-layout'">
              <div
                style="width: 100%; border: 1px solid var(--dx-line); border-radius: var(--dx-radius-md); background: var(--dx-paper); padding: 16px"
              >
                <DxPageLayout :width="layoutWidth" :sticky-aside="false">
                  <template #header>
                    <DxPageHeader
                      title="Workspace Quota"
                      description="Switch width and aside visibility using the controls below."
                      :crumbs="[{ label: 'Console' }, { label: 'Quota' }]"
                    />
                  </template>

                  <DxCard title="Monthly Build Minutes" description="Distributed across Workers & static assets.">
                    <DxProgress label="740 / 1,000 mins" :value="74" />
                  </DxCard>

                  <template v-if="layoutAside" #aside>
                    <DxCallout tone="tip" title="Aside rail" description="Sticks on scroll in full-page views." />
                  </template>

                  <template #footer>
                    <small style="color: var(--dx-muted)">
                      Width: <code>{{ layoutWidth }}</code> · Aside:
                      <code>{{ layoutAside ? "visible" : "hidden" }}</code>
                    </small>
                  </template>
                </DxPageLayout>
              </div>
            </template>

            <template v-else-if="comp.slug === 'icon'">
              <div style="display: flex; flex-direction: column; align-items: center; gap: 16px">
                <div
                  style="width: 72px; height: 72px; border-radius: var(--dx-radius-lg); border: 1px solid var(--dx-line); background: var(--dx-paper); display: grid; place-items: center; color: var(--dx-ink)"
                >
                  <DxIcon
                    :name="iconName"
                    :size="Number(iconSize)"
                    :stroke-width="Number(iconStroke)"
                  />
                </div>
                <DxBadge mono>{{ iconName }} · {{ iconSize }}px · {{ iconStroke }}px</DxBadge>
              </div>
            </template>

            <div
              v-else
              :style="{
                width: '100%',
                maxWidth:
                  comp.pillar === 'Templates' || comp.slug === 'icon-set'
                    ? '100%'
                    : '640px',
              }"
            >
              <DxShowcasePreview :slug="comp.slug" mode="stage" />
            </div>
          </div>
        </div>

        <div v-if="hasCustomKnobs" class="ui-controls-panel">
          <span class="dx-specimen-knobs-title">Props</span>
          <template v-if="comp.slug === 'button'">
            <div class="ui-control-item">
              <span class="ui-control-label">Variant</span>
              <DxSegmented
                v-model="btnVariant"
                aria-label="Button variant"
                :items="['primary', 'dark', 'secondary', 'outline', 'glass', 'ghost', 'danger'].map((v) => ({ value: v, label: v }))"
              />
            </div>
            <div class="ui-control-item">
              <span class="ui-control-label">Size</span>
              <DxSegmented
                v-model="btnSize"
                aria-label="Button size"
                :items="['sm', 'md', 'lg'].map((v) => ({ value: v, label: v }))"
              />
            </div>
            <DxInput v-model="btnLabel" label="Label" />
            <DxSwitch v-model="btnLoading" size="sm" label="Loading" />
            <DxSwitch v-model="btnDisabled" size="sm" label="Disabled" />

            <div class="dx-style-knobs">
              <span class="dx-specimen-knobs-title">Style tokens <small>--dx-btn-*</small></span>
              <div class="dx-style-row">
                <span id="k-btn-base" class="ui-control-label">Base color</span>
                <div class="dx-swatches" role="radiogroup" aria-labelledby="k-btn-base">
                  <button
                    v-for="sw in btnSwatches"
                    :key="sw.value"
                    type="button"
                    role="radio"
                    class="dx-swatch"
                    :aria-checked="btnStyle.base === sw.value"
                    :aria-label="sw.label"
                    :title="sw.label"
                    :tabindex="btnStyle.base === sw.value ? 0 : -1"
                    :style="{ '--swatch': sw.value }"
                    @click="pickBtnBase(sw.value)"
                    @keydown.right.down.prevent="onSwatchKey($event, 1)"
                    @keydown.left.up.prevent="onSwatchKey($event, -1)"
                  />
                </div>
              </div>
              <div v-for="sl in btnSliders" :key="sl.key" class="dx-style-row dx-style-slider">
                <label :for="`k-btn-${sl.key}`" class="ui-control-label">{{ sl.label }}</label>
                <input
                  :id="`k-btn-${sl.key}`"
                  v-model.number="btnStyle[sl.key]"
                  type="range"
                  :min="sl.min"
                  :max="sl.max"
                  step="1"
                  class="dx-style-range"
                  :style="{ '--fill': `${((btnStyle[sl.key] - sl.min) / (sl.max - sl.min)) * 100}%` }"
                >
                <output :for="`k-btn-${sl.key}`" class="dx-style-value">{{ btnStyle[sl.key] }}{{ sl.unit }}</output>
              </div>
              <div class="dx-style-row dx-style-actions">
                <span aria-hidden="true" />
                <DxButton size="sm" @click="resetBtnStyle">Reset</DxButton>
                <DxButton size="sm" variant="dark" @click="copyBtnCss">
                  <template #leading>
                    <UiIcon :name="btnCssCopied ? 'check' : 'copy'" :size="13" />
                  </template>
                  {{ btnCssCopied ? "Copied" : "Copy CSS" }}
                </DxButton>
                <span class="dx-sr-only" aria-live="polite">{{ btnCssCopied ? "Button tokens copied" : "" }}</span>
              </div>
            </div>
          </template>

          <template v-else-if="comp.slug === 'badge'">
            <div class="ui-control-item">
              <span class="ui-control-label">Tone</span>
              <DxTabs
                v-model="badgeTone"
                inline
                size="sm"
                aria-label="Badge tone"
                :items="['neutral', 'accent', 'ink', 'success', 'warning', 'danger']"
              />
            </div>
            <DxInput v-model="badgeText" label="Label" />
            <DxSwitch v-model="badgeDot" size="sm" label="Dot" />
            <DxSwitch v-model="badgePulse" size="sm" label="Pulse" />
          </template>

          <template v-else-if="comp.slug === 'callout'">
            <div class="ui-control-item">
              <span class="ui-control-label">Tone</span>
              <DxTabs
                v-model="calloutTone"
                inline
                size="sm"
                aria-label="Callout tone"
                :items="['tip', 'info', 'success', 'warning', 'danger']"
              />
            </div>
            <DxInput v-model="calloutTitle" label="Heading" />
          </template>

          <template v-else-if="comp.slug === 'progress'">
            <div class="ui-control-item" style="min-width: 180px">
              <label for="k-prg-v">Value ({{ progressVal }}%)</label>
              <input
                id="k-prg-v"
                v-model.number="progressVal"
                type="range"
                min="0"
                max="100"
                class="dx-slider-track"
                style="height: 34px"
              >
            </div>
            <div class="ui-control-item">
              <span class="ui-control-label">Tone</span>
              <DxTabs
                v-model="progressTone"
                inline
                size="sm"
                aria-label="Progress tone"
                :items="['accent', 'ink', 'success']"
              />
            </div>
          </template>

          <template v-else-if="comp.slug === 'metric-card'">
            <DxInput v-model="metricValue" label="Value" />
            <DxInput v-model="metricDelta" label="Delta" />
            <div class="ui-control-item">
              <span class="ui-control-label">Trend</span>
              <DxTabs
                v-model="metricTrend"
                inline
                size="sm"
                aria-label="Metric trend"
                :items="['up', 'down', 'flat']"
              />
            </div>
          </template>

          <template v-else-if="comp.slug === 'app-shell'">
            <DxSwitch v-model="shellShowSidebar" size="sm" label="Show sidebar" />
            <DxSwitch v-model="shellShowAside" size="sm" label="Show aside" />
            <DxSwitch v-model="shellShowFooter" size="sm" label="Show footer" />
          </template>

          <template v-else-if="comp.slug === 'page-layout'">
            <div class="ui-control-item">
              <span class="ui-control-label">Width</span>
              <DxTabs
                v-model="layoutWidth"
                inline
                size="sm"
                aria-label="Page layout width"
                :items="['narrow', 'default', 'wide']"
              />
            </div>
            <DxSwitch v-model="layoutAside" size="sm" label="Show aside" />
          </template>

          <template v-else-if="comp.slug === 'icon'">
            <div class="ui-control-item" style="flex: 1 1 100%">
              <span class="ui-control-label">Glyph</span>
              <div style="display: flex; flex-wrap: wrap; gap: 6px">
                <button
                  v-for="g in iconFeatured"
                  :key="g"
                  type="button"
                  :title="g"
                  :class="[
                    'dx-icon-tile',
                    { 'is-copied': iconName === g },
                  ]"
                  style="padding: 6px 9px; flex-direction: row; gap: 6px"
                  @click="iconName = g"
                >
                  <DxIcon :name="g" :size="15" />
                  <span class="dx-icon-tile-name">{{ g }}</span>
                </button>
              </div>
            </div>
            <div class="ui-control-item">
              <span class="ui-control-label">Size</span>
              <DxTabs
                v-model="iconSize"
                inline
                size="sm"
                aria-label="Icon size"
                :items="['14', '16', '20', '24']"
              />
            </div>
            <div class="ui-control-item">
              <span class="ui-control-label">Stroke</span>
              <DxTabs
                v-model="iconStroke"
                inline
                size="sm"
                aria-label="Icon stroke width"
                :items="['1.25', '1.5', '1.75', '2']"
              />
            </div>
          </template>
        </div>
        </template>

        <DxCodeBlock
          v-else
          :language="codeFramework === 'react' ? 'tsx' : 'vue'"
          :filename="codeFramework === 'react' ? comp.reactFileName : comp.fileName"
          :code="codeFramework === 'react' ? comp.reactSource : comp.vueSource"
        >
          <template #tabs>
            <div class="dx-code-tabs" role="tablist" aria-label="Source framework">
              <button
                v-for="fw in codeFrameworks"
                :key="fw.value"
                type="button"
                role="tab"
                class="dx-code-tab"
                :aria-selected="codeFramework === fw.value"
                :tabindex="codeFramework === fw.value ? 0 : -1"
                @click="codeFramework = fw.value"
                @keydown.left.right.prevent="onCodeTabKey"
              >
                {{ fw.label }}
              </button>
            </div>
          </template>
        </DxCodeBlock>
      </div>
    </section>

    <!-- 2. Installation Section -->
    <section class="dx-doc-section" aria-labelledby="installation">
      <div
        style="
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 10px;
        "
      >
        <h2 id="installation" style="margin: 0">Installation</h2>
        <DxTabs
          v-model="installMode"
          inline
          aria-label="Installation method"
          :items="[
            { value: 'cli', label: 'Shadcn CLI' },
            { value: 'registry', label: 'Registry JSON' },
          ]"
        />
      </div>

      <p>
        Pull the editable
        {{ preferredFramework === "react" ? "React TSX" : "Vue 3 SFC" }} source
        directly into your repository. Switch between React and Vue in the
        right-hand preferences rail.
      </p>

      <DxCodeBlock
        v-if="installMode === 'cli'"
        language="bash"
        filename="Terminal"
        :code="cliCommand"
      />

      <DxCodeBlock
        v-else
        language="json"
        :filename="
          preferredFramework === 'vue'
            ? `r/vue/${comp.slug}.json`
            : `r/${comp.slug}.json`
        "
        :code="registryJsonString"
      />
    </section>

    <!-- 3. Usage Section -->
    <section class="dx-doc-section" aria-labelledby="usage">
      <h2 id="usage">Usage</h2>
      <p>
        Inside DXLAB, <code>&lt;{{ comp.tag }}&gt;</code> is auto-imported across
        all pages and tools without manual import boilerplate.
      </p>
      <DxCodeBlock
        language="vue"
        :filename="`<${comp.tag}>`"
        :code="comp.defaultUsage"
      />
    </section>

    <!-- 4. API Reference Section -->
    <section class="dx-doc-section" aria-labelledby="api-reference">
      <h2 id="api-reference">API reference</h2>
      <p>Typed props and default values for {{ comp.title }}.</p>
      <DxDataTable
        :columns="propColumns"
        :rows="
          comp.props.map((p) => ({
            name: p.name,
            type: p.type,
            defaultValue: p.defaultValue,
            description: p.description,
          }))
        "
      >
        <template #cell-name="{ value }">
          <code style="font-weight: 620">{{ value }}</code>
        </template>
        <template #cell-type="{ value }">
          <code style="font-size: 12px; color: var(--dx-accent-ink)">
            {{ value }}
          </code>
        </template>
        <template #cell-defaultValue="{ value }">
          <code style="font-size: 12px">{{ value }}</code>
        </template>
      </DxDataTable>
    </section>

    <!-- 5. Accessibility Section -->
    <section class="dx-doc-section" aria-labelledby="accessibility">
      <h2 id="accessibility">Accessibility</h2>
      <ul
        style="
          margin: 0;
          padding-left: 18px;
          color: var(--dx-muted);
          font-size: 14.5px;
          line-height: 1.75;
        "
      >
        <li v-for="note in comp.a11yNotes" :key="note">{{ note }}</li>
      </ul>
    </section>

      <template #footer>
        <nav class="dx-doc-pager" aria-label="Component pagination">
          <NuxtLink
            v-if="prevComp"
            :to="`/${prevComp.slug}`"
            class="dx-doc-pager-card"
          >
            <small>
              <UiIcon name="arrow-left" :size="13" />
              <span>Previous</span>
            </small>
            <strong>
              <DxIcon :name="prevComp.icon" :size="14" class="dx-pager-icon" />
              <span>{{ prevComp.title }}</span>
            </strong>
          </NuxtLink>
          <div v-else />

          <NuxtLink
            v-if="nextComp"
            :to="`/${nextComp.slug}`"
            class="dx-doc-pager-card is-next"
          >
            <small>
              <span>Next</span>
              <UiIcon name="arrow-right" :size="13" />
            </small>
            <strong>
              <span>{{ nextComp.title }}</span>
              <DxIcon :name="nextComp.icon" :size="14" class="dx-pager-icon" />
            </strong>
          </NuxtLink>
        </nav>
      </template>
    </DxPageLayout>
  </article>
</template>
