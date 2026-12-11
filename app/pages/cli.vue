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
  { id: "native-install", text: "React Native & Expo" },
  { id: "namespace", text: "Custom @dxlab namespace" },
  { id: "mcp", text: "MCP server" },
  { id: "ai-prompts", text: "AI prompts" },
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

const mcpInit = `npx shadcn@latest mcp init --client claude
# or: --client cursor | vscode | codex | opencode`;

const examplePrompts = `Show me the components in the @dxlab registry.
Add @dxlab/dialog and @dxlab/field, then build a "Rename project" dialog.
Build a settings page with @dxlab/tabs, @dxlab/switch and @dxlab/button.
Install @dxlab/dx-shadcn so my existing shadcn components use the DXLAB theme.`;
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

    <section class="dx-doc-section" aria-labelledby="native-install">
      <h2 id="native-install">React Native &amp; Expo</h2>
      <p>
        Phone components live in a separate registry under
        <code>/r/native/[name].json</code>, with the tokens as a TypeScript
        module. See <NuxtLink to="/native">React Native &amp; Expo</NuxtLink>
        for the Expo setup, the <code>@dxlab-native</code> namespace and
        the component list.
      </p>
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

    <section class="dx-doc-section" aria-labelledby="mcp">
      <h2 id="mcp">MCP server</h2>
      <p>
        The shadcn MCP server lets an AI coding agent search, read and install
        items from any registry in <code>components.json</code>. Add the
        <code>@dxlab</code> namespace above, then set it up for your agent:
      </p>
      <div class="dx-col-stack" style="gap: 12px">
        <DxCodeBlock language="bash" filename="Terminal" :code="mcpInit" />
        <p>
          Restart the agent and ask for DXLAB items by name. The server reads
          the same registry the CLI does, so it installs the same files.
        </p>
      </div>
    </section>

    <section class="dx-doc-section" aria-labelledby="ai-prompts">
      <h2 id="ai-prompts">AI prompts</h2>
      <p>
        Every component page has <strong>Copy AI prompt</strong> in the right
        rail. It gives an agent the install command, the accessibility notes,
        the contrast rules and the full source for your code target. With the
        MCP server set up, plain requests work too:
      </p>
      <div class="dx-col-stack" style="gap: 12px">
        <DxCodeBlock language="text" filename="Prompts" :code="examplePrompts" />
        <DxCallout
          tone="tip"
          title="Machine-readable feeds"
          :description="`Registry index: ${registryOrigin}/r/registry.json · LLM index: ${registryOrigin}/llms.txt · Full corpus: ${registryOrigin}/llms-full.txt`"
        />
      </div>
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
