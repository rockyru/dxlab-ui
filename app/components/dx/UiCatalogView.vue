<script setup lang="ts">
import {
  buildShadcnCliCommand,
  uiComponents,
  uiPillars,
  type UiPillar,
} from "~/data/uiLibrary";

const route = useRoute();
const { registryOrigin, preferredFramework } = useUiHost();

const search = ref(typeof route.query.q === "string" ? route.query.q : "");
const copiedKey = ref("");

const activePillar = computed<"All" | UiPillar>(() => {
  const q = route.query.pillar as UiPillar;
  if (
    q === "Primitives" ||
    q === "Charts" ||
    q === "Blocks" ||
    q === "Templates"
  ) {
    return q;
  }
  return "All";
});

const heroCliCommand = computed(() =>
  buildShadcnCliCommand(
    "metric-card",
    preferredFramework.value,
    registryOrigin.value,
  ),
);

async function copyText(text: string, key: string) {
  try {
    await navigator.clipboard.writeText(text);
    copiedKey.value = key;
    setTimeout(() => {
      if (copiedKey.value === key) copiedKey.value = "";
    }, 1500);
  } catch {
    copiedKey.value = "";
  }
}

const sections = computed(() => {
  const q = search.value.trim().toLowerCase();
  const pillars =
    activePillar.value === "All"
      ? uiPillars
      : uiPillars.filter((p) => p.key === activePillar.value);

  return pillars
    .map((p) => {
      const items = uiComponents.filter((c) => {
        if (c.pillar !== p.key) return false;
        if (!q) return true;
        return [c.title, c.tag, c.slug, c.category, c.summary]
          .join(" ")
          .toLowerCase()
          .includes(q);
      });
      return {
        id: p.key.toLowerCase(),
        key: p.key,
        label: p.label,
        description: p.description,
        items,
      };
    })
    .filter((s) => s.items.length > 0);
});

const tocHeadings = computed(() => {
  const base =
    activePillar.value === "All" && !search.value
      ? [
          { id: "quick-start", text: "Quick start" },
          { id: "composed-preview", text: "Composed example" },
        ]
      : [{ id: "quick-start", text: "Quick start" }];
  return [
    ...base,
    ...sections.value.map((s) => ({
      id: s.id,
      text: `${s.label} (${s.items.length})`,
    })),
  ];
});

useUiToc(tocHeadings);
</script>

<template>
  <article class="dx-doc-article">
    <DxPageLayout width="wide">
      <template #header>
        <DxPageHeader
          :eyebrow="`DXLAB UI · ${uiComponents.length} registry items`"
          :title="
            activePillar === 'All'
              ? 'Agent and app UI for Vue and React.'
              : uiPillars.find((p) => p.key === activePillar)?.label || 'DXLAB UI'
          "
          :description="
            activePillar === 'All'
              ? 'Accessible components and agent-ops blocks (tool approval, run timelines, token and eval views) for Vue 3 on Reka UI and React on Radix, with the same props in both. Installed with the shadcn CLI, themed to your brand colour, and the copied source is yours.'
              : uiPillars.find((p) => p.key === activePillar)?.description
          "
        />
      </template>

      <!-- Quick Start Section -->
    <section class="dx-doc-section" aria-labelledby="quick-start">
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
        <h2 id="quick-start" style="margin: 0">Quick start</h2>
        <div style="display: flex; align-items: center; gap: 8px">
          <NuxtLink to="/cli" class="dx-docs-extlink">
            <span>Full CLI guide</span>
            <UiIcon name="arrow-right" :size="13" />
          </NuxtLink>
        </div>
      </div>
      <p>
        Each item is served as editable source from
        <code>ui.dxlab.cloud/r/[name].json</code>. The shadcn CLI copies it
        into your repo, and the source is generated from the real files.
      </p>
      <div class="dx-cmd-inline-box">
        <code>{{ heroCliCommand }}</code>
        <button
          type="button"
          class="dx-codeblock-copy"
          @click="copyText(heroCliCommand, 'hero-cli')"
        >
          <UiIcon
            :name="copiedKey === 'hero-cli' ? 'check' : 'copy'"
            :size="12"
          />
          <span>{{ copiedKey === "hero-cli" ? "Copied" : "Copy" }}</span>
        </button>
      </div>
    </section>

    <!-- Composed Example Section -->
    <section
      v-if="activePillar === 'All' && !search"
      class="dx-doc-section"
      aria-labelledby="composed-preview"
    >
      <h2 id="composed-preview">Composed example</h2>
      <p>
        Switch between an agentic coding workspace, an edge analytics view, and
        a quota security console — assembled entirely from DXLAB UI primitives.
      </p>
      <DxLiveProductHero />
    </section>

    <!-- Filter Bar -->
    <div style="margin-bottom: 40px">
      <div class="dx-input-shell">
        <span style="padding-left: 11px; color: var(--dx-muted); display: inline-flex">
          <UiIcon name="search" :size="15" />
        </span>
        <input
          v-model="search"
          type="text"
          placeholder="Filter components, charts, and agentic blocks..."
          aria-label="Filter components"
          class="dx-input-el"
        >
        <button
          v-if="search"
          type="button"
          class="dx-input-clear"
          aria-label="Clear filter"
          @click="search = ''"
        >
          <UiIcon name="close" :size="12" />
        </button>
      </div>
    </div>

    <!-- Categorized Component Documentation Sections -->
    <section
      v-for="sec in sections"
      :key="sec.id"
      class="dx-doc-section"
      :aria-labelledby="sec.id"
    >
      <h2 :id="sec.id">{{ sec.label }}</h2>
      <p>{{ sec.description }}</p>

      <div
        :class="[
          'dx-dir-grid',
          { 'is-single': sec.key === 'Templates' },
        ]"
      >
        <article
          v-for="comp in sec.items"
          :key="comp.slug"
          class="dx-dir-card"
        >
          <div class="dx-dir-stage">
            <DxShowcasePreview :slug="comp.slug" mode="card" />
          </div>

          <div class="dx-dir-body">
            <div class="dx-dir-head">
              <NuxtLink :to="`/${comp.slug}`" class="dx-dir-title">
                <DxIcon :name="comp.icon" :size="15" class="dx-dir-icon" />
                <span>{{ comp.title }}</span>
              </NuxtLink>
              <div style="display: flex; align-items: center; gap: 5px">
                <button
                  type="button"
                  class="dx-micro-act"
                  @click="
                    copyText(
                      preferredFramework === 'react'
                        ? comp.reactSource
                        : comp.vueSource,
                      `code-${comp.slug}`,
                    )
                  "
                >
                  {{
                    copiedKey === `code-${comp.slug}`
                      ? "Copied"
                      : preferredFramework === "react"
                        ? "Copy TSX"
                        : "Copy Vue"
                  }}
                </button>
                <NuxtLink :to="`/${comp.slug}`" class="dx-micro-act">
                  Docs →
                </NuxtLink>
              </div>
            </div>
            <p class="dx-dir-summary">{{ comp.summary }}</p>
          </div>
        </article>
      </div>
    </section>

    <div
      v-if="!sections.length"
      style="padding: 36px 0; text-align: center"
      role="status"
    >
      <p>No components match "{{ search }}".</p>
      <DxButton variant="secondary" size="sm" @click="search = ''">
        Clear filter
      </DxButton>
    </div>
    </DxPageLayout>
  </article>
</template>
