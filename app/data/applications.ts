import type { DxIconName } from "~/data/ui/icons";

export interface SampleApp {
  slug: string;
  title: string;
  icon: DxIconName;
  summary: string;
  /** Registry items the app is built from, in install order. */
  uses: string[];
  /** The app's single-file source, under app/components/apps/. */
  file: string;
}

export const GITHUB_REPO = "https://github.com/rockyru/dxlab-ui";

export function sampleAppSourceUrl(app: SampleApp): string {
  return `${GITHUB_REPO}/blob/main/app/components/apps/${app.file}`;
}

export const sampleApps: SampleApp[] = [
  {
    slug: "project-management",
    file: "ProjectManagementApp.vue",
    title: "Project management",
    icon: "multi-agent-panel",
    summary:
      "A board and a list view of tasks, with a detail drawer for assignees, due dates and status.",
    uses: ["sidebar", "segmented", "badge", "avatar", "drawer", "date-picker", "select", "button", "input"],
  },
  {
    slug: "inbox",
    file: "InboxApp.vue",
    title: "Inbox",
    icon: "notification-center",
    summary:
      "A three-pane mail client: folders, a searchable message list and a reader with reply.",
    uses: ["input", "item", "badge", "avatar", "textarea", "dropdown-menu", "modal", "button", "toast"],
  },
  {
    slug: "crm",
    file: "CrmApp.vue",
    title: "CRM",
    icon: "avatar",
    summary:
      "Contacts and deals in a table, a pipeline funnel, and an account view with an activity timeline.",
    uses: ["table", "funnel-chart", "metric-card", "tabs", "card", "avatar", "badge", "dialog", "button", "input"],
  },
  {
    slug: "analytics",
    file: "AnalyticsApp.vue",
    title: "Analytics",
    icon: "template-analytics",
    summary:
      "A product analytics dashboard with KPIs, a traffic trend, ranked pages and a date range filter.",
    uses: ["metric-card", "area-chart", "bar-list", "heatmap-chart", "date-range-picker", "segmented", "card"],
  },
];

export function findSampleApp(slug: string): SampleApp | undefined {
  return sampleApps.find((a) => a.slug === slug);
}
