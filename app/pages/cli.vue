<script setup lang="ts">
import { uiComponents } from "~/data/uiLibrary";
import { buildBreadcrumbSchema } from "~/utils/seoSchema";

usePageMeta(
  "Install with the shadcn CLI — DXLAB UI",
  "Add DXLAB UI to React, Next.js, Vue 3, or Nuxt 4 with shadcn and shadcn-vue, install the shared dx-tokens theme, and use the @dxlab namespace.",
  {
    image: "tools/workbench",
    imageAlt: "DXLAB UI — Installation & Shadcn CLI",
    schemaNodes: [
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "DXLAB UI", path: "/" },
        { name: "CLI & Registry", path: "/cli" },
      ]),
    ],
  },
);

const { registryOrigin } = useUiHost();

useUiToc([
  { id: "react-install", text: "React & Next.js" },
  { id: "vue-install", text: "Vue 3 & Nuxt 4" },
  { id: "namespace", text: "Custom @dxlab namespace" },
  { id: "ai-agents", text: "AI coding agents" },
]);

const reactInstallCmd = computed(
  () =>
    `npx shadcn@latest add ${registryOrigin.value}/r/button.json\nnpx shadcn@latest add ${registryOrigin.value}/r/metric-card.json\nnpx shadcn@latest add ${registryOrigin.value}/r/agent-composer.json`,
);

const vueInstallCmd = computed(
  () =>
    `npx shadcn-vue@latest add ${registryOrigin.value}/r/vue/button.json\nnpx shadcn-vue@latest add ${registryOrigin.value}/r/vue/metric-card.json`,
);

const namespaceConfig = computed(
  () =>
    `{\n  "$schema": "https://ui.shadcn.com/schema.json",\n  "style": "new-york",\n  "rsc": true,\n  "tsx": true,\n  "registries": {\n    "@dxlab": "${registryOrigin.value}/r/{name}.json"\n  }\n}`,
);

const namespaceUsage = `npx shadcn@latest add @dxlab/button @dxlab/area-chart @dxlab/agent-trace`;
</script>

<template>
  <article class="dx-doc-article">
    <DxPageLayout width="wide">
      <template #header>
        <DxPageHeader
          title="Installation & Shadcn CLI"
          :crumbs="[
            { label: 'Docs', to: '/' },
            { label: 'Installation & CLI' },
          ]"
        >
          DXLAB UI is a themed registry for the <code>shadcn</code> and
          <code>shadcn-vue</code> CLIs. It serves {{ uiComponents.length }}
          items as Vue (Reka UI) and React (Radix) source, plus a shared
          <code>dx-tokens</code> theme with light and dark CSS variables. The
          files are copied into your repository, so you own them, as with
          shadcn.
        </DxPageHeader>
      </template>

      <section class="dx-doc-section" aria-labelledby="react-install">
      <h2 id="react-install">React &amp; Next.js</h2>
      <p>
        Run <code>npx shadcn@latest add</code> with any component’s registry URL
        to pull the typed TSX file and DXLAB CSS tokens into
        <code>components/ui/</code>.
      </p>
      <DxCodeBlock
        language="bash"
        filename="Terminal"
        :code="reactInstallCmd"
      />
    </section>

    <section class="dx-doc-section" aria-labelledby="vue-install">
      <h2 id="vue-install">Vue 3 &amp; Nuxt 4</h2>
      <p>
        Every component also ships a native Vue 3
        <code>&lt;script setup lang="ts"&gt;</code> SFC endpoint under
        <code>/r/vue/[name].json</code>.
      </p>
      <DxCodeBlock
        language="bash"
        filename="Terminal"
        :code="vueInstallCmd"
      />
    </section>

    <section class="dx-doc-section" aria-labelledby="namespace">
      <h2 id="namespace">Custom @dxlab namespace</h2>
      <p>
        Register <code>@dxlab</code> once in your project’s
        <code>components.json</code> to install components by short name.
      </p>
      <div class="dx-col-stack" style="gap: 12px">
        <DxCodeBlock
          language="json"
          filename="components.json"
          :code="namespaceConfig"
        />
        <DxCodeBlock
          language="bash"
          filename="Terminal"
          :code="namespaceUsage"
        />
      </div>
    </section>

    <section class="dx-doc-section" aria-labelledby="ai-agents">
      <h2 id="ai-agents">AI coding agents</h2>
      <p>
        Point Claude Code, Cursor, Windsurf, or Antigravity at our
        machine-readable registry index, or use <strong>Copy AI prompt</strong>
        in the right-hand rail on any component page.
      </p>
      <DxCallout
        tone="tip"
        title="Machine-readable feeds"
        :description="`Registry JSON: ${registryOrigin}/r/registry.json · LLM index: https://dxlab.cloud/llms.txt`"
      />
    </section>

      <template #footer>
        <nav class="dx-doc-pager" aria-label="Documentation pagination">
          <NuxtLink :to="'/'" class="dx-doc-pager-card">
            <small>
              <UiIcon name="arrow-left" :size="13" />
              <span>Previous</span>
            </small>
            <strong>Introduction &amp; Overview</strong>
          </NuxtLink>

          <NuxtLink to="/tokens" class="dx-doc-pager-card is-next">
            <small>
              <span>Next</span>
              <UiIcon name="arrow-right" :size="13" />
            </small>
            <strong>Design tokens</strong>
          </NuxtLink>
        </nav>
      </template>
    </DxPageLayout>
  </article>
</template>
