<script setup lang="ts">
import type { DxIconName } from "~/data/ui/icons";
import DxRadioCards from "~~/registry/vue/radio-card.vue";
import DxSwitchReka from "~~/registry/vue/switch.vue";
import DxCheckboxCard from "~~/registry/vue/checkbox.vue";
import DxSegmentedReka from "~~/registry/vue/segmented.vue";
import DxTabsReka from "~~/registry/vue/tabs.vue";
import DxAccordionReka from "~~/registry/vue/accordion.vue";
import DxSliderReka from "~~/registry/vue/slider.vue";
import DxSelectReka from "~~/registry/vue/select.vue";
import DxInputOtpReka from "~~/registry/vue/input-otp.vue";
import DxTooltipReka from "~~/registry/vue/tooltip.vue";
import DxDropdownMenuReka from "~~/registry/vue/dropdown-menu.vue";
import DxThemeToggleReka from "~~/registry/vue/theme-toggle.vue";
import DxModalReka from "~~/registry/vue/modal.vue";
import DxDialogReka, {
  DxDialogBody,
  DxDialogClose,
  DxDialogContent,
  DxDialogDescription,
  DxDialogFooter,
  DxDialogHeader,
  DxDialogTitle,
  DxDialogTrigger,
} from "~~/registry/vue/dialog.vue";
import DxDrawerReka from "~~/registry/vue/drawer.vue";
import DxPopoverReka from "~~/registry/vue/popover.vue";
import DxAlertDialogReka from "~~/registry/vue/alert-dialog.vue";
import DxHoverCardReka from "~~/registry/vue/hover-card.vue";
import DxContextMenuReka from "~~/registry/vue/context-menu.vue";
import DxCommandReka from "~~/registry/vue/command.vue";
import DxNavigationMenuReka, { type DxNavigationMenuItem } from "~~/registry/vue/navigation-menu.vue";
import DxMenubarReka from "~~/registry/vue/menubar.vue";
import DxCollapsibleReka from "~~/registry/vue/collapsible.vue";
import DxToastReka from "~~/registry/vue/toast.vue";
import DxDatePickerReka from "~~/registry/vue/date-picker.vue";
import DxDateRangePickerReka, { type DxDateRange } from "~~/registry/vue/date-range-picker.vue";
import DxInputReka from "~~/registry/vue/input.vue";
import DxTextareaReka from "~~/registry/vue/textarea.vue";
import DxTokenInputReka from "~~/registry/vue/token-input.vue";
import DxFileUploadReka from "~~/registry/vue/file-upload.vue";
import DxLabelReka from "~~/registry/vue/label.vue";
import DxFieldReka from "~~/registry/vue/field.vue";
import DxRadioGroupReka from "~~/registry/vue/radio-group.vue";
import DxInputGroupReka from "~~/registry/vue/input-group.vue";
import DxComboboxReka from "~~/registry/vue/combobox.vue";
import DxIconButtonReka from "~~/registry/vue/icon-button.vue";
import DxButtonGroupReka from "~~/registry/vue/button-group.vue";
import DxBreadcrumbReka from "~~/registry/vue/breadcrumb.vue";
import DxPaginationReka from "~~/registry/vue/pagination.vue";
import DxTreeViewReka from "~~/registry/vue/tree-view.vue";
import DxBadgeReka from "~~/registry/vue/badge.vue";
import DxAvatarReka from "~~/registry/vue/avatar.vue";
import DxCardReka from "~~/registry/vue/card.vue";
import DxCalloutReka from "~~/registry/vue/callout.vue";
import DxKbdReka from "~~/registry/vue/kbd.vue";
import DxTypographyReka from "~~/registry/vue/typography.vue";
import DxProgressReka from "~~/registry/vue/progress.vue";
import DxSkeletonReka from "~~/registry/vue/skeleton.vue";
import DxTableReka, { type DxTableColumn, type DxTableSort } from "~~/registry/vue/table.vue";
import DxScrollAreaReka from "~~/registry/vue/scroll-area.vue";
import DxToolApprovalReka, { type DxToolCall } from "~~/registry/vue/tool-approval.vue";
import DxRunTimelineReka from "~~/registry/vue/run-timeline.vue";
import DxTokenMeterReka from "~~/registry/vue/token-meter.vue";
import DxEvalTableReka from "~~/registry/vue/eval-table.vue";
import DxAgentFleetReka from "~~/registry/vue/agent-fleet.vue";
import DxRunFailureReka from "~~/registry/vue/run-failure.vue";
import DxContextWindowReka from "~~/registry/vue/context-window.vue";
import DxLogStreamReka, { type DxLogLine } from "~~/registry/vue/log-stream.vue";
import DxDiffViewReka from "~~/registry/vue/diff-view.vue";
import DxSeparatorReka from "~~/registry/vue/separator.vue";
import DxResizableReka from "~~/registry/vue/resizable.vue";
import DxAspectRatioReka from "~~/registry/vue/aspect-ratio.vue";
import DxToggleReka from "~~/registry/vue/toggle.vue";
import DxToggleGroupReka from "~~/registry/vue/toggle-group.vue";
import DxSpinnerReka from "~~/registry/vue/spinner.vue";
import DxEmptyReka from "~~/registry/vue/empty.vue";
import DxItemReka from "~~/registry/vue/item.vue";
import DxCalendarReka from "~~/registry/vue/calendar.vue";
import DxNativeSelectReka from "~~/registry/vue/native-select.vue";
import DxCarouselReka from "~~/registry/vue/carousel.vue";

withDefaults(
  defineProps<{
    slug: string;
    mode?: "card" | "stage";
  }>(),
  {
    mode: "card",
  },
);

const { theme, cmdOpen } = useUiHost();

// Interactive local demo states across all 66 items
const btnGroupVal = ref("preview");
// Rendered as divs so the specimen does not add headings to the docs outline.
const typeScale = [
  { variant: "display", spec: "56 / 720", text: "Ship agents with confidence" },
  { variant: "h1", spec: "38 / 690", text: "Run history" },
  { variant: "h2", spec: "28 / 670", text: "Tool approvals" },
  { variant: "h3", spec: "22 / 650", text: "Context window" },
  { variant: "h4", spec: "18 / 640", text: "Recent deploys" },
  { variant: "lead", spec: "19 / 430", text: "Every run traced, every tool call approved before it touches production." },
  { variant: "large", spec: "17 / 620", text: "3 agents need review" },
  { variant: "body", spec: "15 / 430", text: "The planner split the task into four steps and handed the migration to the coder agent." },
  { variant: "small", spec: "13 / 540", text: "Updated 2 minutes ago" },
  { variant: "muted", spec: "13.5 / 450", text: "Runs older than 30 days are archived." },
  { variant: "overline", spec: "11.5 / 650", text: "Agent workspace" },
] as const;
const demoIconPick = ref<DxIconName>("app-shell");
const shellNav = ref("overview");
const demoBold = ref(true);
const demoItalic = ref(false);
const demoAlign = ref("left");
const demoFormats = ref<string[]>(["bold"]);
const demoDate = ref<string | null>("2026-12-10");
const demoEdgeRegion = ref("");
const demoSlide = ref(0);
const shellTopTab = ref("docs");
const layoutWidth = ref<"narrow" | "default" | "wide">("default");
const layoutAside = ref(true);
const shellSurface = computed<"paper" | "wash" | "dark">(() =>
  theme.value === "dark" ? "dark" : theme.value === "warm" ? "wash" : "paper",
);
const shellSidebarGroups = computed(() => [
  {
    title: "Workspace",
    count: 3,
    items: [
      { key: "overview", label: "Overview", icon: "template-analytics" as DxIconName, active: shellNav.value === "overview" },
      { key: "deployments", label: "Deployments", icon: "app-shell" as DxIconName, active: shellNav.value === "deployments" },
      { key: "keys", label: "API Keys", icon: "auth-card" as DxIconName, active: shellNav.value === "keys" },
    ],
  },
  {
    title: "Settings",
    count: 2,
    items: [
      { key: "domains", label: "Custom domains", icon: "topbar" as DxIconName, active: shellNav.value === "domains" },
      { key: "billing", label: "Usage & quotas", icon: "template-billing" as DxIconName, active: shellNav.value === "billing" },
    ],
  },
]);
const demoInput = ref("api.dxlab.cloud/v1/hooks");
const demoNotes = ref("Always verify SQL migrations on an isolated branch before production.");
const demoRegion = ref("mnl");
const demoOtp = ref("482910");
const demoSlider = ref(72);
const demoTokens = ref(["dxlab.cloud", "ui.dxlab.cloud"]);
const demoIsoDay = (offset: number) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const demoRange = ref<DxDateRange | null>(null);
const demoDatePresets = [
  { label: "Today", value: demoIsoDay(0) },
  { label: "+7 days", value: demoIsoDay(7) },
  { label: "+30 days", value: demoIsoDay(30) },
];
// Set after mount so the server and client agree on "today" (avoids hydration mismatch).
const demoDueDate = ref<string | null>(null);
onMounted(() => {
  demoDueDate.value = demoDatePresets[1]!.value;
});
const demoFiles = ref<File[]>([]);
const demoFilterOn = ref(false);
const demoTreeOpen = ref(["app", "app/components"]);
const demoTreeNodes = [
  {
    id: "app",
    label: "app",
    children: [
      { id: "app/layouts/ui.vue", label: "layouts/ui.vue" },
      {
        id: "app/components",
        label: "components",
        children: [
          { id: "app/components/dx/", label: "dx/", badge: "36" },
          { id: "app/components/UiIcon.vue", label: "UiIcon.vue" },
        ],
      },
    ],
  },
  { id: "registry", label: "registry", children: [{ id: "registry/vue", label: "vue" }, { id: "registry/react", label: "react" }] },
  { id: "server/routes/r/", label: "server/routes/r/" },
];
const demoSwitch = ref(true);
const demoCheck1 = ref(true);
const demoCheck2 = ref(false);
const demoTier = ref("pro");
const demoSegment = ref("7d");
const demoTab = ref("preview");
const demoPage = ref(2);
const demoThemeChoice = ref<"light" | "dark" | "system">("system");
const demoAccordion = ref<string | undefined>("1");
const demoModal = ref(false);
const demoDialogName = ref("edge-gateway");
const demoDrawer = ref(false);
const demoCacheBypass = ref(false);
const demoCacheHtml = ref(true);
const demoDeleted = ref(false);
const demoShowHidden = ref(false);
const demoLastAction = ref("");
const demoCommandOpen = ref(false);
const demoCommandRan = ref("");
const demoCommandGroups = [
  {
    heading: "Workers",
    items: [
      { label: "Deploy edge-gateway", shortcut: "⌘D", keywords: ["ship", "release"] },
      { label: "Tail logs", hint: "edge-gateway", keywords: ["stream"] },
      { label: "Roll back", hint: "to v41", disabled: true },
    ],
  },
  {
    heading: "Go to",
    items: [
      { label: "Analytics", shortcut: "G A" },
      { label: "KV namespaces", shortcut: "G K", keywords: ["storage"] },
      { label: "Settings", shortcut: "G S" },
    ],
  },
];
const demoNavItems: DxNavigationMenuItem[] = [
  {
    label: "Platform",
    children: [
      { label: "Workers", href: "#workers", description: "Run code in 300 cities." },
      { label: "KV", href: "#kv", description: "Low-latency key-value reads." },
      { label: "D1", href: "#d1", description: "SQLite at the edge." },
      { label: "Queues", href: "#queues", description: "Batch work off the request path." },
    ],
  },
  {
    label: "Docs",
    children: [
      { label: "Get started", href: "#start", description: "Deploy a Worker in two minutes.", active: true },
      { label: "API reference", href: "#api", description: "Every binding and method." },
    ],
  },
  { label: "Pricing", href: "#pricing" },
  // No pages yet: skipped rather than rendered as a dead link.
  { label: "Changelog", children: [] },
];
const demoNavChose = ref("");
const demoShowLogs = ref(true);
const demoMenubarAction = ref("");
const demoAdvanced = ref(false);
const demoTableColumns: DxTableColumn[] = [
  { key: "name", label: "Worker", sortable: true },
  { key: "status", label: "Status" },
  { key: "requests", label: "Requests", numeric: true, sortable: true, format: (v) => Number(v).toLocaleString("en-US") },
  { key: "p99", label: "p99", numeric: true, sortable: true, format: (v) => `${v} ms` },
];
const demoTableRows = [
  { id: "w1", name: "api-gateway", status: "Healthy", requests: 184200, p99: 14 },
  { id: "w2", name: "image-resizer", status: "Degraded", requests: 52310, p99: 96 },
  { id: "w3", name: "auth-edge", status: "Healthy", requests: 98044, p99: 9 },
  { id: "w4", name: "cron-digest", status: "Paused", requests: 0, p99: "" },
];
const demoTableSort = ref<DxTableSort>({ key: "requests", direction: "desc" });
const demoReleaseNotes = Array.from({ length: 14 }, (_, i) => `v2.${14 - i}.0 · ${["Faster cold starts", "New KV bindings", "Smaller bundles", "Region pinning", "Log streaming", "Cron triggers", "Queue retries"][i % 7]}`);
const demoPaneSizes = ref<number[]>([32, 68]);
const demoRatio = ref<number>(16 / 9);
// Per-instance id: the preview can render more than once on a page.
const demoGradientId = `dx-ar-${useId()}`;
const demoProjectName = ref("edge-gateway");
const demoProjectError = computed(() =>
  /^[a-z0-9-]+$/.test(demoProjectName.value) ? "" : "Use lowercase letters, numbers and dashes.",
);
const demoRuntime = ref("workers");
const demoSearch = ref("");
const demoCombo = ref("sin");
const demoComboOptions = [
  { value: "mnl", label: "Manila", hint: "MNL" },
  { value: "sin", label: "Singapore", hint: "SIN" },
  { value: "nrt", label: "Tokyo", hint: "NRT" },
  { value: "syd", label: "Sydney", hint: "SYD" },
  { value: "fra", label: "Frankfurt", hint: "FRA" },
  { value: "iad", label: "Ashburn", hint: "IAD" },
  { value: "gru", label: "São Paulo", hint: "GRU" },
];
const toastVisible = ref(true);
const activeTreeFile = ref("app/components/dx/");
const demoPrompt = ref("Add /r/metric-card.json Shadcn endpoint and run tests");
const secretRevealed = ref(false);
const notifs = ref([
  { id: "1", title: "ui.dxlab.cloud deployed to Manila edge", time: "2m ago", unread: true },
  { id: "2", title: "66 registry JSON schemas validated", time: "14m ago", unread: true },
  { id: "3", title: "Zero security warnings on Worker bundle", time: "1h ago", unread: false },
]);
const authEmail = ref("builder@dxlab.cloud");



