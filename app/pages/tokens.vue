<script setup lang="ts">
import { dxDesignTokens } from "~/data/uiLibrary";
import { buildBreadcrumbSchema } from "~/utils/seoSchema";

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

const { exportCalibratedCss } = useUiHost();
const copiedToken = ref("");

useUiToc([
  { id: "palette", text: "Color & surface tokens" },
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

const tailwindV4Export = `@import "tailwindcss";

@theme {
  --color-dx-ink: #211C19;
  --color-dx-accent: #FF5722;
  --color-dx-accent-hover: #E64A19;
  --color-dx-accent-ink: #BD380F;
  --color-dx-accent-soft: #FFE2D2;
  --color-dx-wash: #FFF9F5;
  --color-dx-paper: #FFFFFF;
  --color-dx-line: #EDE4DD;
  --color-dx-muted: #665B54;
  --font-sans: "Plus Jakarta Sans Variable", -apple-system, sans-serif;
}`;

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

    <section class="dx-doc-section" aria-labelledby="css-variables">
      <h2 id="css-variables">CSS variables</h2>
      <p>
        Reflects any live Surface, Radius, or Accent adjustments you choose in
        the right-hand preferences rail.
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

          <NuxtLink to="/button" class="dx-doc-pager-card is-next">
            <small>
              <span>Next</span>
              <UiIcon name="arrow-right" :size="13" />
            </small>
            <strong>Button</strong>
          </NuxtLink>
        </nav>
      </template>
    </DxPageLayout>
  </article>
</template>
