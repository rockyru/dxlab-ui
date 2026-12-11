<script setup lang="ts">
import { GITHUB_REPO } from "~/data/applications";
import type { DxSidebarGroup } from "~/components/dx/Sidebar.vue";
import type { DxIconName } from "~/data/ui/icons";
import {
  UI_RADIUS_PRESETS,
  type UiRadiusPreset,
} from "~/composables/useUiHost";
import { ACCENT_PRESETS, ACCENT_PRESET_KEYS } from "~/data/themes";
import { uiCategories, uiComponents } from "~/data/uiLibrary";

const route = useRoute();
const router = useRouter();
const {
  mainSiteOrigin,
  theme,
  radiusPreset,
  accentPreset,
  customAccent,
  preferredFramework,
  tocItems,
  activeTocId,
  pageContextMeta,
  calibrationVars,
  exportCalibratedCss,
  cmdOpen,
  mobileRailOpen,
} = useUiHost();

const cmdQuery = ref("");
const cmdIndex = ref(0);
const cmdInputEl = ref<HTMLInputElement>();
const cssModalOpen = ref(false);
const copiedPrompt = ref(false);
const copiedMcp = ref(false);
const MCP_SETUP_COMMAND = "npx shadcn@latest mcp init --client claude";

const homeHref = computed(() => ("/"));
const isDocsRoute = computed(() => route.path === "/cli" || route.path === "/tokens" || route.path === "/native");
const isAppsRoute = computed(() => route.path.startsWith("/applications"));
// Component pages are docs too; only the catalog home is "Overview".
const isOverviewRoute = computed(() => route.path === "/");
const browsePillars = [
  { key: "Primitives", label: "Primitives", icon: "button" },
  { key: "Charts", label: "Charts", icon: "area-chart" },
  { key: "Blocks", label: "Agentic & blocks", icon: "agent-composer" },
  { key: "Templates", label: "Shells & templates", icon: "app-shell" },
] as const;

watch(
  () => route.fullPath,
  () => {
    mobileRailOpen.value = false;
    cmdOpen.value = false;
  },
);

const sidebarGroups = computed<DxSidebarGroup[]>(() => [
  {
    title: "Getting started",
    items: [
      {
        key: "introduction",
        label: "Introduction",
        icon: "book",
        to: homeHref.value,
        active:
          route.path === "/" &&
          !route.query.pillar,
      },
      {
        key: "cli",
        label: "Installation & CLI",
        icon: "terminal",
        to: "/cli",
        active: route.path === "/cli",
      },
      {
        key: "tokens",
        label: "Design tokens",
        icon: "palette",
        to: "/tokens",
        active: route.path === "/tokens",
      },
      {
        key: "native",
        label: "React Native",
        icon: "drawer",
        to: "/native",
        active: route.path === "/native",
      },
      {
        key: "applications",
        label: "Applications",
        icon: "app-shell",
        to: "/applications",
        active: isAppsRoute.value,
      },
    ],
  },
  {
    title: "Browse",
    items: browsePillars.map((p) => ({
      key: `pillar-${p.key}`,
      label: p.label,
      icon: p.icon,
      to: `${homeHref.value}?pillar=${p.key}`,
      active: route.path === "/" && route.query.pillar === p.key,
    })),
  },
  ...uiCategories.map((category) => {
    const items = uiComponents.filter((c) => c.category === category);
    return {
      title: category,
      count: items.length,
      items: items.map((item) => ({
        key: item.slug,
        label: item.title,
        icon: item.icon,
        to: `/${item.slug}`,
        active: route.path === `/${item.slug}`,
      })),
    };
  }),
]);

