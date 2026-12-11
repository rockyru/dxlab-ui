<script setup lang="ts">
import type { DxIconName } from "~/data/ui/icons";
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

interface SampleApp {
  key: string;
  title: string;
  icon: DxIconName;
  summary: string;
  uses: string[];
}

const apps: SampleApp[] = [
  {
    key: "project-management",
    title: "Project management",
    icon: "multi-agent-panel",
    summary:
      "Boards, a task list and a task detail drawer, with assignees, due dates and status.",
    uses: ["app-shell", "data-table", "drawer", "avatar", "badge", "date-picker"],
  },
  {
    key: "inbox",
    title: "Inbox",
    icon: "notification-center",
    summary:
      "A three-pane mail client: folders, a message list and a reader with reply.",
    uses: ["sidebar", "resizable", "item", "textarea", "dropdown-menu", "toast"],
  },
  {
    key: "crm",
    title: "CRM",
    icon: "avatar",
    summary:
      "Contacts and deals, a pipeline funnel and an activity timeline per account.",
    uses: ["data-table", "funnel-chart", "card", "tabs", "combobox", "dialog"],
  },
  {
    key: "analytics",
    title: "Analytics",
    icon: "template-analytics",
    summary:
      "A product analytics dashboard with metrics, trends, ranked lists and filters.",
    uses: ["metric-card", "area-chart", "bar-list", "date-range-picker", "segmented"],
  },
];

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
          description="Whole apps built only from DXLAB UI components, so you can see the pieces working together. Each one will ship as source you can copy."
        />
      </template>

      <section class="dx-doc-section" aria-labelledby="apps">
        <h2 id="apps">Sample applications</h2>
        <div class="dx-dir-grid">
          <article v-for="app in apps" :key="app.key" class="dx-dir-card dx-app-card">
            <div class="dx-dir-body">
              <div class="dx-dir-head">
                <span class="dx-dir-title">
                  <DxIcon :name="app.icon" :size="15" class="dx-dir-icon" />
                  <span>{{ app.title }}</span>
                </span>
                <DxBadge tone="neutral">Coming soon</DxBadge>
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
