<script setup lang="ts">
import { uiComponents } from "~/data/uiLibrary";
import { buildBreadcrumbSchema, buildItemListSchema } from "~/utils/seoSchema";

usePageMeta(
  "DXLAB UI — Themed shadcn Registry for Vue & React",
  "A themed shadcn registry: Vue 3 (Reka UI) and React (Radix) components, agentic blocks, and one signal-orange token theme, installed via CLI.",
  {
    image: "tools/workbench",
    imageAlt: "DXLAB UI — Themed shadcn Registry for Vue 3 & React",
    schemaNodes: [
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "DXLAB UI", path: "/" },
      ]),
      buildItemListSchema({
        name: "DXLAB UI Component & Block Registry",
        description: `${uiComponents.length} components: primitives, SVG charts, agentic blocks, app shells, and page templates as Vue 3 and React source, installable with the shadcn CLI.`,
        url: "/",
        items: uiComponents.map((c) => ({
          name: `${c.title} (<${c.tag}>)`,
          url: `/${c.slug}`,
          description: c.description,
        })),
      }),
    ],
  },
);
</script>

<template>
  <DxUiCatalogView />
</template>
