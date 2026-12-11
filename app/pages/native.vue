<script setup lang="ts">
import { NATIVE_NAMESPACE, nativeCatalog, NATIVE_TOKENS_ITEM } from "~/data/nativeRegistry";
import { uiComponents } from "~/data/uiLibrary";
import { buildBreadcrumbSchema } from "~/utils/seoSchema";

usePageMeta(
  "React Native & Expo — DXLAB UI",
  "Install DXLAB UI components for React Native and Expo with the shadcn CLI: dx-tokens for light and dark, buttons, sheets, toasts and agent blocks built for phones.",
  {
    image: "tools/workbench",
    imageAlt: "DXLAB UI — React Native registry",
    schemaNodes: [
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "DXLAB UI", path: "/" },
        { name: "React Native", path: "/native" },
      ]),
    ],
  },
);

const { registryOrigin } = useUiHost();

useUiToc([
  { id: "setup", text: "Set up an Expo app" },
  { id: "install", text: "Install components" },
  { id: "namespace", text: "@dxlab-native namespace" },
  { id: "tokens", text: "dx-tokens" },
  { id: "components", text: "Components" },
  { id: "usage", text: "Usage" },
  { id: "web-differences", text: "How it differs from web" },
]);

const webTitle = (slug: string) => uiComponents.find((c) => c.slug === slug)?.title ?? slug;

const nativeUrl = (name: string) => `${registryOrigin.value}/r/native/${name}.json`;

const createApp = `npx create-expo-app@latest my-app --template blank-typescript
cd my-app
npx expo install react-native-safe-area-context`;

const tsconfig = `{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "paths": { "@/*": ["./*"] }
  }
}`;

const componentsJson = `{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": false,
  "tsx": true,
  "tailwind": { "config": "", "css": "global.css", "baseColor": "neutral", "cssVariables": true },
  "aliases": {
    "components": "@/components",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "utils": "@/lib/utils",
    "hooks": "@/hooks"
  }
}`;

const installCmd = computed(
  () =>
    `npx shadcn@latest add ${nativeUrl("button")}\nnpx shadcn@latest add ${nativeUrl("agent-chat")}`,
);

const allCmd = computed(
  () => `npx shadcn@latest add \\\n${nativeCatalog.map((e) => `  ${nativeUrl(e.slug)}`).join(" \\\n")}`,
);

const namespaceConfig = computed(
  () => `"registries": {\n  "${NATIVE_NAMESPACE}": "${registryOrigin.value}/r/native/{name}.json"\n}`,
);

const namespaceUsage = `npx shadcn@latest add ${NATIVE_NAMESPACE}/button ${NATIVE_NAMESPACE}/agent-chat
npx shadcn@latest search ${NATIVE_NAMESPACE}`;

const tokensCmd = computed(() => `npx shadcn@latest add ${nativeUrl(NATIVE_TOKENS_ITEM)}`);

const tokensUsage = `import { StyleSheet, Text, View } from "react-native";
import { radius, useDxColors } from "@/lib/dx-tokens";

export function Stat({ label, value }: { label: string; value: string }) {
  const c = useDxColors(); // follows the device's light or dark setting
  return (
    <View style={[styles.box, { backgroundColor: c.paper, borderColor: c.line }]}>
      <Text style={{ color: c.muted }}>{label}</Text>
      <Text style={{ color: c.ink, fontSize: 24, fontWeight: "600" }}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { padding: 16, borderWidth: 1, borderRadius: radius.md },
});`;

const usageExample = `import * as React from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useDxColors } from "@/lib/dx-tokens";
import { DxAgentChat, type DxChatMessage } from "@/components/ui/agent-chat";

function ChatScreen() {
  const c = useDxColors();
  const [messages] = React.useState<DxChatMessage[]>([]);
  const [draft, setDraft] = React.useState("");

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.paper }} edges={["top"]}>
      <DxAgentChat
        messages={messages}
        value={draft}
        onValueChange={setDraft}
        status="ready"
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ChatScreen />
    </SafeAreaProvider>
  );
}`;
</script>