// SVG Chart Computations
const areaPts = [28, 36, 33, 49, 54, 66, 74, 92];
const areaLine = areaPts
  .map(
    (v, i) =>
      `${i === 0 ? "M" : "L"}${Math.round((i / (areaPts.length - 1)) * 260)},${Math.round(88 - (v / 96) * 72)}`,
  )
  .join(" ");
const areaFill = `${areaLine} L260,96 L0,96 Z`;

const linePrimary = [36, 48, 55, 68, 74, 86, 94];
const lineSecondary = [24, 22, 19, 18, 15, 14, 11];
function buildLine(arr: number[]) {
  return arr
    .map(
      (v, i) =>
        `${i === 0 ? "M" : "L"}${Math.round((i / (arr.length - 1)) * 260)},${Math.round(88 - (v / 100) * 72)}`,
    )
    .join(" ");
}

const heatCells = [
  0, 1, 2, 3, 4, 2, 1, 3, 4, 4, 2, 1,
  1, 2, 4, 3, 2, 0, 2, 3, 4, 3, 2, 4,
  0, 1, 1, 2, 4, 4, 3, 1, 2, 4, 4, 3,
];

const radarAxes = [
  { label: "Code", score: 95 },
  { label: "Speed", score: 89 },
  { label: "Cost", score: 84 },
  { label: "Context", score: 92 },
  { label: "Safety", score: 96 },
];
const radarPoints = radarAxes
  .map((a, i) => {
    const angle = (Math.PI * 2 * i) / radarAxes.length - Math.PI / 2;
    const r = (a.score / 100) * 40;
    return `${(60 + Math.cos(angle) * r).toFixed(1)},${(60 + Math.sin(angle) * r).toFixed(1)}`;
  })
  .join(" ");

const comboBars = [38, 62, 50, 78, 72, 94];
const comboTrend = [35, 48, 52, 65, 70, 86];

const uptimeDays = Array.from({ length: 28 }, (_, i) =>
  i === 11 || i === 19 ? "warn" : "ok",
);

// Agent-ops demos
const demoToolCall = ref<DxToolCall>({
  toolCallId: "call_7Qx",
  toolName: "delete_preview_deployments",
  state: "approval-requested",
  input: { project: "dxlab-ui", olderThanDays: 14, count: 3 },
});
function answerToolCall(r: { approved: boolean }) {
  demoToolCall.value = { ...demoToolCall.value, state: r.approved ? "output-available" : "output-denied" };
}
const demoFleetId = ref("a2");
const demoRetrying = ref(false);
const demoAttempt = ref(2);
function demoRetry() {
  demoRetrying.value = true;
  setTimeout(() => {
    demoRetrying.value = false;
    demoAttempt.value = Math.min(3, demoAttempt.value + 1);
  }, 900);
}

// Developer-tools demos
const demoContextParts = ref([
  { id: "sys", label: "System prompt", tokens: 6200, kind: "system" as const },
  { id: "tools", label: "Tool definitions (14)", tokens: 18400, kind: "tools" as const },
  { id: "files", label: "Open files", tokens: 61000, kind: "files" as const },
  { id: "msgs", label: "Conversation", tokens: 88000, kind: "messages" as const },
]);
function demoCompact() {
  demoContextParts.value = demoContextParts.value.map((p) => (p.id === "msgs" ? { ...p, label: "Conversation (summary)", tokens: 9000 } : p));
}
const demoLogs = ref<DxLogLine[]>([
  { id: "1", ts: "14:02:01", level: "info", source: "builder", message: "Installing 214 packages" },
  { id: "2", ts: "14:02:09", level: "debug", source: "builder", message: "cache hit: node_modules (412 MB)" },
  { id: "3", ts: "14:02:12", level: "info", source: "builder", message: "nuxt build: 1,284 modules transformed" },
  { id: "4", ts: "14:02:18", level: "warn", source: "builder", message: "chunk app.js is 612 kB, over the 500 kB limit" },
  { id: "5", ts: "14:02:21", level: "info", source: "tests", message: "parity.test.ts: 2 passed" },
  { id: "6", ts: "14:02:24", level: "error", source: "e2e", message: "a11y.spec.ts: color-contrast on /tokens (1 node)" },
]);
const demoPatch = `diff --git a/app/server/limits.ts b/app/server/limits.ts
--- a/app/server/limits.ts
+++ b/app/server/limits.ts
@@ -12,7 +12,9 @@ export function rateLimit(req: Request) {
   const key = clientKey(req);
-  const max = 60;
+  // Agents retry in bursts; give them headroom before 429.
+  const max = env.RATE_LIMIT ?? 120;
+  const windowMs = 60_000;
   const hits = bucket.get(key) ?? 0;
-  if (hits > max) return tooMany();
+  if (hits >= max) return tooMany(windowMs);
   bucket.set(key, hits + 1);`;
const demoPatchState = ref<"open" | "accepted" | "rejected">("open");
</script>

