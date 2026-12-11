import { getComponentIcon } from "./icons.ts";
import { sourcesFor } from "./sources.ts";
import type { UiComponentEntry, UiPropSpec } from "./types.ts";

interface BlockSeed {
  slug: string;
  tag: string;
  fileName?: string;
  title: string;
  seoTitle: string;
  pillar: "Blocks" | "Templates" | "Primitives";
  category:
    | "Agentic AI & Blocks"
    | "Layouts & App Shells"
    | "Page Templates"
    | "Data Display & Feedback";
  summary: string;
  description: string;
  variantsCount: number;
  a11yNotes: string[];
  props: UiPropSpec[];
  defaultUsage: string;
}

const seeds: BlockSeed[] = [
  // ================= AGENTIC AI & DASHBOARD BLOCKS (10) =================
  {
    slug: "agent-composer",
    tag: "DxAgentComposer",
    fileName: "app/components/dx/AgentComposer.vue",
    title: "AI Prompt Composer",
    seoTitle: "DxAgentComposer — AI Chat & Context Input Box",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "Agent prompt composer with pinned context file chips, model badge, and ⌘+Enter submit.",
    description:
      "BoardUI-style AI prompt composer featuring attached repository context chips, model switcher pill, keyboard shortcut hint, and async run state.",
    variantsCount: 2,
    a11yNotes: ["Supports Cmd+Enter / Ctrl+Enter keyboard submit and labeled prompt textarea."],
    props: [
      { name: "v-model", type: "string", defaultValue: "required", description: "Prompt text (React: value / onChange)." },
      { name: "modelName", type: "string", defaultValue: "'Claude Sonnet'", description: "Active model label." },
      { name: "contextChips", type: "string[]", defaultValue: "[]", description: "Pinned files." },
      { name: "placeholder / ariaLabel", type: "string", defaultValue: "'Ask the agent…' / 'Prompt'", description: "Textarea hint and accessible name (React: aria-label)." },
      { name: "@submit", type: "(prompt: string) => void", defaultValue: "—", description: "Run button or ⌘/Ctrl+Enter (React: onSubmit)." },
    ],
    defaultUsage: `<DxAgentComposer v-model="prompt" model-name="Claude Sonnet" :context-chips="['AGENTS.md']" />`,
  },
  {
    slug: "agent-thinking",
    tag: "DxAgentThinking",
    title: "Agent Thinking Indicator",
    seoTitle: "DxAgentThinking — Dot Wave & Reasoning Loader",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "Animated agent reasoning pill with Signal Orange 3-dot wave, token counter, and step status.",
    description:
      "BoardUI-inspired agent thinking indicator rendering smooth staggered Signal Orange dot waves and live reasoning status for streaming LLM UIs.",
    variantsCount: 3,
    a11yNotes: ["Respects reduced motion and exposes polite status role for screen readers."],
    props: [
      { name: "label", type: "string", defaultValue: "'Synthesizing schema...'", description: "Active reasoning verb." },
      { name: "tokens", type: "string", defaultValue: "'412 tok'", description: "Optional token counter." },
    ],
    defaultUsage: `<DxAgentThinking label="Inspecting Cloudflare bindings..." tokens="380 tok" />`,
  },
  {
    slug: "agent-trace",
    tag: "DxAgentTrace",
    fileName: "app/components/dx/AgentTrace.vue",
    title: "Agent Execution Trace",
    seoTitle: "DxAgentTrace — Tool Call & Step Timeline",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "Ordered tool-call timeline displaying completed, pulsing active, and queued agent steps.",
    description:
      "Observability block for AI coding agents displaying sequential tool invocations, file mutations, elapsed latency, and completion checkmarks.",
    variantsCount: 3,
    a11yNotes: ["Renders an ordered <ol> step list inside a labeled section landmark."],
    props: [
      { name: "title / elapsed", type: "string", defaultValue: "'Agent execution trace' / —", description: "Run title and duration; the duration badge shows only when set." },
      { name: "steps", type: "{ label: string; detail?: string; status: 'done' | 'running' | 'pending' }[]", defaultValue: "3 steps", description: "Step timeline." },
    ],
    defaultUsage: `<DxAgentTrace title="Verification run" elapsed="1.4s" :steps="steps" />`,
  },
  {
    slug: "multi-agent-panel",
    tag: "DxMultiAgentPanel",
    title: "Multi-Agent Swarm Board",
    seoTitle: "DxMultiAgentPanel — Parallel Agent Roster",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "Coordinator + parallel subagent status board tracking live roles, models, and branch locks.",
    description:
      "Multi-agent orchestration card showing parallel Researcher, UI Builder, and Test Verifier workers with live status dots and task assignments.",
    variantsCount: 2,
    a11yNotes: ["Lists each agent's role, model, and live state clearly without relying solely on color dots."],
    props: [
      { name: "agents", type: "{ role: string; model: string; task: string; state: 'working' | 'done' }[]", defaultValue: "3 agents", description: "Parallel swarm workers." },
    ],
    defaultUsage: `<DxMultiAgentPanel :agents="swarmWorkers" />`,
  },
  {
    slug: "code-block",
    tag: "DxCodeBlock",
    fileName: "app/components/dx/CodeBlock.vue",
    title: "Code & Terminal Surface",
    seoTitle: "DxCodeBlock — Dark Syntax & CLI Copy Surface",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "High-contrast #181412 code viewer with Signal language pill, filename header, and copy feedback.",
    description:
      "Developer terminal and source code block featuring Signal Orange language badge, file path header, horizontal scroll safety, and instant clipboard copy.",
    variantsCount: 2,
    a11yNotes: ["Provides keyboard-focusable Copy button with visual state change."],
    props: [
      { name: "code", type: "string", defaultValue: "required", description: "Source snippet." },
      { name: "language / filename", type: "string", defaultValue: "'vue' / ''", description: "Header metadata." },
    ],
    defaultUsage: `<DxCodeBlock language="bash" filename="terminal" code="npx shadcn@latest add https://ui.dxlab.cloud/r/button.json" />`,
  },
  {
    slug: "data-table",
    tag: "DxDataTable",
    fileName: "app/components/dx/DataTable.vue",
    title: "Data Table",
    seoTitle: "DxDataTable — Sortable Dashboard Data Table",
    pillar: "Primitives",
    category: "Data Display & Feedback",
    summary: "Architectural data table with natural column sorting, custom cell slots, and tabular numbers.",
    description:
      "Production dashboard data table with single-click natural sorting, right-aligned monospace metrics, custom badge cells, and warm hover rows.",
    variantsCount: 2,
    a11yNotes: ["Semantic <table>, <thead>, <th>, and <tbody> markup for full assistive table traversal."],
    props: [
      { name: "columns", type: "{ key: string; label: string; align?: 'left' | 'right'; sortable?: boolean }[]", defaultValue: "required", description: "Column schema." },
      { name: "rows", type: "Record<string, string | number>[]", defaultValue: "required", description: "Data records." },
    ],
    defaultUsage: `<DxDataTable :columns="cols" :rows="rows" />`,
  },
  {
    slug: "command-palette",
    tag: "DxCommandPalette",
    title: "Command Palette (⌘K)",
    seoTitle: "DxCommandPalette — Instant Fuzzy Action Launcher",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "Keyboard-first ⌘K fuzzy search launcher for routes, components, and agent workflows.",
    description:
      "Fast command launcher modal filtering actions in real time with ArrowUp/ArrowDown selection, Enter execution, and shortcut keycaps.",
    variantsCount: 2,
    a11yNotes: ["Auto-focuses search input and exposes ARIA listbox option selection."],
    props: [
      { name: "items", type: "{ label: string; hint: string; tag?: string }[]", defaultValue: "required", description: "Searchable commands." },
    ],
    defaultUsage: `<DxCommandPalette v-model="open" :items="commands" />`,
  },
  {
    slug: "notification-center",
    tag: "DxNotificationCenter",
    title: "Notification Center",
    seoTitle: "DxNotificationCenter — Activity & Alert Feed",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "Feed of deploys, alerts and agent completions with unread dots and mark-all-read.",
    description:
      "Notification feed card with unread indicators, monospace timestamps and a mark-all-read action that disables itself once everything is read.",
    variantsCount: 2,
    a11yNotes: ["Rows are a list; unread rows carry visually hidden 'Unread:' text so the state is not colour-only."],
    props: [
      { name: "items", type: "DxNotification[]", defaultValue: "required", description: "Feed entries: { id, title, time, unread }." },
      { name: "title", type: "string", defaultValue: "'Notifications'", description: "Card heading." },
      { name: "@markAllRead", type: "() => void", defaultValue: "—", description: "Fires after mark-all-read (React: onMarkAllRead)." },
    ],
    defaultUsage: `<DxNotificationCenter :items="notifications" />`,
  },
  {
    slug: "auth-card",
    tag: "DxAuthCard",
    title: "Authentication & Passkey Card",
    seoTitle: "DxAuthCard — OAuth, Passkey & Magic Link Sign-In",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "Sign-in card with an OAuth provider button and a magic-link email form.",
    description:
      "Sign-in card built from DxCard, DxButton and DxInput: one provider button and a required work-email field that submits a magic link.",
    variantsCount: 2,
    a11yNotes: ["Labelled, required email input inside a native form, so Enter submits and the browser validates the address."],
    props: [
      { name: "heading / kicker", type: "string", defaultValue: "'Sign in' / 'Workspace access'", description: "Card title and eyebrow." },
      { name: "providerLabel", type: "string", defaultValue: "'Continue with GitHub'", description: "Provider button text; empty hides the button." },
      { name: "submitLabel", type: "string", defaultValue: "'Send magic link'", description: "Submit button text." },
      { name: "@submit / @provider", type: "(email) => void / () => void", defaultValue: "—", description: "Form submit and provider click (React: onSubmit / onProvider)." },
    ],
    defaultUsage: `<DxAuthCard heading="Sign in to Acme" @submit="sendLink" />`,
  },
  {
    slug: "settings-panel",
    tag: "DxSettingsPanel",
    title: "API Keys & Security Panel",
    seoTitle: "DxSettingsPanel — Scoped Secret Key Manager",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "Workspace secret manager with masked token reveal, one-click copy, and rotation trigger.",
    description:
      "Developer settings block for managing scoped API tokens, webhook signing secrets, and zero-retention privacy toggles.",
    variantsCount: 2,
    a11yNotes: ["Prevents accidental token exposure on screen share until Reveal is explicitly toggled."],
    props: [
      { name: "keyPrefix", type: "string", defaultValue: "'dx_live_98a4...f19c'", description: "Masked API key display." },
    ],
    defaultUsage: `<DxSettingsPanel key-prefix="dx_live_98a4...f19c" />`,
  },

  // ================= LAYOUTS & APP SHELLS (5) =================
  {
    slug: "app-shell",
    tag: "DxAppShell",
    fileName: "app/components/dx/AppShell.vue",
    title: "App Shell",
    seoTitle: "DxAppShell — 3-Column Documentation & SaaS App Shell",
    pillar: "Templates",
    category: "Layouts & App Shells",
    summary: "Responsive 3-column application shell with sticky topbar, collapsible sidebar, aside rail, and footer.",
    description:
      "Architectural 3-column application shell pairing a sticky DxTopbar header slot, responsive DxSidebar drawer, main content landmark, right context rail, and footer.",
    variantsCount: 3,
    a11yNotes: [
      "Includes a skip-to-content link, semantic <aside> landmarks, and <main> target ID.",
      "Supports bounded contained mode for embedded documentation previews.",
    ],
    props: [
      { name: "surface", type: "'paper' | 'wash' | 'dark'", defaultValue: "'paper'", description: "Surface theme attribute." },
      { name: "contained", type: "boolean", defaultValue: "false", description: "Render inside a bounded card frame." },
      { name: "sidebarOpen", type: "boolean", defaultValue: "false", description: "Toggles mobile sidebar drawer." },
      { name: "mainId", type: "string", defaultValue: "'main'", description: "Skip-link target ID on <main>." },
    ],
    defaultUsage: `<DxAppShell surface="paper" :sidebar-open="mobileOpen">
  <template #header><DxTopbar /></template>
  <template #sidebar><DxSidebar :groups="navGroups" /></template>
  <slot />
</DxAppShell>`,
  },
  {
    slug: "topbar",
    tag: "DxTopbar",
    fileName: "app/components/dx/Topbar.vue",
    title: "Topbar",
    seoTitle: "DxTopbar — Sticky Application Header & Navigation",
    pillar: "Templates",
    category: "Layouts & App Shells",
    summary: "Sticky frosted header with leading burger slot, brand lockup, horizontal nav, and action bar.",
    description:
      "Sticky application topbar featuring translucent backdrop blur, a 1px architectural bottom border, brand lockup, horizontal navigation links, and right-aligned utility actions.",
    variantsCount: 2,
    a11yNotes: ["Wraps primary section links in a labeled <nav> landmark inside <header>."],
    props: [
      { name: "navLabel", type: "string", defaultValue: "'Sections'", description: "Accessible label for the top navigation." },
      { name: "sticky", type: "boolean", defaultValue: "true", description: "Pin header to the top of the viewport." },
    ],
    defaultUsage: `<DxTopbar nav-label="Workspace navigation">
  <template #brand><strong>DXLAB</strong></template>
  <template #nav><a href="#overview" class="is-active">Overview</a></template>
  <template #actions><DxButton size="sm" variant="primary">Deploy</DxButton></template>
</DxTopbar>`,
  },
  {
    slug: "sidebar",
    tag: "DxSidebar",
    fileName: "app/components/dx/Sidebar.vue",
    title: "Sidebar",
    seoTitle: "DxSidebar — Grouped Navigation Rail",
    pillar: "Templates",
    category: "Layouts & App Shells",
    summary: "Grouped vertical navigation rail with item counts, hairline indicator, and route or button items.",
    description:
      "Vertical documentation and app navigation tree rendering grouped sections with optional item counters and Signal Orange active border indicators.",
    variantsCount: 2,
    a11yNotes: ["Marks active button items with aria-current=\"page\" inside a labeled <nav>."],
    props: [
      { name: "groups", type: "DxSidebarGroup[]", defaultValue: "required", description: "Grouped navigation sections and items." },
      { name: "label", type: "string", defaultValue: "'Sidebar'", description: "Accessible label for the navigation landmark." },
    ],
    defaultUsage: `<DxSidebar :groups="[{ title: 'Workspace', count: 2, items: [{ key: 'overview', label: 'Overview', active: true }] }]" />`,
  },
  {
    slug: "page-header",
    tag: "DxPageHeader",
    fileName: "app/components/dx/PageHeader.vue",
    title: "Page Header",
    seoTitle: "DxPageHeader — Breadcrumbs, Title & Page Actions",
    pillar: "Templates",
    category: "Layouts & App Shells",
    summary: "Editorial page header combining breadcrumb trail, eyebrow, display title, lead copy, and action slot.",
    description:
      "Standardized top-of-page header pairing breadcrumb navigation, optional eyebrow label, tight Plus Jakarta Sans headline, lead summary, right-aligned action buttons, and a 1px hairline rule.",
    variantsCount: 2,
    a11yNotes: ["Renders breadcrumbs in a <nav aria-label=\"Breadcrumb\"> with aria-current=\"page\" on the final crumb."],
    props: [
      { name: "title", type: "string", defaultValue: "required", description: "Main <h1> page heading." },
      { name: "eyebrow", type: "string", defaultValue: "''", description: "Optional uppercase kicker above the heading." },
      { name: "description", type: "string", defaultValue: "''", description: "Supporting lead paragraph." },
      { name: "crumbs", type: "DxCrumb[]", defaultValue: "[]", description: "Breadcrumb path items." },
      { name: "rule", type: "boolean", defaultValue: "true", description: "Render bottom hairline divider." },
    ],
    defaultUsage: `<DxPageHeader title="Edge Workers" description="Manage routes and KV bindings." :crumbs="[{ label: 'Console', to: '/' }, { label: 'Workers' }]" />`,
  },
  {
    slug: "page-layout",
    tag: "DxPageLayout",
    fileName: "app/components/dx/PageLayout.vue",
    title: "Page Layout",
    seoTitle: "DxPageLayout — Constrained Content & Sticky Aside Grid",
    pillar: "Templates",
    category: "Layouts & App Shells",
    summary: "Page container managing narrow/default/wide reading widths, header/footer slots, and a sticky aside column.",
    description:
      "Composable page-level container structuring a #header slot, single-column or 2-column body with an optional sticky #aside rail, and a hairline-separated #footer region.",
    variantsCount: 3,
    a11yNotes: ["Uses <header>, <aside>, and <footer> landmarks around main page sections."],
    props: [
      { name: "width", type: "'narrow' | 'default' | 'wide'", defaultValue: "'default'", description: "Max-width reading container." },
      { name: "stickyAside", type: "boolean", defaultValue: "true", description: "Keep aside column sticky while scrolling." },
    ],
    defaultUsage: `<DxPageLayout width="default">
  <template #header><DxPageHeader title="API Keys" description="Rotate workspace credentials." /></template>
  <DxCard title="Active Token" />
  <template #aside><DxCallout tone="tip" title="Zero-trust" description="Keys expire in 90d." /></template>
</DxPageLayout>`,
  },

  // ================= FULL-PAGE APPLICATION TEMPLATES (4) =================
  {
    slug: "template-ai-workspace",
    tag: "DxAiWorkspaceTemplate",
    title: "Multi-Agent AI Workspace",
    seoTitle: "AI Coding Workspace — Full-Page App Template",
    pillar: "Templates",
    category: "Page Templates",
    summary: "Complete multi-agent IDE layout combining file tree, agent trace, diff viewer, and prompt composer.",
    description:
      "Full-page BoardUI-style agentic coding workspace template composing DxTreeView, DxAgentTrace, DxCodeBlock, and DxAgentComposer in a split shell.",
    variantsCount: 2,
    a11yNotes: ["Separates file explorer, conversation log, and prompt composer into distinct landmarks."],
    props: [
      { name: "projectName", type: "string", defaultValue: "'dxlab-cloud'", description: "Active workspace repository name." },
    ],
    defaultUsage: `<DxAiWorkspaceTemplate project-name="dxlab-cloud" />`,
  },
  {
    slug: "template-analytics",
    tag: "DxAnalyticsTemplate",
    title: "Edge & Revenue Dashboard",
    seoTitle: "Analytics Dashboard — Full-Page App Template",
    pillar: "Templates",
    category: "Page Templates",
    summary: "Executive & telemetry dashboard composing KPI sparklines, Area Revenue chart, and top routes table.",
    description:
      "Complete SaaS and Cloudflare Worker telemetry dashboard template combining DxMetricCard KPIs, DxAreaChart, DxBarList, and DxSegmented filters.",
    variantsCount: 2,
    a11yNotes: ["Structured heading hierarchy from h2 dashboard title down to h3 metric cards."],
    props: [
      { name: "period", type: "'24h' | '7d' | '30d'", defaultValue: "'30d'", description: "Default telemetry window." },
    ],
    defaultUsage: `<DxAnalyticsTemplate period="30d" />`,
  },
  {
    slug: "template-billing",
    tag: "DxBillingTemplate",
    title: "Usage, Quotas & Billing Portal",
    seoTitle: "SaaS Billing & Quota — Full-Page App Template",
    pillar: "Templates",
    category: "Page Templates",
    summary: "Self-serve billing portal combining Plan Radio Cards, Segmented Token Quotas, and Invoice Grid.",
    description:
      "Complete SaaS usage and subscription template combining tier selection cards, stacked token consumption meters, and downloadable invoice rows.",
    variantsCount: 2,
    a11yNotes: ["Uses accessible radio cards for plan selection and semantic table for invoice history."],
    props: [
      { name: "currentPlan", type: "string", defaultValue: "'pro'", description: "Selected billing tier." },
    ],
    defaultUsage: `<DxBillingTemplate current-plan="pro" />`,
  },
  {
    slug: "template-settings",
    tag: "DxOrgSettingsTemplate",
    title: "Organization & Security Settings",
    seoTitle: "Developer Settings — Full-Page App Template",
    pillar: "Templates",
    category: "Page Templates",
    summary: "Multi-tab workspace settings view with domain allowlists, webhook inputs, and API token controls.",
    description:
      "Full-page organization configuration template composing DxTabs, DxInput affixes, DxTokenInput allowlists, DxSwitch security flags, and danger callouts.",
    variantsCount: 2,
    a11yNotes: ["Groups form controls logically with explicit labels and confirmation callouts."],
    props: [
      { name: "orgSlug", type: "string", defaultValue: "'dxlab'", description: "Organization slug." },
    ],
    defaultUsage: `<DxOrgSettingsTemplate org-slug="dxlab" />`,
  },
];

export const blockAndTemplateComponents: UiComponentEntry[] = seeds.map((s) => ({
  ...s,
  ...sourcesFor(s.slug),
  icon: getComponentIcon(s.slug),
  fileName: s.fileName ?? `app/components/dx/${s.tag.replace(/^Dx/, "")}.vue`,
  reactFileName: `components/ui/${s.slug}.tsx`,
}));