<template>
  <article class="dx-doc-article">
    <DxPageLayout width="wide">
      <template #header>
        <DxPageHeader
          title="React Native & Expo"
          :crumbs="[
            { label: 'Docs', to: '/' },
            { label: 'React Native' },
          ]"
        >
          DXLAB UI has a separate registry for React Native at
          <code>/r/native/[name].json</code>. Its {{ nativeCatalog.length }}
          items are built for phones: 44pt touch targets, safe areas,
          gestures, Reduce Motion and screen readers. They use plain
          <code>StyleSheet</code> and the same design tokens as the web, and
          the shadcn CLI copies them into your app, so you own the files.
        </DxPageHeader>
      </template>

      <section class="dx-doc-section" aria-labelledby="setup">
        <h2 id="setup">Set up an Expo app</h2>
        <p>
          The components need React Native, TypeScript and
          <code>react-native-safe-area-context</code>. Start from a new Expo
          app, or skip this step in one you already have.
        </p>
        <div class="dx-col-stack" style="gap: 12px">
          <DxCodeBlock language="bash" filename="Terminal" :code="createApp" />
          <p>
            The files import from <code>@/lib</code> and
            <code>@/components</code>, so map <code>@/*</code> to the project
            root:
          </p>
          <DxCodeBlock language="json" filename="tsconfig.json" :code="tsconfig" />
          <p>
            The shadcn CLI reads its aliases from <code>components.json</code>.
            Expo has no Tailwind, so <code>shadcn init</code> will not finish;
            add this file by hand, with an empty <code>global.css</code> next to
            it:
          </p>
          <DxCodeBlock language="json" filename="components.json" :code="componentsJson" />
        </div>
      </section>

      <section class="dx-doc-section" aria-labelledby="install">
        <h2 id="install">Install components</h2>
        <p>
          Run <code>npx shadcn@latest add</code> with an item’s native URL. It
          writes the component to <code>components/ui/</code> and pulls in
          <code>dx-tokens</code> and any sibling it imports: agent chat brings
          tool approval, and tool approval brings button.
        </p>
        <div class="dx-col-stack" style="gap: 12px">
          <DxCodeBlock language="bash" filename="Terminal" :code="installCmd" />
          <p>To add all {{ nativeCatalog.length }} at once:</p>
          <DxCodeBlock language="bash" filename="Terminal" :code="allCmd" />
        </div>
      </section>

      <section class="dx-doc-section" aria-labelledby="namespace">
        <h2 id="namespace">@dxlab-native namespace</h2>
        <p>
          Add the native registry to <code>components.json</code> to install by
          short name. It has its own namespace because <code>@dxlab</code>
          resolves to the web registry, where <code>button</code> is the React
          DOM version.
        </p>
        <div class="dx-col-stack" style="gap: 12px">
          <DxCodeBlock language="json" filename="components.json" :code="namespaceConfig" />
          <DxCodeBlock language="bash" filename="Terminal" :code="namespaceUsage" />
          <p>
            The <NuxtLink to="/cli#mcp">shadcn MCP server</NuxtLink> reads the
            same namespace, so an agent in your Expo project can list and
            install native items. The index is at
            <a :href="nativeUrl('registry')" target="_blank">/r/native/registry.json</a>.
          </p>
        </div>
      </section>

      <section class="dx-doc-section" aria-labelledby="tokens">
        <h2 id="tokens">dx-tokens</h2>
        <p>
          React Native has no CSS variables, so the
          <NuxtLink to="/tokens">--dx-* tokens</NuxtLink> ship as
          <code>lib/dx-tokens.ts</code>. Every component installs it, or you
          can add it alone to style your own screens:
        </p>
        <div class="dx-col-stack" style="gap: 12px">
          <DxCodeBlock language="bash" filename="Terminal" :code="tokensCmd" />
          <ul class="dx-native-list">
            <li><code>colors.light</code> and <code>colors.dark</code>: every colour token in camelCase, so <code>--dx-accent-hover</code> is <code>accentHover</code>. Dark is a full set, not overrides.</li>
            <li><code>useDxColors()</code>: the set for the device’s light or dark setting.</li>
            <li><code>radius</code>: the radius tokens as numbers.</li>
            <li><code>fonts.mono</code>: Menlo on iOS, the system monospace on Android.</li>
            <li><code>ease</code>: the DXLAB curve as bezier points, for <code>Easing.bezier(...ease)</code>.</li>
          </ul>
          <DxCodeBlock language="tsx" filename="components/stat.tsx" :code="tokensUsage" />
        </div>
      </section>

      <section class="dx-doc-section" aria-labelledby="components">
        <h2 id="components">Components</h2>
        <ul class="dx-native-catalog">
          <li v-for="entry in nativeCatalog" :key="entry.slug">
            <span class="dx-native-kind">{{ entry.kind === "block" ? "Block" : "UI" }}</span>
            <div class="dx-native-catalog-head">
              <strong>{{ entry.title }}</strong>
              <code>{{ entry.slug }}</code>
            </div>
            <p>{{ entry.description }}</p>
            <p v-if="entry.webTwin" class="dx-native-twin">
              Web version: <NuxtLink :to="`/${entry.webTwin}`">{{ webTitle(entry.webTwin) }}</NuxtLink>
            </p>
          </li>
        </ul>
      </section>

      <section class="dx-doc-section" aria-labelledby="usage">
        <h2 id="usage">Usage</h2>
        <p>
          Wrap the app in <code>SafeAreaProvider</code> once; the sheet, toast
          and chat read its insets. Components are named exports with the
          <code>Dx</code> prefix, as on the web.
        </p>
        <DxCodeBlock language="tsx" filename="App.tsx" :code="usageExample" />
      </section>

      <section class="dx-doc-section" aria-labelledby="web-differences">
        <h2 id="web-differences">How it differs from web</h2>
        <ul class="dx-native-list">
          <li>
            <strong>Built for phones, not ported.</strong> There is no
            one-for-one copy of the web catalog. Bottom sheet has no web twin,
            and the web’s denser items will only come over where they suit a
            small screen.
          </li>
          <li>
            <strong>Same data, different props.</strong> Tool approval, run
            timeline and agent chat take the same shapes as the web blocks:
            <code>DxToolCall</code>, <code>DxRunStep</code> and AI SDK
            <code>UIMessage</code> parts. Handlers follow React Native, such as
            <code>onPress</code> and <code>onValueChange</code>.
          </li>
          <li>
            <strong>Colours only from tokens.</strong> No component hard-codes
            a colour, so a change to the tokens reaches the phone too.
          </li>
          <li>
            <strong>A separate registry.</strong> Native items are listed in
            <code>/r/native/registry.json</code>, not the web index, and use
            the <code>@dxlab-native</code> namespace instead of
            <code>@dxlab</code>.
          </li>
        </ul>
      </section>

      <template #footer>
        <nav class="dx-doc-pager" aria-label="Documentation pagination">
          <NuxtLink to="/tokens" class="dx-doc-pager-card">
            <small>
              <UiIcon name="arrow-left" :size="13" />
              <span>Previous</span>
            </small>
            <strong>Design tokens</strong>
          </NuxtLink>

          <NuxtLink to="/applications" class="dx-doc-pager-card is-next">
            <small>
              <span>Next</span>
              <UiIcon name="arrow-right" :size="13" />
            </small>
            <strong>Applications</strong>
          </NuxtLink>
        </nav>
      </template>
    </DxPageLayout>
  </article>
</template>

<style scoped>
.dx-native-list {
  margin: 0;
  padding-left: 20px;
  display: grid;
  gap: 8px;
}

.dx-native-catalog {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 12px;
}

.dx-native-catalog li {
  border: 1px solid var(--dx-line);
  border-radius: var(--dx-radius-md);
  background: var(--dx-paper);
  padding: 14px 16px;
  display: grid;
  gap: 6px;
  align-content: start;
}

.dx-native-catalog p {
  margin: 0;
  color: var(--dx-muted);
  font-size: 14px;
}

.dx-native-catalog-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
}

.dx-native-kind {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--dx-muted);
}

.dx-native-twin {
  font-size: 13px;
}

.dx-native-twin a {
  color: var(--dx-accent-ink);
  text-decoration: underline;
  text-underline-offset: 2px;
}
</style>