<template>
  <div class="ui-tile-stage-inner">
    <!-- 1. Button -->
    <div
      v-if="slug === 'button'"
      style="display: flex; flex-wrap: wrap; gap: 8px; justify-content: center"
    >
      <DxButton variant="primary" size="sm">
        Deploy
        <template #trailing><UiIcon name="arrow-right" :size="12" /></template>
      </DxButton>
      <DxButton variant="dark" size="sm">Inspect</DxButton>
      <DxButton variant="secondary" size="sm">Secondary</DxButton>
      <DxButton v-if="mode === 'stage'" variant="danger" size="sm">Revoke</DxButton>
    </div>

    <!-- 2. Icon Button (registry component) -->
    <div v-else-if="slug === 'icon-button'" style="display: flex; gap: 8px; align-items: center">
      <DxIconButtonReka ariaLabel="Copy source"><UiIcon name="copy" :size="15" /></DxIconButtonReka>
      <DxIconButtonReka ariaLabel="Filter settings" :active="demoFilterOn" @click="demoFilterOn = !demoFilterOn">
        <UiIcon name="sliders" :size="15" />
      </DxIconButtonReka>
      <DxIconButtonReka ariaLabel="Open terminal"><UiIcon name="terminal" :size="15" /></DxIconButtonReka>
      <DxIconButtonReka ariaLabel="Run AI prompt" dot dot-label="New suggestion"><UiIcon name="spark" :size="15" /></DxIconButtonReka>
    </div>

    <!-- 3. Button Group (registry component) -->
    <DxButtonGroupReka
      v-else-if="slug === 'button-group'"
      v-model="btnGroupVal"
      ariaLabel="Preview mode"
      :items="[
        { value: 'preview', label: 'Preview' },
        { value: 'diff', label: 'Diff' },
        { value: 'raw', label: 'Raw' },
      ]"
    />

    <!-- 4. Segmented -->
    <div v-else-if="slug === 'segmented'">
      <DxSegmentedReka
        v-model="demoSegment"
        :items="[
          { value: '24h', label: '24h' },
          { value: '7d', label: '7d', count: 14 },
          { value: '30d', label: '30d' },
        ]"
      />
    </div>

    <!-- 5. Switch -->
    <div v-else-if="slug === 'switch'" style="width: 100%; max-width: 280px">
      <DxSwitchReka
        v-model="demoSwitch"
        label="Browser-only execution"
        description="Zero server payload retention"
      />
    </div>

    <!-- 6. Checkbox -->
    <div
      v-else-if="slug === 'checkbox'"
      style="display: flex; flex-direction: column; gap: 8px; width: 100%; max-width: 280px"
    >
      <DxCheckboxCard
        v-model="demoCheck1"
        title="Cloudflare Edge Cache"
        description="Stale-while-revalidate 60s"
      />
      <DxCheckboxCard
        v-if="mode === 'stage'"
        v-model="demoCheck2"
        title="Strict Turnstile Gate"
        description="Verify POST /api/contribute"
      />
    </div>

    <!-- 7. Radio Card (real registry component, Reka UI) -->
    <div v-else-if="slug === 'radio-card'" style="width: 100%; max-width: 285px">
      <DxRadioCards
        v-model="demoTier"
        aria-label="Plan"
        :options="[
          { value: 'starter', title: 'Hobby Edge', meta: '$0', description: '100k requests/day' },
          { value: 'pro', title: 'DXLAB Pro', meta: '$24', description: '10M requests + Swarm AI' },
          { value: 'team', title: 'Team', meta: '$79', description: 'Seats, SSO, audit log' },
        ]"
      />
    </div>

    <!-- 8. Theme Toggle -->
    <div v-else-if="slug === 'theme-toggle'">
      <DxThemeToggleReka v-model="demoThemeChoice" show-labels />
    </div>

    <!-- 9. Input (registry component) -->
    <div v-else-if="slug === 'input'" style="width: 100%; max-width: 280px">
      <DxInputReka
        v-model="demoInput"
        label="Endpoint"
        prefix="https://"
        description="Public hostname only."
        mono
        clearable
      />
    </div>

    <!-- 10. Textarea (registry component) -->
    <div v-else-if="slug === 'textarea'" style="width: 100%; max-width: 290px">
      <DxTextareaReka v-model="demoNotes" label="Guardrails" :max-length="200" :rows="2" />
    </div>

    <!-- 11. Select -->
    <div v-else-if="slug === 'select'" style="width: 100%; max-width: 260px">
      <DxSelectReka
        v-model="demoRegion"
        :options="[
          { value: 'mnl', label: 'Manila (MNL)', hint: '4ms' },
          { value: 'sin', label: 'Singapore (SIN)', hint: '24ms' },
          { value: 'nrt', label: 'Tokyo (NRT)', hint: '42ms' },
        ]"
        aria-label="Edge region"
      />
    </div>

    <!-- 12. Input OTP -->
    <div v-else-if="slug === 'input-otp'">
      <DxInputOtpReka v-model="demoOtp" :length="6" aria-label="Verification code" />
    </div>

    <!-- 13. Slider -->
    <div v-else-if="slug === 'slider'" style="width: 100%; max-width: 260px">
      <DxSliderReka
        v-model="demoSlider"
        label="Billable utilization"
        unit="%"
        :min="10"
        :max="100"
      />
    </div>

    <!-- 14. Token Input (registry component) -->
    <div v-else-if="slug === 'token-input'" style="width: 100%; max-width: 290px">
      <DxTokenInputReka v-model="demoTokens" label="Allowed origins" placeholder="Add host..." />
    </div>

    <!-- 15. Date Picker (real registry component, Reka UI) -->
    <div v-else-if="slug === 'date-picker'" style="width: 100%; max-width: 260px">
      <DxDatePickerReka
        v-model="demoDueDate"
        label="Invoice due"
        :min="demoDatePresets[0]!.value"
        :presets="demoDatePresets"
      />
    </div>

    <div v-else-if="slug === 'date-range-picker'" style="width: 100%; max-width: 280px; display: flex; flex-direction: column; gap: 8px">
      <DxDateRangePickerReka v-model="demoRange" label="Reporting period" />
      <span class="dx-date-range-status" style="font-size: 11.5px; color: var(--dx-muted); font-family: var(--dx-mono)">
        {{ demoRange ? `${demoRange.start} → ${demoRange.end}` : "No range yet" }}
      </span>
    </div>

    <!-- 16. File Upload (registry component) -->
    <div v-else-if="slug === 'file-upload'" style="width: 100%; max-width: 280px">
      <DxFileUploadReka v-model="demoFiles" accept=".sql,.json,.md" :max-size-mb="10" multiple aria-label="Upload schema files" />
    </div>

    <!-- Label (registry component) -->
    <div v-else-if="slug === 'label'" style="display: flex; flex-direction: column; gap: 6px; width: 100%; max-width: 260px">
      <DxLabelReka for="demo-label-input" required>Project name</DxLabelReka>
      <input id="demo-label-input" v-model="demoProjectName" class="dx-field__control" required>
    </div>

    <!-- Field (registry component) -->
    <div v-else-if="slug === 'field'" style="width: 100%; max-width: 280px">
      <DxFieldReka
        v-slot="f"
        label="Project name"
        description="Lowercase letters, numbers and dashes."
        :error="demoProjectError"
        required
      >
        <input
          :id="f.id"
          v-model="demoProjectName"
          class="dx-field__control"
          :aria-describedby="f.describedBy"
          :aria-invalid="f.invalid || undefined"
          :required="f.required"
        >
      </DxFieldReka>
    </div>

    <!-- Radio Group (registry component) -->
    <div v-else-if="slug === 'radio-group'" style="width: 100%; max-width: 280px">
      <DxRadioGroupReka
        v-model="demoRuntime"
        label="Runtime"
        :options="[
          { value: 'workers', label: 'Workers', description: 'Isolates at the edge' },
          { value: 'pages', label: 'Pages', description: 'Static assets + functions' },
          { value: 'containers', label: 'Containers', description: 'Long-running processes', disabled: true },
        ]"
      />
    </div>

    <!-- Input Group (registry component) -->
    <div v-else-if="slug === 'input-group'" style="width: 100%; max-width: 290px">
      <DxInputGroupReka v-model="demoSearch" aria-label="Search deployments" placeholder="Search deployments">
        <template #start>
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" stroke-width="1.5" />
            <path d="m10.5 10.5 3 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
        </template>
        <template #end>
          <button type="button" :disabled="!demoSearch" @click="demoSearch = ''">Clear</button>
        </template>
      </DxInputGroupReka>
    </div>

    <!-- Combobox (registry component) -->
    <div v-else-if="slug === 'combobox'" style="width: 100%; max-width: 260px">
      <DxComboboxReka v-model="demoCombo" label="Edge region" :options="demoComboOptions" />
    </div>

    <!-- 17. Tabs -->
    <div v-else-if="slug === 'tabs'" style="width: 100%; max-width: 280px">
      <DxTabsReka
        v-model="demoTab"
        :items="[
          { value: 'preview', label: 'Preview' },
          { value: 'vue', label: 'Vue', badge: '3.5' },
          { value: 'react', label: 'React' },
        ]"
      />
    </div>

    <!-- 18. Breadcrumb (registry component) -->
    <DxBreadcrumbReka
      v-else-if="slug === 'breadcrumb'"
      :items="[
        { label: 'ui.dxlab.cloud', href: '/' },
        { label: 'Primitives', href: '/' },
        { label: 'Breadcrumb' },
      ]"
    />

    <!-- 19. Pagination (registry component) -->
    <DxPaginationReka v-else-if="slug === 'pagination'" v-model:page="demoPage" :total-pages="12" />

    <!-- 20. Dropdown Menu -->
    <div v-else-if="slug === 'dropdown-menu'">
      <DxDropdownMenuReka
        label="Export component"
        :items="[
          { label: 'Copy Vue SFC', shortcut: '⌘C' },
          { label: 'Copy React TSX', shortcut: '⇧⌘C' },
          { label: 'npx shadcn add', shortcut: '⌘I' },
        ]"
      />
    </div>

    <!-- 21. Tooltip -->
    <div v-else-if="slug === 'tooltip'" style="display: inline-flex">
      <DxTooltipReka content="0ms cold start · Manila PoP">
        <DxBadge tone="accent" dot pulse tabindex="0">Cloudflare Worker PoP</DxBadge>
      </DxTooltipReka>
    </div>

    <!-- 22. Modal -->
    <div v-else-if="slug === 'modal'">
      <DxButton variant="secondary" size="sm" @click="demoModal = true">
        Open dialog preview
      </DxButton>
      <DxModalReka
        v-model:open="demoModal"
        title="Publish to ui.dxlab.cloud"
        description="66 Shadcn registry endpoints passed schema checks."
      >
        <p style="margin: 0">Deploy production bundle to Cloudflare Workers now?</p>
        <template #footer="{ close }">
          <DxButton variant="ghost" size="sm" @click="close">Cancel</DxButton>
          <DxButton variant="primary" size="sm" @click="close">Confirm deploy</DxButton>
        </template>
      </DxModalReka>
    </div>

    <!-- 22b. Dialog (composable parts) -->
    <div v-else-if="slug === 'dialog'">
      <DxDialogReka v-slot="{ close }">
        <DxDialogTrigger as-child>
          <DxButton variant="secondary" size="sm">Rename project</DxButton>
        </DxDialogTrigger>
        <DxDialogContent>
          <DxDialogHeader>
            <DxDialogTitle>Rename project</DxDialogTitle>
            <DxDialogDescription>The project URL changes too.</DxDialogDescription>
          </DxDialogHeader>
          <DxDialogBody>
            <label for="demo-dialog-name" style="display: block; margin-bottom: 6px; font-weight: 550">Project name</label>
            <input id="demo-dialog-name" v-model="demoDialogName" class="dx-field__control" />
          </DxDialogBody>
          <DxDialogFooter>
            <DxDialogClose as-child>
              <DxButton variant="ghost" size="sm">Cancel</DxButton>
            </DxDialogClose>
            <DxButton variant="primary" size="sm" @click="close">Save</DxButton>
          </DxDialogFooter>
        </DxDialogContent>
      </DxDialogReka>
    </div>

    <!-- 23. Drawer -->
    <div v-else-if="slug === 'drawer'">
      <DxButton variant="secondary" size="sm" @click="demoDrawer = true">
        Inspect trace drawer
      </DxButton>
      <DxDrawerReka v-model:open="demoDrawer" title="Request Trace #9841" side="right">
        <DxCodeBlock
          language="json"
          filename="headers.json"
          :code='`{\n  "cf-ray": "9841mnl-SIN",\n  "status": 200,\n  "edge_ms": 4.2\n}`'
        />
      </DxDrawerReka>
    </div>

    <!-- Popover (registry component) -->
    <div v-else-if="slug === 'popover'">
      <DxPopoverReka title="Cache rules" arrow>
        <template #trigger>
          <DxButton variant="secondary" size="sm">Cache settings</DxButton>
        </template>
        <div style="display: flex; flex-direction: column; gap: 12px">
          <DxSwitchReka v-model="demoCacheHtml" size="sm" label="Cache HTML at the edge" />
          <DxSwitchReka v-model="demoCacheBypass" size="sm" label="Bypass for signed-in users" />
        </div>
      </DxPopoverReka>
    </div>

    <!-- Alert Dialog (registry component) -->
    <div v-else-if="slug === 'alert-dialog'" style="display: flex; flex-direction: column; align-items: center; gap: 10px">
      <DxAlertDialogReka
        title="Delete edge-gateway?"
        description="This removes the Worker, its routes and 30 days of logs. You can't undo this."
        action-label="Delete Worker"
        tone="danger"
        @action="demoDeleted = true"
        @cancel="demoDeleted = false"
      >
        <template #trigger>
          <DxButton variant="secondary" size="sm">Delete Worker</DxButton>
        </template>
      </DxAlertDialogReka>
      <span role="status" style="font-size: 12px; color: var(--dx-muted)">{{ demoDeleted ? "edge-gateway deleted" : "" }}</span>
    </div>

    <!-- Hover Card (registry component) -->
    <div v-else-if="slug === 'hover-card'" style="font-size: 13px">
      Last deploy by
      <DxHoverCardReka :open-delay="200">
        <a href="#mara" style="color: var(--dx-accent-ink); font-weight: 600; text-decoration: underline; text-underline-offset: 2px" @click.prevent>@mara</a>
        <template #content>
          <div style="display: flex; gap: 10px">
            <span aria-hidden="true" style="display: inline-flex; flex-shrink: 0; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 999px; background: var(--dx-accent-soft); color: var(--dx-accent-ink); font-weight: 650">MS</span>
            <div style="display: flex; flex-direction: column; gap: 3px; min-width: 0">
              <strong style="font-size: 13px">Mara Santos</strong>
              <span style="color: var(--dx-muted); font-size: 12px">Platform team · Manila</span>
              <span style="font-size: 12px">42 deploys this month, 0 rollbacks</span>
            </div>
          </div>
        </template>
      </DxHoverCardReka>
    </div>

    <!-- Context Menu (registry component) -->
    <div v-else-if="slug === 'context-menu'" style="display: flex; flex-direction: column; align-items: center; gap: 8px; width: 100%; max-width: 300px">
      <DxContextMenuReka
        :items="[
          { type: 'label', label: 'worker.ts' },
          { label: 'Open', shortcut: '↵' },
          { label: 'Rename', shortcut: 'F2' },
          { label: 'Copy path', shortcut: '⌥⌘C' },
          { type: 'checkbox', label: 'Show hidden files', checked: demoShowHidden },
          { type: 'separator' },
          { label: 'Delete', danger: true, shortcut: '⌫' },
        ]"
        @select="(item) => (demoLastAction = item.label)"
        @update:checked="(_, v) => (demoShowHidden = v)"
      >
        <div
          style="display: flex; align-items: center; justify-content: center; width: 100%; height: 110px; border: 1.5px dashed var(--dx-border-strong); border-radius: var(--dx-radius-md); color: var(--dx-muted); font-size: 12.5px; user-select: none"
        >
          Right-click worker.ts
        </div>
      </DxContextMenuReka>
      <span role="status" style="font-size: 12px; color: var(--dx-muted)">{{ demoLastAction ? `Chose: ${demoLastAction}` : "" }}</span>
    </div>

    <!-- Command (registry component) -->
    <div v-else-if="slug === 'command'" style="display: flex; flex-direction: column; align-items: center; gap: 10px; width: 100%; max-width: 360px">
      <DxCommandReka :groups="demoCommandGroups" label="Commands" @select="(item) => (demoCommandRan = item.label)" />
      <DxButton variant="secondary" size="sm" @click="demoCommandOpen = true">Open as dialog</DxButton>
      <DxCommandReka
        v-model:open="demoCommandOpen"
        dialog
        :hotkey="false"
        :groups="demoCommandGroups"
        label="Command palette"
        @select="(item) => (demoCommandRan = item.label)"
      />
      <span role="status" style="font-size: 12px; color: var(--dx-muted)">{{ demoCommandRan ? `Ran: ${demoCommandRan}` : "" }}</span>
    </div>

    <!-- Navigation Menu (registry component) -->
    <div v-else-if="slug === 'navigation-menu'" style="display: flex; flex-direction: column; align-items: flex-start; gap: 10px; width: 100%; max-width: 480px; min-height: 200px">
      <DxNavigationMenuReka
        :items="demoNavItems"
        aria-label="Docs site"
        @navigate="(link, event) => { event.preventDefault(); demoNavChose = link.label; }"
      />
      <span role="status" style="font-size: 12px; color: var(--dx-muted)">{{ demoNavChose ? `Go to: ${demoNavChose}` : "" }}</span>
    </div>

    <!-- Menubar (registry component) -->
    <div v-else-if="slug === 'menubar'" style="display: flex; flex-direction: column; align-items: center; gap: 10px">
      <DxMenubarReka
        aria-label="Editor"
        :menus="[
          { label: 'File', items: [{ label: 'New Worker', shortcut: '⌘N' }, { label: 'Open…', shortcut: '⌘O' }, { type: 'separator' }, { label: 'Delete Worker', danger: true }] },
          { label: 'Edit', items: [{ label: 'Undo', shortcut: '⌘Z' }, { label: 'Redo', shortcut: '⇧⌘Z' }, { type: 'separator' }, { label: 'Find', shortcut: '⌘F' }] },
          { label: 'View', items: [{ type: 'label', label: 'Panels' }, { type: 'checkbox', label: 'Show logs', checked: demoShowLogs }, { label: 'Zoom in', shortcut: '⌘+' }] },
        ]"
        @select="(item, menu) => (demoMenubarAction = `${menu.label} → ${item.label}`)"
        @update:checked="(_, v) => (demoShowLogs = v)"
      />
      <span role="status" style="font-size: 12px; color: var(--dx-muted)">{{ demoMenubarAction ? `Chose: ${demoMenubarAction}` : "" }}</span>
    </div>

    <!-- Collapsible (registry component) -->
    <div v-else-if="slug === 'collapsible'" style="width: 100%; max-width: 320px; border: 1px solid var(--dx-line); border-radius: var(--dx-radius-md); background: var(--dx-paper); padding: 4px">
      <DxCollapsibleReka v-model:open="demoAdvanced" title="Advanced settings" meta="3 options">
        <ul style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px; color: var(--dx-muted)">
          <li>Compatibility date: 2026-11-01</li>
          <li>Usage model: standard</li>
          <li>Smart placement: on</li>
        </ul>
      </DxCollapsibleReka>
    </div>

    <!-- 24. Icon Primitive -->
    <div
      v-else-if="slug === 'icon'"
      style="display: flex; flex-direction: column; align-items: center; gap: 10px"
    >
      <div style="display: flex; gap: 8px; flex-wrap: wrap; justify-content: center">
        <button
          v-for="name in (['app-shell', 'button', 'metric-card', 'agent-trace', 'terminal', 'palette'] as DxIconName[])"
          :key="name"
          type="button"
          :title="name"
          :class="['dx-icon-tile', { 'is-copied': demoIconPick === name }]"
          style="padding: 9px"
          @click="demoIconPick = name"
        >
          <DxIcon :name="name" :size="18" />
        </button>
      </div>
      <DxBadge mono>&lt;DxIcon name="{{ demoIconPick }}" /&gt;</DxBadge>
    </div>

    <!-- 25. Icon Set -->
    <div v-else-if="slug === 'icon-set'" style="width: 100%">
      <DxIconGallery :compact="mode === 'card'" />
    </div>

    <!-- 26. Badge -->
    <div
      v-else-if="slug === 'badge'"
      style="display: flex; flex-wrap: wrap; gap: 6px; justify-content: center"
    >
      <DxBadgeReka tone="success" dot pulse>Healthy</DxBadgeReka>
      <DxBadgeReka tone="accent">Signal</DxBadgeReka>
      <DxBadgeReka tone="ink" mono>v1.0.0</DxBadgeReka>
      <DxBadgeReka tone="warning">Degraded</DxBadgeReka>
    </div>

    <!-- 25. Avatar -->
    <div
      v-else-if="slug === 'avatar'"
      style="display: flex; align-items: center; gap: 10px"
    >
      <div class="dx-avatar-group">
        <DxAvatarReka name="Ruther Bergonia" />
        <DxAvatarReka name="Coordinator Agent" initials="AI" tone="ink" />
        <DxAvatarReka name="Verifier Agent" initials="QA" />
        <DxAvatarReka name="4 more collaborators" initials="+4" tone="neutral" />
      </div>
    </div>

    <!-- 26. Card -->
    <div v-else-if="slug === 'card'" style="width: 100%; max-width: 280px">
      <DxCardReka
        kicker="Edge runtime"
        title="Zero cold start"
        footer="Cloudflare Workers · Manila"
      >
        <p style="margin: 0; font-size: 12.5px">
          Isolated V8 execution with zero server retention.
        </p>
      </DxCardReka>
    </div>

    <!-- 27. Callout -->
    <div v-else-if="slug === 'callout'" style="width: 100%; max-width: 340px">
      <DxCalloutReka
        variant="tip"
        title="Server boundary check"
        description="Store private API keys in Worker runtime secrets."
      />
    </div>

    <!-- 28. Toast -->
    <div v-else-if="slug === 'toast'" style="width: 100%; max-width: 285px">
      <DxButton size="sm" @click="toastVisible = true">Trigger toast</DxButton>
      <DxToastReka
        v-model:open="toastVisible"
        title="Registry URL copied"
        action-label="Ack"
        @action="toastVisible = false"
      />
    </div>

    <!-- 29. Accordion -->
    <div v-else-if="slug === 'accordion'" style="width: 100%; max-width: 340px">
      <DxAccordionReka
        v-model="demoAccordion"
        :items="[
          { title: 'Works with npx shadcn?', body: 'Yes — serves /r/[name].json directly.' },
          { title: 'Zero runtime npm lock-in?', body: 'You own the copied source files in your repo.' },
          { title: 'Vue and React parity?', body: 'Every item ships both variants from one registry.' },
        ]"
      />
    </div>

    <!-- 30. Tree View (registry component) -->
    <div v-else-if="slug === 'tree-view'" style="width: 100%; max-width: 270px">
      <DxTreeViewReka
        v-model="activeTreeFile"
        v-model:expanded="demoTreeOpen"
        :nodes="demoTreeNodes"
        aria-label="Repository files"
      />
    </div>

    <!-- 31. Kbd -->
    <div
      v-else-if="slug === 'kbd'"
      style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap"
    >
      <DxKbdReka :keys="['⌘', 'K']" />
      <DxKbdReka :keys="['⇧', '⌘', 'P']" />
      <DxKbdReka keys="Esc" />
    </div>

    <!-- Typography -->
    <div v-else-if="slug === 'typography'" class="dx-type-demo" :data-mode="mode">
      <template v-if="mode === 'card'">
        <DxTypographyReka variant="overline" as="span">Type scale</DxTypographyReka>
        <DxTypographyReka variant="h2" as="span">Display &amp; body</DxTypographyReka>
        <DxTypographyReka variant="muted" as="span">Eleven styles, one component.</DxTypographyReka>
      </template>
      <template v-else>
        <div v-for="v in typeScale" :key="v.variant" class="dx-type-demo__row">
          <span class="dx-type-demo__meta">{{ v.variant }}<br><span>{{ v.spec }}</span></span>
          <DxTypographyReka :variant="v.variant" as="div">{{ v.text }}</DxTypographyReka>
        </div>
      </template>
    </div>

    <!-- 32. Progress -->
    <div v-else-if="slug === 'progress'" style="width: 100%; max-width: 265px">
      <DxProgressReka label="Context window budget" :model-value="72" tone="accent" />
    </div>

    <!-- 33. Skeleton -->
    <div
      v-else-if="slug === 'skeleton'"
      style="width: 100%; max-width: 265px"
      aria-busy="true"
    >
      <DxSkeletonReka :lines="3" />
    </div>

    <div v-else-if="slug === 'table'" style="width: 100%; max-width: 460px">
      <DxTableReka v-model:sort="demoTableSort" caption="Workers" :columns="demoTableColumns" :rows="demoTableRows" density="compact">
        <template #cell-status="{ value }">
          <span style="display: inline-flex; align-items: center; gap: 6px">
            <span
              aria-hidden="true"
              :style="{ width: '7px', height: '7px', borderRadius: '50%', background: value === 'Healthy' ? 'var(--dx-success)' : value === 'Degraded' ? 'var(--dx-warning)' : 'var(--dx-border-strong)' }"
            />
            {{ value }}
          </span>
        </template>
      </DxTableReka>
    </div>

    <div v-else-if="slug === 'scroll-area'" style="width: 100%; max-width: 260px; border: 1px solid var(--dx-line); border-radius: var(--dx-radius-md); background: var(--dx-paper)">
      <DxScrollAreaReka max-height="168px" label="Release notes" style="border-radius: inherit">
        <ul style="margin: 0; padding: 6px 14px 6px 12px; list-style: none; font-size: 12.5px">
          <li v-for="note in demoReleaseNotes" :key="note" style="padding: 6px 0; border-bottom: 1px solid var(--dx-line)">{{ note }}</li>
        </ul>
      </DxScrollAreaReka>
    </div>

    <div v-else-if="slug === 'separator'" style="width: 100%; max-width: 260px; display: flex; flex-direction: column; gap: 14px">
      <DxButton variant="secondary" size="sm" style="width: 100%">Continue with SSO</DxButton>
      <DxSeparatorReka label="or" />
      <DxButton variant="primary" size="sm" style="width: 100%">Email me a link</DxButton>
      <DxSeparatorReka />
      <nav aria-label="Footer" style="display: flex; align-items: center; justify-content: center; gap: 10px; height: 18px; font-size: 12px">
        <a href="#docs" style="color: var(--dx-muted)">Docs</a>
        <DxSeparatorReka orientation="vertical" />
        <a href="#changelog" style="color: var(--dx-muted)">Changelog</a>
        <DxSeparatorReka orientation="vertical" />
        <a href="#status" style="color: var(--dx-muted)">Status</a>
      </nav>
    </div>

    <div v-else-if="slug === 'resizable'" style="width: 100%; max-width: 420px; display: flex; flex-direction: column; gap: 8px">
      <DxResizableReka
        height="190px"
        :panels="[
          { id: 'files', label: 'Files', defaultSize: 32, minSize: 20, maxSize: 60 },
          { id: 'editor', label: 'Editor', minSize: 30 },
        ]"
        @layout="demoPaneSizes = $event"
      >
        <template #files>
          <ul style="margin: 0; padding: 10px 12px; list-style: none; display: flex; flex-direction: column; gap: 6px; font-size: 12.5px; font-family: var(--dx-mono)">
            <li>src/</li>
            <li style="padding-left: 10px">index.ts</li>
            <li style="padding-left: 10px">router.ts</li>
            <li>wrangler.jsonc</li>
          </ul>
        </template>
        <template #editor>
          <pre style="margin: 0; padding: 10px 12px; font-size: 12px; line-height: 1.6; font-family: var(--dx-mono); color: var(--dx-ink)">export default {
  fetch(req) {
    return router.handle(req);
  },
};</pre>
        </template>
      </DxResizableReka>
      <span class="dx-resizable-status" style="font-size: 11.5px; color: var(--dx-muted); font-family: var(--dx-mono)">
        {{ demoPaneSizes.map((n) => `${Math.round(n)}%`).join(" / ") }}
      </span>
    </div>

    <div v-else-if="slug === 'aspect-ratio'" style="width: 100%; max-width: 280px; display: flex; flex-direction: column; gap: 10px">
      <div role="group" aria-label="Ratio" style="display: flex; gap: 6px">
        <DxButton
          v-for="r in [{ label: '16:9', value: 16 / 9 }, { label: '4:3', value: 4 / 3 }, { label: '1:1', value: 1 }]"
          :key="r.label"
          variant="secondary"
          size="sm"
          :pressed="demoRatio === r.value"
          @click="demoRatio = r.value"
        >
          {{ r.label }}
        </DxButton>
      </div>
      <DxAspectRatioReka :ratio="demoRatio">
        <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Abstract cover art in warm orange">
          <defs>
            <linearGradient :id="demoGradientId" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#ffe2d2" />
              <stop offset="1" stop-color="#ff9254" />
            </linearGradient>
          </defs>
          <rect width="160" height="90" :fill="`url(#${demoGradientId})`" />
          <circle cx="118" cy="30" r="18" fill="#ff5722" opacity="0.85" />
          <path d="M0 70 Q40 50 80 66 T160 58 V90 H0Z" fill="#bd380f" opacity="0.55" />
        </svg>
      </DxAspectRatioReka>
    </div>

    <!-- ================= CHARTS (12) ================= -->
    <!-- 34. Metric Card -->
    <div v-else-if="slug === 'metric-card'" style="width: 100%; max-width: 275px">
      <DxMetricCard label="Edge Requests" value="142.8k" delta="+18.4%" trend="up" caption="p99 14ms" />
    </div>

    <!-- 35. Area Chart -->
    <div v-else-if="slug === 'area-chart'" style="width: 100%; max-width: 285px">
      <div class="dx-chart-card" style="padding: 13px">
        <div class="dx-chart-head">
          <span class="dx-chart-title" style="font-size: 13px">Monthly Revenue</span>
          <strong style="font-family: var(--dx-mono); font-size: 13.5px">$18,420</strong>
        </div>
        <svg viewBox="0 0 260 96" style="width: 100%; height: 84px">
          <defs>
            <linearGradient id="dxPrevArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--dx-accent)" stop-opacity="0.32" />
              <stop offset="100%" stop-color="var(--dx-accent)" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path :d="areaFill" fill="url(#dxPrevArea)" />
          <path :d="areaLine" fill="none" stroke="var(--dx-accent)" stroke-width="2" stroke-linecap="square" />
        </svg>
      </div>
    </div>

    <!-- 36. Bar / Column Chart -->
    <div v-else-if="slug === 'chart-card'" style="width: 100%; max-width: 285px">
      <DxChartCard
        title="Weekly CLI Adds"
        subtitle="Hover bars"
        :series="[
          { label: 'M', value: 38 },
          { label: 'T', value: 62 },
          { label: 'W', value: 54 },
          { label: 'T', value: 84 },
          { label: 'F', value: 96 },
        ]"
      />
    </div>

    <!-- 37. Line Chart -->
    <div v-else-if="slug === 'line-chart'" style="width: 100%; max-width: 285px">
      <div class="dx-chart-card" style="padding: 13px">
        <div class="dx-chart-head">
          <span class="dx-chart-title" style="font-size: 13px">Edge Hits vs Origin</span>
          <DxBadge tone="accent" mono>94% hit</DxBadge>
        </div>
        <svg viewBox="0 0 260 94" style="width: 100%; height: 84px">
          <path :d="buildLine(lineSecondary)" fill="none" stroke="var(--dx-muted)" stroke-width="1.6" stroke-dasharray="4 4" />
          <path :d="buildLine(linePrimary)" fill="none" stroke="var(--dx-accent)" stroke-width="2" stroke-linecap="square" />
        </svg>
      </div>
    </div>

    <!-- 38. Bar List -->
    <div v-else-if="slug === 'bar-list'" class="dx-barlist" style="max-width: 280px">
      <div
        v-for="row in [
          { label: '/r/button.json', pct: 100, val: '4.8k' },
          { label: '/r/metric-card.json', pct: 76, val: '3.6k' },
          { label: '/r/agent-composer.json', pct: 58, val: '2.7k' },
        ]"
        :key="row.label"
        class="dx-barlist-row"
      >
        <span class="dx-barlist-fill" :style="{ width: `${row.pct}%` }" />
        <span style="font-family: var(--dx-mono); font-size: 11.5px">{{ row.label }}</span>
        <strong style="font-family: var(--dx-mono); font-size: 11.5px">{{ row.val }}</strong>
      </div>
    </div>

    <!-- 39. Activity Rings -->
    <div
      v-else-if="slug === 'activity-rings'"
      style="display: flex; align-items: center; gap: 16px"
    >
      <svg width="88" height="88" viewBox="0 0 96 96">
        <circle cx="48" cy="48" r="38" fill="none" stroke="var(--dx-line)" stroke-width="6" />
        <circle cx="48" cy="48" r="38" fill="none" stroke="var(--dx-accent)" stroke-width="6" stroke-dasharray="238.7" stroke-dashoffset="42" transform="rotate(-90 48 48)" />
        <circle cx="48" cy="48" r="27" fill="none" stroke="var(--dx-line)" stroke-width="6" />
        <circle cx="48" cy="48" r="27" fill="none" stroke="var(--dx-ink)" stroke-width="6" stroke-linecap="round" stroke-dasharray="169.6" stroke-dashoffset="54" transform="rotate(-90 48 48)" />
      </svg>
      <div style="font-size: 12px; display: flex; flex-direction: column; gap: 4px">
        <div><strong style="color: var(--dx-accent-ink)">82%</strong> Worker CPU</div>
        <div><strong>68%</strong> Token Quota</div>
      </div>
    </div>

    <!-- 40. Heatmap Chart -->
    <div v-else-if="slug === 'heatmap-chart'" style="width: 100%; max-width: 260px">
      <div class="dx-heatmap">
        <span
          v-for="(lvl, idx) in heatCells"
          :key="idx"
          :class="['dx-heat-cell', lvl > 0 ? `dx-heat-${lvl}` : '']"
        />
      </div>
    </div>

    <!-- 41. Funnel Chart -->
    <div
      v-else-if="slug === 'funnel-chart'"
      style="width: 100%; max-width: 270px; display: flex; flex-direction: column; gap: 7px"
    >
      <div
        v-for="st in [
          { label: 'Docs Visits', pct: 100 },
          { label: 'Playground Edits', pct: 64 },
          { label: 'npx shadcn Installs', pct: 38 },
        ]"
        :key="st.label"
      >
        <div style="display: flex; justify-content: space-between; font-size: 11.5px; margin-bottom: 3px">
          <span>{{ st.label }}</span>
          <code style="color: var(--dx-accent-ink)">{{ st.pct }}%</code>
        </div>
        <div class="dx-progress-track">
          <div class="dx-progress-fill" :style="{ width: `${st.pct}%` }" />
        </div>
      </div>
    </div>

    <!-- 42. Radar Chart -->
    <div
      v-else-if="slug === 'radar-chart'"
      style="display: flex; align-items: center; gap: 14px"
    >
      <svg width="108" height="108" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="42" fill="none" stroke="var(--dx-line)" />
        <circle cx="60" cy="60" r="24" fill="none" stroke="var(--dx-line)" stroke-dasharray="2 2" />
        <polygon :points="radarPoints" fill="var(--dx-accent-soft)" stroke="var(--dx-accent)" stroke-width="2" />
      </svg>
      <div style="font-size: 11.5px; display: flex; flex-direction: column; gap: 3px">
        <span v-for="a in radarAxes.slice(0, 3)" :key="a.label">
          <strong>{{ a.score }}</strong> {{ a.label }}
        </span>
      </div>
    </div>

    <!-- 43. Combo Chart -->
    <div v-else-if="slug === 'combo-chart'" style="width: 100%; max-width: 275px">
      <svg viewBox="0 0 240 94" style="width: 100%; height: 92px">
        <rect
          v-for="(b, i) in comboBars"
          :key="i"
          :x="i * 39 + 6"
          :y="88 - (b / 100) * 74"
          width="24"
          :height="(b / 100) * 74"
          rx="4"
          fill="var(--dx-accent-soft)"
        />
        <polyline
          :points="comboTrend.map((v, i) => `${i * 39 + 18},${88 - (v / 100) * 74}`).join(' ')"
          fill="none"
          stroke="var(--dx-ink)"
          stroke-width="2.2"
          stroke-linecap="round"
        />
      </svg>
    </div>

    <!-- 44. Stage Bars -->
    <div
      v-else-if="slug === 'stage-bars'"
      style="width: 100%; max-width: 275px; display: flex; flex-direction: column; gap: 8px"
    >
      <div class="dx-stage-bar">
        <span style="width: 28%; background: var(--dx-ink)" />
        <span style="width: 46%; background: var(--dx-accent)" />
        <span style="width: 26%; background: var(--dx-accent-secondary)" />
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 11px; color: var(--dx-muted)">
        <span>System 28%</span>
        <span>Repo 46%</span>
        <span>Free 26%</span>
      </div>
    </div>

    <!-- 45. Uptime Strip -->
    <div
      v-else-if="slug === 'uptime-strip'"
      style="width: 100%; max-width: 275px; display: flex; flex-direction: column; gap: 7px"
    >
      <div style="display: flex; justify-content: space-between; font-size: 12px">
        <strong>ui.dxlab.cloud</strong>
        <code style="color: var(--dx-success)">99.98% SLA</code>
      </div>
      <div class="dx-uptime-strip">
        <span
          v-for="(st, i) in uptimeDays"
          :key="i"
          :class="['dx-uptime-tick', { 'is-warn': st === 'warn' }]"
        />
      </div>
    </div>

    <!-- ================= AGENTIC BLOCKS (10) ================= -->
    <!-- 46. Agent Composer -->
    <div v-else-if="slug === 'agent-composer'" style="width: 100%; max-width: 295px">
      <DxAgentComposer v-model="demoPrompt" model-name="Claude 4.6" :context-chips="['AGENTS.md']" />
    </div>

    <!-- 47. Agent Thinking -->
    <div v-else-if="slug === 'agent-thinking'" class="dx-thinking-pill">
      <span class="dx-wave-dots" aria-hidden="true"><i /><i /><i /></span>
      <span>Synthesizing Shadcn registry...</span>
      <code style="font-size: 11px; color: var(--dx-muted)">412 tok</code>
    </div>

    <!-- 48. Agent Trace -->
    <div v-else-if="slug === 'agent-trace'" style="width: 100%; max-width: 290px">
      <DxAgentTrace
        title="Agent run"
        elapsed="1.1s"
        :steps="[
          { label: 'Read dxlab-ui.css tokens', detail: '15 vars', status: 'done' },
          { label: 'Emit /r/button.json', detail: 'active', status: 'running' },
        ]"
      />
    </div>

    <!-- 49. Multi-Agent Panel -->
    <div
      v-else-if="slug === 'multi-agent-panel'"
      style="width: 100%; max-width: 290px; display: flex; flex-direction: column; gap: 7px"
    >
      <div
        v-for="ag in [
          { role: 'UI Architect', task: 'App Shell & Rail', state: 'done' },
          { role: 'Registry Builder', task: '66 JSON endpoints', state: 'working' },
        ]"
        :key="ag.role"
        style="display: flex; align-items: center; justify-content: space-between; padding: 8px 11px; border: 1px solid var(--dx-line); border-radius: var(--dx-radius-sm); background: var(--dx-paper)"
      >
        <div>
          <strong style="font-size: 12px; display: block">{{ ag.role }}</strong>
          <small style="font-size: 11px; color: var(--dx-muted)">{{ ag.task }}</small>
        </div>
        <DxBadge :tone="ag.state === 'working' ? 'accent' : 'success'" dot :pulse="ag.state === 'working'">
          {{ ag.state }}
        </DxBadge>
      </div>
    </div>

    <!-- Tool Approval -->
    <div v-else-if="slug === 'tool-approval'" style="width: 100%; max-width: 400px">
      <DxToolApprovalReka
        :tool-call="demoToolCall"
        description="Deletes 3 preview deployments older than 14 days."
        @respond="answerToolCall"
      />
    </div>

    <!-- Run Timeline -->
    <div v-else-if="slug === 'run-timeline'" style="width: 100%; max-width: 460px">
      <DxRunTimelineReka
        :total-ms="8400"
        :steps="[
          { id: '1', label: 'Plan', kind: 'model', state: 'done', startMs: 0, durationMs: 1200 },
          { id: '2', label: 'search_docs', kind: 'tool', state: 'done', startMs: 1200, durationMs: 900 },
          { id: '3', label: 'read_file', kind: 'tool', state: 'error', startMs: 1300, durationMs: 400, detail: 'ENOENT app/old.vue' },
          { id: '4', label: 'Write patch', kind: 'model', state: 'done', startMs: 2100, durationMs: 3300 },
          { id: '5', label: 'run_tests', kind: 'tool', state: 'running', startMs: 5400 },
        ]"
      />
    </div>

    <!-- Token Meter -->
    <div v-else-if="slug === 'token-meter'" style="width: 100%; max-width: 380px">
      <DxTokenMeterReka
        :input-tokens="182400"
        :cached-input-tokens="131000"
        :output-tokens="24600"
        :reasoning-tokens="9800"
        :cost-usd="0.84"
        :budget-usd="1"
        model="claude-sonnet-5-5"
      />
    </div>

    <!-- Eval Table -->
    <div v-else-if="slug === 'eval-table'" style="width: 100%; max-width: 480px">
      <DxEvalTableReka
        :threshold="0.8"
        :results="[
          { id: 'a', name: 'Tool selection', score: 0.94, baseline: 0.9 },
          { id: 'b', name: 'Answer grounding', score: 0.86, baseline: 0.88 },
          { id: 'c', name: 'Refuses unsafe deletes', score: 1, baseline: 1 },
          { id: 'd', name: 'Cost under budget', score: 0.71, baseline: 0.64 },
        ]"
      />
    </div>

    <!-- Agent Fleet -->
    <div v-else-if="slug === 'agent-fleet'" style="width: 100%; max-width: 420px">
      <DxAgentFleetReka
        :selected-id="demoFleetId"
        :agents="[
          { id: 'a1', name: 'Researcher', model: 'sonnet-5.5', status: 'running', task: 'Comparing 4 registry directories', progress: 0.6, lastSeen: '2s ago' },
          { id: 'a2', name: 'Builder', model: 'opus-5.5', status: 'waiting', task: 'Needs approval to push', lastSeen: '40s ago' },
          { id: 'a3', name: 'Verifier', model: 'haiku-5.5', status: 'failed', task: 'e2e: 2 specs failed', lastSeen: '3m ago' },
          { id: 'a4', name: 'Docs', model: 'haiku-5.5', status: 'done', task: 'Updated llms.txt', lastSeen: '6m ago' },
        ]"
        @select="demoFleetId = $event"
      />
    </div>

    <!-- Run Failure -->
    <div v-else-if="slug === 'run-failure'" style="width: 100%; max-width: 420px">
      <DxRunFailureReka
        step="deploy_preview"
        code="RATE_LIMITED"
        error="429 Too Many Requests from api.cloudflare.com. Retry after 30s."
        :attempt="demoAttempt"
        :retrying="demoRetrying"
        :history="[{ attempt: 1, error: '503 Service Unavailable', at: '14:02:11' }]"
        @retry="demoRetry"
      />
    </div>

    <!-- Context Window -->
    <div v-else-if="slug === 'context-window'" style="width: 100%; max-width: 400px">
      <DxContextWindowReka
        :segments="demoContextParts"
        :limit="200000"
        :reserved-output-tokens="16000"
        model="claude-opus-5-5"
        compactable
        @compact="demoCompact"
      />
    </div>

    <!-- Log Stream -->
    <div v-else-if="slug === 'log-stream'" style="width: 100%; max-width: 520px">
      <DxLogStreamReka :lines="demoLogs" :max-height="180" live />
    </div>

    <!-- Diff View -->
    <div v-else-if="slug === 'diff-view'" style="width: 100%; max-width: 520px">
      <DxDiffViewReka
        :patch="demoPatch"
        :reviewable="demoPatchState === 'open'"
        @accept="demoPatchState = 'accepted'"
        @reject="demoPatchState = 'rejected'"
      />
    </div>

    <!-- 50. Code Block -->
    <div v-else-if="slug === 'code-block'" style="width: 100%; max-width: 295px">
      <DxCodeBlock
        language="bash"
        filename="shadcn"
        code="npx shadcn@latest add https://ui.dxlab.cloud/r/button.json"
      />
    </div>

    <!-- 51. Data Table -->
    <div v-else-if="slug === 'data-table'" style="width: 100%; max-width: 560px">
      <DxDataTable
        :columns="[
          { key: 'route', label: 'Endpoint', sortable: true },
          { key: 'region', label: 'Region' },
          { key: 'req', label: 'Requests', align: 'right', sortable: true },
          { key: 'ms', label: 'p95', align: 'right', sortable: true },
        ]"
        :rows="[
          { route: '/r/button.json', region: 'SIN', req: '48,210', ms: '3ms' },
          { route: '/r/registry.json', region: 'FRA', req: '31,904', ms: '5ms' },
          { route: '/r/vue/card.json', region: 'IAD', req: '12,377', ms: '4ms' },
          { route: '/tokens', region: 'SIN', req: '9,842', ms: '11ms' },
        ]"
      />
    </div>

    <!-- 52. Command Palette -->
    <div v-else-if="slug === 'command-palette'">
      <DxButton variant="secondary" size="sm" @click="cmdOpen = true">
        <template #leading><UiIcon name="search" :size="13" /></template>
        Launch ⌘K Palette
      </DxButton>
    </div>

    <!-- 53. Notification Center -->
    <div
      v-else-if="slug === 'notification-center'"
      style="width: 100%; max-width: 290px; border: 1px solid var(--dx-line); border-radius: var(--dx-radius-md); background: var(--dx-paper); padding: 11px 13px"
    >
      <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 12px">
        <strong>Notifications</strong>
        <button
          type="button"
          style="color: var(--dx-accent-ink); font-size: 11.5px; font-weight: 600"
          @click="notifs = notifs.map((n) => ({ ...n, unread: false }))"
        >
          Mark read
        </button>
      </div>
      <div
        v-for="n in notifs.slice(0, 2)"
        :key="n.id"
        style="font-size: 11.8px; padding-block: 4px; display: flex; justify-content: space-between; gap: 8px"
      >
        <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap">
          <b v-if="n.unread" style="color: var(--dx-accent)">● </b>{{ n.title }}
        </span>
        <small style="color: var(--dx-muted); flex-shrink: 0">{{ n.time }}</small>
      </div>
    </div>

    <!-- 54. Auth Card -->
    <div
      v-else-if="slug === 'auth-card'"
      style="width: 100%; max-width: 280px; border: 1px solid var(--dx-line); border-radius: var(--dx-radius-md); background: var(--dx-paper); padding: 13px; display: flex; flex-direction: column; gap: 8px"
    >
      <strong style="font-size: 13.5px">Sign in to DXLAB</strong>
      <DxInput v-model="authEmail" placeholder="you@dxlab.cloud" />
      <DxButton variant="primary" size="sm" block>Send magic link</DxButton>
    </div>

    <!-- 55. Settings Panel -->
    <div
      v-else-if="slug === 'settings-panel'"
      style="width: 100%; max-width: 285px; border: 1px solid var(--dx-line); border-radius: var(--dx-radius-md); background: var(--dx-paper); padding: 12px; display: flex; flex-direction: column; gap: 8px"
    >
      <span style="font-size: 11px; font-weight: 660; color: var(--dx-accent-ink); text-transform: uppercase">
        Edge Secret
      </span>
      <div style="display: flex; justify-content: space-between; font-family: var(--dx-mono); font-size: 11.5px">
        <span>{{ secretRevealed ? "dx_live_98a4c210f19c" : "dx_live_••••••••f19c" }}</span>
        <button
          type="button"
          style="color: var(--dx-accent-ink); font-family: inherit; font-weight: 650"
          @click="secretRevealed = !secretRevealed"
        >
          {{ secretRevealed ? "Hide" : "Reveal" }}
        </button>
      </div>
    </div>

    <!-- ================= LAYOUTS & APP SHELLS (5) ================= -->
    <!-- 56. App Shell -->
    <div v-else-if="slug === 'app-shell'" style="width: 100%">
      <DxAppShell contained :surface="shellSurface">
        <template #header>
          <DxTopbar :sticky="false" nav-label="Shell preview navigation">
            <template #brand>
              <span class="dx-docs-brand" style="font-size: 14px">
                <strong>DXLAB</strong>
                <span class="dx-docs-brand-sep">/</span>
                <span class="dx-docs-brand-sub" style="font-size: 12px">Cloud</span>
              </span>
            </template>
            <template #nav>
              <button
                v-for="tab in [
                  { k: 'docs', label: 'Overview' },
                  { k: 'workers', label: 'Workers' },
                  { k: 'logs', label: 'Logs' },
                ]"
                :key="tab.k"
                type="button"
                style="background: transparent; border: 0; font: inherit; cursor: pointer; padding-block: 2px"
                :style="{
                  color: shellTopTab === tab.k ? 'var(--dx-accent-ink)' : 'var(--dx-muted)',
                  fontWeight: shellTopTab === tab.k ? 600 : 400,
                }"
                @click="shellTopTab = tab.k"
              >
                {{ tab.label }}
              </button>
            </template>
            <template #actions>
              <DxBadge tone="accent" dot>Live</DxBadge>
            </template>
          </DxTopbar>
        </template>

        <template #sidebar>
          <DxSidebar
            :groups="shellSidebarGroups.slice(0, 1)"
            label="Shell preview sidebar"
            @select="shellNav = $event"
          />
        </template>

        <DxPageHeader
          :title="shellNav === 'deployments' ? 'Edge Deployments' : shellNav === 'keys' ? 'Workspace API Keys' : 'Worker Overview'"
          :description="
            shellNav === 'deployments'
              ? 'Zero-downtime rollouts across 310+ edge locations.'
              : shellNav === 'keys'
                ? 'Scoped runtime tokens with automatic 90-day rotation.'
                : 'Real-time request telemetry and registry health.'
          "
          :crumbs="[{ label: 'Console' }, { label: shellNav }]"
        />
        <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
          <DxMetricCard label="Requests / 24h" value="1.42M" delta="+18%" trend="up" caption="" />
          <DxMetricCard label="Edge p99" value="4.2ms" delta="-12%" trend="up" caption="" />
        </div>

        <template v-if="mode === 'stage'" #aside>
          <div class="dx-rail-title">Status</div>
          <div style="display: flex; flex-direction: column; gap: 6px; font-size: 12px; color: var(--dx-muted)">
            <span>Active view: <strong style="color: var(--dx-ink)">{{ shellNav }}</strong></span>
            <span>Tab: <strong style="color: var(--dx-ink)">{{ shellTopTab }}</strong></span>
          </div>
        </template>

        <template #footer>
          <span><strong>DXLAB Shell</strong> · 3-column grid</span>
          <span>MIT</span>
        </template>
      </DxAppShell>
    </div>

    <!-- 57. Topbar -->
    <div
      v-else-if="slug === 'topbar'"
      style="width: 100%; border: 1px solid var(--dx-line); border-radius: var(--dx-radius-md); overflow: hidden; background: var(--dx-paper)"
    >
      <DxTopbar :sticky="false" nav-label="Topbar preview navigation">
        <template #brand>
          <span class="dx-docs-brand" style="font-size: 15px">
            <strong>DXLAB</strong>
            <span class="dx-docs-brand-sep">/</span>
            <span class="dx-docs-brand-sub" style="font-size: 13px">UI</span>
          </span>
        </template>
        <template #nav>
          <button
            v-for="tab in [
              { k: 'docs', label: 'Overview' },
              { k: 'primitives', label: 'Components' },
              { k: 'tokens', label: 'Tokens' },
            ]"
            :key="tab.k"
            type="button"
            style="background: transparent; border: 0; font: inherit; cursor: pointer; padding-block: 4px"
            :style="{
              color: shellTopTab === tab.k ? 'var(--dx-accent-ink)' : 'var(--dx-muted)',
              fontWeight: shellTopTab === tab.k ? 600 : 400,
            }"
            @click="shellTopTab = tab.k"
          >
            {{ tab.label }}
          </button>
        </template>
        <template #actions>
          <DxKbd v-if="mode === 'stage'" :keys="['⌘', 'K']" />
          <DxButton variant="primary" size="sm">Deploy</DxButton>
        </template>
      </DxTopbar>
    </div>

    <!-- 58. Sidebar -->
    <div
      v-else-if="slug === 'sidebar'"
      style="width: 100%; max-width: 440px; display: grid; grid-template-columns: 200px minmax(0, 1fr); gap: 14px; border: 1px solid var(--dx-line); border-radius: var(--dx-radius-md); background: var(--dx-paper); padding: 14px; text-align: left"
    >
      <DxSidebar :groups="shellSidebarGroups" label="Demo workspace rail" @select="shellNav = $event" />
      <div style="border-left: 1px solid var(--dx-line); padding-left: 14px; display: flex; flex-direction: column; justify-content: space-between; gap: 8px">
        <div>
          <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--dx-accent-ink); font-weight: 640">
            Selected route
          </span>
          <strong style="display: block; font-size: 14px; margin-top: 2px">{{ shellNav }}</strong>
        </div>
        <DxBadge tone="neutral" mono>/console/{{ shellNav }}</DxBadge>
      </div>
    </div>

    <!-- 59. Page Header -->
    <div
      v-else-if="slug === 'page-header'"
      style="width: 100%; border: 1px solid var(--dx-line); border-radius: var(--dx-radius-md); background: var(--dx-paper); padding: 16px"
    >
      <DxPageHeader
        eyebrow="Workspace · Production"
        title="Edge Routing & KV"
        description="Bind subdomains and inspect worker cache rules with zero-downtime deploys."
        :crumbs="[{ label: 'Docs' }, { label: 'Shells' }, { label: 'Page Header' }]"
        :rule="mode === 'stage'"
      >
        <template #actions>
          <DxButton variant="secondary" size="sm">Export</DxButton>
          <DxButton variant="primary" size="sm">Publish</DxButton>
        </template>
      </DxPageHeader>
    </div>

    <!-- 60. Page Layout -->
    <div
      v-else-if="slug === 'page-layout'"
      style="width: 100%; border: 1px solid var(--dx-line); border-radius: var(--dx-radius-md); background: var(--dx-paper); padding: 14px"
    >
      <DxPageLayout :width="layoutWidth" :sticky-aside="false">
        <template #header>
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; border-bottom: 1px solid var(--dx-line); padding-bottom: 10px">
            <strong style="font-size: 14px">Workspace Quota</strong>
            <div style="display: flex; align-items: center; gap: 8px">
              <DxTabs
                v-if="mode === 'stage'"
                v-model="layoutWidth"
                inline
                size="sm"
                aria-label="Page layout width"
                :items="[
                  { value: 'narrow', label: 'Narrow' },
                  { value: 'default', label: 'Default' },
                  { value: 'wide', label: 'Wide' },
                ]"
              />
              <DxSwitch v-model="layoutAside" size="sm" label="Aside" />
            </div>
          </div>
        </template>

        <DxCard title="Monthly Build Minutes" description="Distributed across Workers & static assets.">
          <DxProgress label="740 / 1,000 mins" :value="74" />
        </DxCard>

        <template v-if="layoutAside" #aside>
          <DxCallout tone="tip" title="Aside rail" description="Sticks on scroll in full-page views." />
        </template>

        <template #footer>
          <small style="color: var(--dx-muted)">Width: <code>{{ layoutWidth }}</code> · Aside: <code>{{ layoutAside ? 'visible' : 'hidden' }}</code></small>
        </template>
      </DxPageLayout>
    </div>

    <!-- ================= FULL-PAGE TEMPLATES (4) ================= -->
    <!-- 61. AI Workspace Template -->
    <DxAppShell
      v-else-if="slug === 'template-ai-workspace'"
      contained
      :surface="shellSurface"
    >
      <template v-if="mode === 'stage'" #header>
        <DxTopbar :sticky="false" nav-label="AI Workspace navigation">
          <template #brand>
            <strong style="font-size: 13px">dxlab-cloud · IDE</strong>
          </template>
          <template #actions>
            <DxBadge tone="accent" dot pulse>Swarm active</DxBadge>
          </template>
        </DxTopbar>
      </template>
      <template v-if="mode === 'stage'" #sidebar>
        <div class="dx-tree">
          <div class="dx-tree-row is-active">app/layouts/ui.vue</div>
          <div class="dx-tree-row">server/routes/r/</div>
          <div class="dx-tree-row">wrangler.jsonc</div>
        </div>
      </template>
      <div style="display: flex; flex-direction: column; gap: 8px">
        <DxAgentTrace
          title="Swarm Coordinator"
          elapsed="1.4s"
          :steps="[
            { label: 'Mount ui.dxlab.cloud shell', status: 'done' },
            { label: 'Serve 66 Shadcn JSON files', status: 'running' },
          ]"
        />
        <DxAgentComposer v-if="mode === 'stage'" v-model="demoPrompt" />
      </div>
    </DxAppShell>

    <!-- 62. Analytics Dashboard Template -->
    <DxAppShell
      v-else-if="slug === 'template-analytics'"
      contained
      :surface="shellSurface"
    >
      <template v-if="mode === 'stage'" #header>
        <DxTopbar :sticky="false" nav-label="Telemetry navigation">
          <template #brand>
            <strong style="font-size: 13px">Edge Telemetry</strong>
          </template>
          <template #actions>
            <DxBadge tone="success" dot>Healthy</DxBadge>
          </template>
        </DxTopbar>
      </template>
      <div style="width: 100%; display: flex; flex-direction: column; gap: 10px">
        <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
          <DxMetricCard label="Registry Pulls" value="38.9k" delta="+41%" trend="up" caption="" />
          <DxMetricCard label="Edge p99" value="11ms" delta="-24%" trend="up" caption="" />
        </div>
        <DxChartCard
          v-if="mode === 'stage'"
          title="Daily CLI Installs"
          unit="installs"
        />
      </div>
    </DxAppShell>

    <!-- 63. Billing Portal Template -->
    <div
      v-else-if="slug === 'template-billing'"
      style="width: 100%; max-width: 440px"
    >
      <DxCard
        kicker="Active Subscription"
        title="DXLAB Pro · $24/mo"
        footer="Renews Jan 1, 2027"
      >
        <DxProgress label="Monthly Swarm Tokens (3.4M / 5M)" :value="68" />
      </DxCard>
    </div>

    <!-- 64. Organization Settings Template -->
    <div
      v-else-if="slug === 'template-settings'"
      style="width: 100%; max-width: 440px"
    >
      <DxCard kicker="Organization" title="Registry & Hostname Security">
        <div style="display: flex; flex-direction: column; gap: 10px">
          <DxInput v-model="demoInput" label="Registry Host" prefix="https://" mono />
          <DxSwitch v-model="demoSwitch" label="Require signed registry manifests" />
        </div>
      </DxCard>
    </div>

    <!-- Toggle -->
    <div v-else-if="slug === 'toggle'" style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap">
      <DxToggleReka v-model:pressed="demoBold" aria-label="Bold"><strong>B</strong></DxToggleReka>
      <DxToggleReka v-model:pressed="demoItalic" variant="outline" aria-label="Italic"><em>I</em></DxToggleReka>
      <DxToggleReka size="sm">Mute alerts</DxToggleReka>
      <DxToggleReka disabled>Disabled</DxToggleReka>
    </div>

    <!-- Toggle Group -->
    <div v-else-if="slug === 'toggle-group'" style="display: flex; flex-direction: column; gap: 14px; align-items: flex-start">
      <DxToggleGroupReka
        v-model="demoAlign"
        aria-label="Text alignment"
        variant="outline"
        :items="[{ value: 'left', label: 'Left' }, { value: 'center', label: 'Center' }, { value: 'right', label: 'Right' }]"
      />
      <DxToggleGroupReka
        v-model="demoFormats"
        type="multiple"
        aria-label="Formatting"
        :items="[{ value: 'bold', label: 'Bold' }, { value: 'italic', label: 'Italic' }, { value: 'underline', label: 'Underline', disabled: true }]"
      />
    </div>

    <!-- Spinner -->
    <div v-else-if="slug === 'spinner'" style="display: flex; align-items: center; gap: 18px; color: var(--dx-accent-ink)">
      <DxSpinnerReka size="sm" />
      <DxSpinnerReka />
      <DxSpinnerReka size="lg" label="Deploying to edge" />
      <span style="display: inline-flex; align-items: center; gap: 8px; color: var(--dx-muted); font-size: 13px">
        <DxSpinnerReka size="sm" label="Syncing registry" /> Syncing registry…
      </span>
    </div>

    <!-- Empty -->
    <div v-else-if="slug === 'empty'" style="width: 100%; max-width: 440px">
      <DxEmptyReka title="No deployments yet" description="Push to main or run a preview build to see it here." variant="dashed">
        <template #icon>
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M3 7h18v12H3zM3 7l3-3h6l2 3" /></svg>
        </template>
        <DxButton size="sm">New deployment</DxButton>
      </DxEmptyReka>
    </div>

    <!-- Item -->
    <div v-else-if="slug === 'item'" style="width: 100%; max-width: 440px; display: flex; flex-direction: column; gap: 8px">
      <DxItemReka title="Cloudflare Workers" description="Deploys on every push to main" variant="outline">
        <template #media><DxAvatarReka name="Cloudflare Workers" size="sm" /></template>
        <template #actions><DxButton size="sm" variant="secondary">Configure</DxButton></template>
      </DxItemReka>
      <DxItemReka title="Registry docs" description="ui.dxlab.cloud/cli" variant="muted" href="#item-demo" />
    </div>

    <!-- Calendar -->
    <div v-else-if="slug === 'calendar'">
      <DxCalendarReka v-model="demoDate" min="2026-12-01" :week-starts-on="1" aria-label="Release date" />
    </div>

    <!-- Native Select -->
    <div v-else-if="slug === 'native-select'" style="width: 100%; max-width: 300px">
      <DxNativeSelectReka
        v-model="demoEdgeRegion"
        aria-label="Edge region"
        placeholder="Choose a region"
        :options="[
          { value: 'mnl', label: 'Manila' },
          { label: 'Europe', options: [{ value: 'fra', label: 'Frankfurt' }, { value: 'ams', label: 'Amsterdam' }] },
        ]"
      />
    </div>

    <!-- Carousel -->
    <div v-else-if="slug === 'carousel'" style="width: 100%; max-width: 480px">
      <DxCarouselReka v-model:index="demoSlide" aria-label="Release highlights" :slides-per-view="2" show-dots>
        <div
          v-for="n in 5"
          :key="n"
          style="display: flex; align-items: center; justify-content: center; height: 120px; border: 1px solid var(--dx-line); border-radius: 10px; background: var(--dx-wash); color: var(--dx-ink); font-weight: 600"
        >
          Release {{ n }}
        </div>
      </DxCarouselReka>
    </div>
  </div>
</template>
