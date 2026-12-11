<script setup lang="ts">
import { sampleAppSourceUrl, sampleApps } from "~/data/applications";
import { uiComponents } from "~/data/uiLibrary";
import { buildBreadcrumbSchema } from "~/utils/seoSchema";

usePageMeta(
  "Applications — DXLAB UI",
  "Sample applications built from DXLAB UI components: project management, inbox, CRM and analytics, as working source you can copy.",
  {
    image: "tools/workbench",
    imageAlt: "DXLAB UI — Sample applications",
    schemaNodes: [
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "DXLAB UI", path: "/" },
        { name: "Applications", path: "/applications" },
      ]),
    ],
  },
);

useUiToc([{ id: "apps", text: "Sample applications" }]);

const titleFor = (slug: string) =>
  uiComponents.find((c) => c.slug === slug)?.title ?? slug;
</script>

<template>
  <article class="dx-doc-article">
    <DxPageLayout width="wide">
      <template #header>
        <DxPageHeader
          eyebrow="DXLAB UI · Applications"
          title="Sample applications"
          description="Whole apps built only from DXLAB UI components, so you can see the pieces working together. Open one to use it, then copy its source."
        />
      </template>

      <section class="dx-doc-section" aria-labelledby="apps">
        <h2 id="apps">Sample applications</h2>
        <div class="dx-dir-grid">
          <article v-for="app in sampleApps" :key="app.slug" class="dx-dir-card">
            <NuxtLink
              :to="`/applications/${app.slug}`"
              class="dx-dir-stage dx-app-thumb"
              :aria-label="`Open ${app.title}`"
              tabindex="-1"
            >
              <div class="dx-app-thumb-inner" inert>
                <DxSampleApp :slug="app.slug" />
              </div>
            </NuxtLink>
            <div class="dx-dir-body">
              <div class="dx-dir-head">
                <NuxtLink :to="`/applications/${app.slug}`" class="dx-dir-title">
                  <DxIcon :name="app.icon" :size="15" class="dx-dir-icon" />
                  <span>{{ app.title }}</span>
                </NuxtLink>
                <div style="display: flex; align-items: center; gap: 5px">
                  <a
                    :href="sampleAppSourceUrl(app)"
                    class="dx-micro-act"
                    target="_blank"
                    rel="noopener"
                    :aria-label="`${app.title} source on GitHub`"
                  >
                    GitHub ↗
                  </a>
                  <NuxtLink :to="`/applications/${app.slug}`" class="dx-micro-act">
                    Open →
                  </NuxtLink>
                </div>
              </div>
              <p class="dx-dir-summary">{{ app.summary }}</p>
              <ul class="dx-app-uses" aria-label="Built with">
                <li v-for="slug in app.uses" :key="slug">
                  <NuxtLink :to="`/${slug}`">{{ titleFor(slug) }}</NuxtLink>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>
    </DxPageLayout>
  </article>
</template>
