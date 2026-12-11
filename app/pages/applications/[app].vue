<script setup lang="ts">
import { findSampleApp, sampleAppSourceUrl } from "~/data/applications";
import { registryItemUrl, uiComponents } from "~/data/uiLibrary";
import { buildBreadcrumbSchema } from "~/utils/seoSchema";

// Apps need the room: no right rail, and the center column spans the stage.
definePageMeta({ wide: true });

const route = useRoute();
const app = computed(() => findSampleApp(String(route.params.app)));

if (!app.value) {
  throw createError({ statusCode: 404, statusMessage: "Application not found", fatal: true });
}

usePageMeta(
  `${app.value.title} sample app — DXLAB UI`,
  `${app.value.summary} Built only from DXLAB UI components.`,
  {
    image: "tools/workbench",
    imageAlt: `DXLAB UI — ${app.value.title} sample application`,
    schemaNodes: [
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Applications", path: "/applications" },
        { name: app.value.title, path: `/applications/${app.value.slug}` },
      ]),
    ],
  },
);

const { registryOrigin, preferredFramework } = useUiHost();

const installCmd = computed(() => {
  const vue = preferredFramework.value !== "react";
  const urls = app.value!.uses
    .map((s) => registryItemUrl(s, vue ? "vue" : "react", registryOrigin.value))
    .join(" ");
  return `${vue ? "npx shadcn-vue@latest" : "npx shadcn@latest"} add ${urls}`;
});

const titleFor = (slug: string) =>
  uiComponents.find((c) => c.slug === slug)?.title ?? slug;
</script>

<template>
  <article v-if="app" class="dx-doc-article">
    <DxPageLayout width="wide">
      <template #header>
        <DxPageHeader
          eyebrow="DXLAB UI · Applications"
          :title="app.title"
          :description="app.summary"
          :crumbs="[
            { label: 'Applications', to: '/applications' },
            { label: app.title },
          ]"
        />
      </template>

      <section class="dx-doc-section" aria-labelledby="app-demo">
        <div class="dx-app-demo-head">
          <h2 id="app-demo">Live app</h2>
          <a
            :href="sampleAppSourceUrl(app)"
            class="dx-docs-extlink"
            target="_blank"
            rel="noopener"
          >
            <span>View source on GitHub</span>
            <UiIcon name="arrow-up-right" :size="13" />
          </a>
        </div>
        <p>Everything below works: click around. The data is sample data kept in the page.</p>
        <div class="dx-app-frame">
          <DxSampleApp :slug="app.slug" />
        </div>
      </section>

      <section class="dx-doc-section" aria-labelledby="app-install">
        <h2 id="app-install">Install the parts</h2>
        <p>The app is composed from these registry items. Add them all with one command:</p>
        <DxCodeBlock language="bash" filename="terminal" :code="installCmd" />
        <p style="margin-top: 14px">
          If you copy the app's source into your project, its imports point at
          this repo's <code>~~/registry/vue/</code> folder. Change them to
          wherever the CLI put the components, usually
          <code>@/components/ui/</code>.
        </p>
        <ul class="dx-app-uses" aria-label="Built with" style="margin-top: 14px">
          <li v-for="slug in app.uses" :key="slug">
            <NuxtLink :to="`/${slug}`">{{ titleFor(slug) }}</NuxtLink>
          </li>
        </ul>
      </section>
    </DxPageLayout>
  </article>
</template>