const commandItems = computed(() => {
  const staticPages: {
    label: string;
    hint: string;
    tag: string;
    icon: DxIconName;
    to: string;
  }[] = [
    {
      label: "Introduction & Overview",
      hint: "Getting Started",
      tag: "Docs",
      icon: "book",
      to: homeHref.value,
    },
    {
      label: "Installation & Shadcn CLI",
      hint: "Getting Started",
      tag: "CLI",
      icon: "terminal",
      to: "/cli",
    },
    {
      label: "Design Tokens & CSS Variables",
      hint: "Getting Started",
      tag: "Tokens",
      icon: "palette",
      to: "/tokens",
    },
    {
      label: "React Native & Expo",
      hint: "Getting Started",
      tag: "Native",
      icon: "drawer",
      to: "/native",
    },
    {
      label: "Sample applications",
      hint: "Applications",
      tag: "Apps",
      icon: "app-shell",
      to: "/applications",
    },
  ];
  const compItems = uiComponents.map((c) => ({
    label: c.title,
    hint: c.category,
    tag: `<${c.tag}>`,
    icon: c.icon,
    to: `/${c.slug}`,
  }));
  const all = [...staticPages, ...compItems];
  const q = cmdQuery.value.trim().toLowerCase();
  if (!q) return all;
  return all.filter(
    (item) =>
      item.label.toLowerCase().includes(q) ||
      item.hint.toLowerCase().includes(q) ||
      item.tag.toLowerCase().includes(q),
  );
});

watch(commandItems, () => {
  cmdIndex.value = 0;
});

function openCommandPalette() {
  cmdOpen.value = true;
  cmdQuery.value = "";
  cmdIndex.value = 0;
  nextTick(() => cmdInputEl.value?.focus());
}

function runCommandSelection(target?: { to: string }) {
  const chosen = target ?? commandItems.value[cmdIndex.value];
  if (!chosen) return;
  cmdOpen.value = false;
  router.push(chosen.to);
}

async function copyPagePrompt() {
  if (!pageContextMeta.value.aiPrompt) return;
  try {
    await navigator.clipboard.writeText(pageContextMeta.value.aiPrompt);
    copiedPrompt.value = true;
    setTimeout(() => (copiedPrompt.value = false), 1500);
  } catch {
    copiedPrompt.value = false;
  }
}

async function copyMcpSetup() {
  try {
    await navigator.clipboard.writeText(MCP_SETUP_COMMAND);
    copiedMcp.value = true;
    setTimeout(() => (copiedMcp.value = false), 1500);
  } catch {
    copiedMcp.value = false;
  }
}

function onGlobalKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (cmdOpen.value) {
      cmdOpen.value = false;
    } else {
      openCommandPalette();
    }
  } else if (e.key === "Escape" && cmdOpen.value) {
    cmdOpen.value = false;
  } else if (
    e.key === "Escape" &&
    prefsOpen.value &&
    !e.defaultPrevented &&
    prefsRoot.value?.contains(document.activeElement)
  ) {
    // Only when focus is in the panel, so Escape in an app popup
    // closes just that popup.
    closePrefs();
  }
}

const prefsOpen = ref(false);
const prefsRoot = ref<HTMLElement | null>(null);
const prefsPanel = ref<HTMLElement | null>(null);
const prefsTrigger = ref<HTMLButtonElement | null>(null);
function closePrefs(returnFocus = true) {
  prefsOpen.value = false;
  if (returnFocus) prefsTrigger.value?.focus();
}
watch(prefsOpen, async (open) => {
  if (!open) return;
  await nextTick();
  prefsPanel.value?.focus();
});
function onPrefsOutside(e: PointerEvent) {
  if (prefsOpen.value && !prefsRoot.value?.contains(e.target as Node)) {
    closePrefs(false);
  }
}

function onCmdInputKeydown(e: KeyboardEvent) {
  if (!commandItems.value.length) return;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    cmdIndex.value = (cmdIndex.value + 1) % commandItems.value.length;
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    cmdIndex.value =
      (cmdIndex.value - 1 + commandItems.value.length) %
      commandItems.value.length;
  } else if (e.key === "Enter") {
    e.preventDefault();
    runCommandSelection();
  }
}

// The pinned footer slides away while the page scrolls and comes back once
// scrolling has rested for a moment.
const footerHidden = ref(false);
let footerTimer: ReturnType<typeof setTimeout> | undefined;
function onPageScroll() {
  footerHidden.value = true;
  clearTimeout(footerTimer);
  footerTimer = setTimeout(() => {
    footerHidden.value = false;
  }, 600);
}

onMounted(() => {
  document.addEventListener("keydown", onGlobalKeydown);
  document.addEventListener("pointerdown", onPrefsOutside);
  window.addEventListener("scroll", onPageScroll, { passive: true });
});
onBeforeUnmount(() => {
  document.removeEventListener("keydown", onGlobalKeydown);
  document.removeEventListener("pointerdown", onPrefsOutside);
  window.removeEventListener("scroll", onPageScroll);
  clearTimeout(footerTimer);
});

const surfaceAttr = computed(() =>
  theme.value === "dark" ? "dark" : theme.value === "warm" ? "wash" : "paper",
);

const radiusKeys = Object.keys(UI_RADIUS_PRESETS) as UiRadiusPreset[];
</script>

<template>
  <DxAppShell
    :class="{ 'dx-footer-away': footerHidden, 'dx-shell-wide': route.meta.wide }"
    :surface="surfaceAttr"
    :sidebar-open="mobileRailOpen"
    main-id="ui-main"
    skip-label="Skip to documentation"
    sidebar-label="Component directory"
    aside-label="On this page and preferences"
    :style="calibrationVars"
  >
    <template #header>
      <DxTopbar nav-label="Documentation sections" class="dx-docs-header--aligned">
        <template #leading>
          <button
            type="button"
            class="dx-docs-burger"
            :aria-expanded="mobileRailOpen"
            aria-label="Toggle documentation navigation"
            @click="mobileRailOpen = !mobileRailOpen"
          >
            <UiIcon :name="mobileRailOpen ? 'close' : 'menu'" :size="16" />
          </button>
        </template>

        <template #brand>
          <NuxtLink :to="homeHref" class="dx-docs-brand">
            <img
              src="/images/brand/dx.svg"
              width="42"
              height="26"
              alt="DX"
              class="dx-shell-logo"
            >
            <span>LAB</span>
            <span class="dx-docs-brand-sep" aria-hidden="true">/</span>
            <span class="dx-docs-brand-sub">UI</span>
          </NuxtLink>
        </template>

        <template #nav>
          <NuxtLink
            :to="homeHref"
            :class="{ 'is-active': isOverviewRoute }"
          >
            Overview
          </NuxtLink>
          <NuxtLink to="/cli" :class="{ 'is-active': isDocsRoute || (!isOverviewRoute && !isAppsRoute) }">
            Docs
          </NuxtLink>
          <NuxtLink to="/applications" :class="{ 'is-active': isAppsRoute }">
            Applications
          </NuxtLink>
          <span class="dx-docs-topnav-sep" aria-hidden="true" />
          <a :href="`${mainSiteOrigin}/learn`" class="dx-docs-topnav-ext">
            DX Learn
            <UiIcon name="arrow-up-right" :size="12" />
          </a>
          <a :href="`${mainSiteOrigin}/labs`" class="dx-docs-topnav-ext">
            DX Labs
            <UiIcon name="arrow-up-right" :size="12" />
          </a>
        </template>

        <template #actions>
          <button
            type="button"
            class="dx-docs-search-trigger"
            @click="openCommandPalette"
          >
            <UiIcon name="search" :size="14" />
            <span class="dx-docs-search-label">Search docs...</span>
            <DxKbd :keys="['⌘', 'K']" />
          </button>

          <a
            :href="GITHUB_REPO"
            class="dx-docs-extlink"
            aria-label="GitHub"
            target="_blank"
            rel="noopener"
          >
            <UiIcon name="github" :size="15" />
            <span class="dx-docs-gh-label">GitHub</span>
          </a>

          <a
            :href="mainSiteOrigin"
            class="dx-docs-extlink dx-docs-sitelink"
            title="Back to dxlab.cloud"
          >
            <span>dxlab.cloud</span>
            <UiIcon name="arrow-up-right" :size="13" />
          </a>
        </template>
      </DxTopbar>
    </template>

    <template #sidebar>
      <DxSidebar :groups="sidebarGroups" label="Component directory" />
    </template>

    <div
      v-if="mobileRailOpen"
      class="dx-mobile-backdrop"
      aria-hidden="true"
      @click="mobileRailOpen = false"
    />

    <slot />

    <template v-if="!route.meta.wide" #aside>
        <div v-if="tocItems.length" class="dx-toc-block">
          <div class="dx-rail-title">
            <UiIcon name="menu" :size="13" />
            <span>On this page</span>
          </div>
          <ol class="dx-toc-list">
            <li
              v-for="h in tocItems"
              :key="h.id"
              :class="[
                h.depth === 3 ? 'is-depth-3' : '',
                { 'is-active': activeTocId === h.id },
              ]"
            >
              <a :href="`#${h.id}`" @click="activeTocId = h.id">{{ h.text }}</a>
            </li>
          </ol>
        </div>

        <hr v-if="tocItems.length" class="dx-right-divider" >


        <div class="dx-toc-block">
          <div class="dx-rail-title">
            <UiIcon name="spark" :size="13" />
            <span>Use with AI</span>
          </div>
          <div class="dx-meta-links">
            <button
              v-if="pageContextMeta.aiPrompt"
              type="button"
              class="dx-meta-action"
              @click="copyPagePrompt"
            >
              <span class="dx-meta-icon">
                <UiIcon :name="copiedPrompt ? 'check' : 'copy'" :size="13" />
              </span>
              <span class="dx-meta-text">
                <strong>{{ copiedPrompt ? "Prompt copied" : "Copy AI prompt" }}</strong>
                <small>Install and use this item</small>
              </span>
            </button>

            <button type="button" class="dx-meta-action" @click="copyMcpSetup">
              <span class="dx-meta-icon">
                <UiIcon :name="copiedMcp ? 'check' : 'terminal'" :size="13" />
              </span>
              <span class="dx-meta-text">
                <strong>{{ copiedMcp ? "Command copied" : "Copy MCP setup" }}</strong>
                <small>shadcn MCP server</small>
              </span>
            </button>

            <a href="/llms.txt" target="_blank" class="dx-meta-action">
              <span class="dx-meta-icon">
                <UiIcon name="spark" :size="13" />
              </span>
              <span class="dx-meta-text">
                <strong>llms.txt</strong>
                <small>Index for AI agents</small>
              </span>
              <UiIcon class="dx-meta-out" name="arrow-up-right" :size="12" />
            </a>
          </div>
        </div>

        <hr class="dx-right-divider" >

        <div class="dx-toc-block">
          <div class="dx-rail-title">
            <UiIcon name="code" :size="13" />
            <span>Resources</span>
          </div>
          <div class="dx-meta-links">
            <a
              v-if="pageContextMeta.slug"
              :href="
                preferredFramework === 'vue'
                  ? `/r/vue/${pageContextMeta.slug}.json`
                  : `/r/${pageContextMeta.slug}.json`
              "
              target="_blank"
              class="dx-meta-action"
            >
              <span class="dx-meta-icon">
                <UiIcon name="code" :size="13" />
              </span>
              <span class="dx-meta-text">
                <strong>Registry JSON</strong>
                <small>This item, {{ preferredFramework === "vue" ? "Vue" : "React" }}</small>
              </span>
              <UiIcon class="dx-meta-out" name="arrow-up-right" :size="12" />
            </a>

            <button
              type="button"
              class="dx-meta-action"
              @click="cssModalOpen = true"
            >
              <span class="dx-meta-icon">
                <UiIcon name="layers" :size="13" />
              </span>
              <span class="dx-meta-text">
                <strong>Export theme CSS</strong>
                <small>Your current tokens</small>
              </span>
            </button>

            <a href="/r/registry.json" target="_blank" class="dx-meta-action">
              <span class="dx-meta-icon">
                <UiIcon name="terminal" :size="13" />
              </span>
              <span class="dx-meta-text">
                <strong>registry.json</strong>
                <small>Every item</small>
              </span>
              <UiIcon class="dx-meta-out" name="arrow-up-right" :size="12" />
            </a>
          </div>
        </div>
    </template>

    <template #footer>
      <span>
        <strong>DXLAB UI</strong> · Independently built in the Philippines.
        Open-source under MIT.
      </span>
      <div class="dx-docs-footer-links">
        <NuxtLink to="/cli">CLI Setup</NuxtLink>
        <NuxtLink to="/tokens">Tokens</NuxtLink>
        <a href="/r/registry.json" target="_blank">Registry JSON</a>
        <a :href="mainSiteOrigin">dxlab.cloud</a>
      </div>
    </template>

    <!-- Global ⌘K Search Modal -->
    <Teleport to="body">
      <div
        v-if="cmdOpen"
        class="dx-modal-backdrop"
        @click.self="cmdOpen = false"
      >
        <div
          class="dx-cmd-dialog"
          :data-dx-surface="surfaceAttr"
          :style="calibrationVars"
          role="dialog"
          aria-modal="true"
          aria-label="Search DXLAB UI documentation"
        >
          <div class="dx-cmd-input-row">
            <UiIcon name="search" :size="15" />
            <input
              ref="cmdInputEl"
              v-model="cmdQuery"
              type="text"
              :placeholder="`Search ${uiComponents.length} components, layouts, charts, or guides...`"
              class="dx-cmd-input"
              @keydown="onCmdInputKeydown"
            >
            <DxKbd keys="Esc" />
          </div>

          <ul class="dx-cmd-list" role="listbox">
            <li
              v-for="(item, idx) in commandItems.slice(0, 18)"
              :key="item.to + item.label"
              role="option"
              :aria-selected="idx === cmdIndex"
              :class="['dx-cmd-item', { 'is-active': idx === cmdIndex }]"
              @mouseenter="cmdIndex = idx"
              @click="runCommandSelection(item)"
            >
              <div class="dx-cmd-item-main">
                <DxIcon :name="item.icon" :size="15" class="dx-cmd-icon" />
                <div>
                  <strong>{{ item.label }}</strong>
                  <small>{{ item.hint }}</small>
                </div>
              </div>
              <code class="dx-cmd-tag">{{ item.tag }}</code>
            </li>
            <li v-if="!commandItems.length" class="dx-cmd-empty">
              No matching documentation for "{{ cmdQuery }}".
            </li>
          </ul>
        </div>
      </div>
    </Teleport>

    <!-- Floating preferences -->
    <div ref="prefsRoot" class="dx-prefs-float">
      <div
        v-if="prefsOpen"
        id="dx-prefs-panel"
        ref="prefsPanel"
        class="dx-prefs-panel"
        role="dialog"
        aria-label="Preferences"
        tabindex="-1"
      >
        <div class="dx-prefs-head">
          <span class="dx-rail-title">Preferences</span>
          <button type="button" class="dx-prefs-close" aria-label="Close preferences" @click="closePrefs()">
            <UiIcon name="close" :size="13" />
          </button>
        </div>

          <div class="dx-studio-control">
            <span class="dx-studio-label">Code target</span>
            <div class="dx-mini-pills" role="radiogroup" aria-label="Code framework">
              <button
                type="button"
                role="radio"
                :aria-checked="preferredFramework === 'react'"
                :class="[
                  'dx-mini-pill',
                  { 'is-active': preferredFramework === 'react' },
                ]"
                @click="preferredFramework = 'react'"
              >
                React
              </button>
              <button
                type="button"
                role="radio"
                :aria-checked="preferredFramework === 'vue'"
                :class="[
                  'dx-mini-pill',
                  { 'is-active': preferredFramework === 'vue' },
                ]"
                @click="preferredFramework = 'vue'"
              >
                Vue 3
              </button>
            </div>
          </div>

          <div class="dx-studio-control">
            <span class="dx-studio-label">Surface</span>
            <div class="dx-mini-pills" role="radiogroup" aria-label="Surface theme">
              <button
                v-for="m in (['light', 'warm', 'dark'] as const)"
                :key="m"
                type="button"
                role="radio"
                :aria-checked="theme === m"
                :class="['dx-mini-pill', { 'is-active': theme === m }]"
                @click="theme = m"
              >
                {{ m === "light" ? "Light" : m === "warm" ? "Warm" : "Dark" }}
              </button>
            </div>
          </div>

          <div class="dx-studio-control">
            <span class="dx-studio-label">Radius</span>
            <div class="dx-mini-pills" role="radiogroup" aria-label="Corner radius">
              <button
                v-for="rKey in radiusKeys"
                :key="rKey"
                type="button"
                role="radio"
                :aria-checked="radiusPreset === rKey"
                :class="[
                  'dx-mini-pill',
                  { 'is-active': radiusPreset === rKey },
                ]"
                @click="radiusPreset = rKey"
              >
                {{ UI_RADIUS_PRESETS[rKey].label }}
              </button>
            </div>
          </div>

          <div class="dx-studio-control">
            <span class="dx-studio-label">Accent</span>
            <div class="dx-accent-swatches" role="group" aria-label="Accent colour">
              <button
                v-for="aKey in ACCENT_PRESET_KEYS"
                :key="aKey"
                type="button"
                :aria-pressed="accentPreset === aKey"
                :aria-label="ACCENT_PRESETS[aKey].label"
                :title="ACCENT_PRESETS[aKey].label"
                :class="['dx-accent-swatch', { 'is-active': accentPreset === aKey }]"
                :style="{ '--swatch': ACCENT_PRESETS[aKey].theme.light['dx-accent'] }"
                @click="accentPreset = aKey"
              />
              <button
                type="button"
                :aria-pressed="accentPreset === 'custom'"
                :aria-label="`Custom (${customAccent})`"
                :title="`Custom (${customAccent})`"
                :class="['dx-accent-swatch is-custom', { 'is-active': accentPreset === 'custom' }]"
                :style="{ '--swatch': customAccent }"
                @click="accentPreset = 'custom'"
              />
            </div>
            <NuxtLink to="/tokens#theme-builder" class="dx-accent-customize" @click="prefsOpen = false">
              Customize theme
              <UiIcon name="arrow-right" :size="12" />
            </NuxtLink>
          </div>
      </div>
      <button
        ref="prefsTrigger"
        type="button"
        class="dx-prefs-trigger"
        :aria-expanded="prefsOpen"
        :aria-controls="prefsOpen ? 'dx-prefs-panel' : undefined"
        aria-label="Preferences"
        @click="prefsOpen = !prefsOpen"
      >
        <UiIcon name="sliders" :size="16" />
      </button>
    </div>

    <!-- Export Theme CSS Modal -->
    <DxModal
      v-model:open="cssModalOpen"
      title="Export theme CSS"
      description="Copy your calibrated DXLAB UI variables into your global stylesheet."
    >
      <DxCodeBlock
        language="css"
        filename="dxlab-tokens.css"
        :code="exportCalibratedCss()"
      />
      <template #footer="{ close }">
        <DxButton variant="secondary" size="sm" @click="close">Done</DxButton>
      </template>
    </DxModal>
  </DxAppShell>
</template>
