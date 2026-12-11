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
    slug: "tool-approval",
    tag: "DxToolApproval",
    title: "Tool Call Approval",
    seoTitle: "DxToolApproval — Human-in-the-Loop Tool Approval",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "Pause an agent before a risky tool call: show the tool and its input, then approve or deny.",
    description:
      "Human-in-the-loop card for agent tool calls. It takes a Vercel AI SDK tool part as-is (toolCallId, toolName, state, input), shows the input as JSON, and reports the person's answer so you can send it back to the agent.",
    variantsCount: 3,
    a11yNotes: [
      "A labelled section; the status badge spells out the state in text, not only colour.",
      "The JSON input is a focusable, labelled scroll region so keyboard users can read long payloads.",
      "Approve and Deny are real buttons, shown only while an answer is needed (approval-requested, or input-available with approveOnInput).",
    ],
    props: [
      { name: "toolCall", type: "DxToolCall", defaultValue: "required", description: "An AI SDK tool part: { toolCallId, toolName, state, input?, output?, errorText? }." },
      { name: "title / description", type: "string", defaultValue: "'Approval needed' / ''", description: "Heading and what the call will change." },
      { name: "approveLabel / denyLabel", type: "string", defaultValue: "'Approve' / 'Deny'", description: "Button text." },
      { name: "approveOnInput", type: "boolean", defaultValue: "false", description: "Also ask in input-available, for AI SDK v5-style tools that wait for your app to supply the result." },
      { name: "@respond", type: "({ toolCallId, approved }) => void", defaultValue: "—", description: "The person's answer (React: onRespond)." },
    ],
    defaultUsage: `<DxToolApproval :tool-call="part" description="Deletes 3 preview deployments." @respond="answer" />`,
  },
  {
    slug: "run-timeline",
    tag: "DxRunTimeline",
    title: "Agent Run Timeline",
    seoTitle: "DxRunTimeline — Agent Run Waterfall",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "Waterfall of an agent run: each tool call and model turn as a bar on a shared clock.",
    description:
      "Shows where an agent run spent its time. Steps sit on one time axis with their kind, state and duration, so slow tools, retries and parallel calls stand out at a glance.",
    variantsCount: 2,
    a11yNotes: [
      "An ordered list of steps; bars are decorative and every row states its status, duration and start time in text.",
      "The running stripe animation stops under prefers-reduced-motion.",
    ],
    props: [
      { name: "steps", type: "DxRunStep[]", defaultValue: "required", description: "{ id, label, kind?, state, startMs, durationMs?, detail? }." },
      { name: "title", type: "string", defaultValue: "'Run timeline'", description: "Heading." },
      { name: "totalMs", type: "number", defaultValue: "end of last step", description: "Length of the time axis." },
    ],
    defaultUsage: `<DxRunTimeline :steps="steps" :total-ms="8400" />`,
  },
  {
    slug: "token-meter",
    tag: "DxTokenMeter",
    title: "Token & Cost Meter",
    seoTitle: "DxTokenMeter — LLM Token Usage & Budget Meter",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "Token breakdown (input, cached, output, reasoning) with cost against a budget.",
    description:
      "Usage card for a run or a session. Prop names match the AI SDK usage object, so you can spread it in directly; add costUsd and budgetUsd to show a budget meter that turns amber at 80% and red when spent.",
    variantsCount: 2,
    a11yNotes: [
      "Token counts are a description list; the stacked bar is decorative.",
      "The budget bar is role='meter' with a text value such as '82% of budget used'.",
    ],
    props: [
      { name: "inputTokens / outputTokens", type: "number", defaultValue: "required", description: "Token totals." },
      { name: "cachedInputTokens / reasoningTokens", type: "number", defaultValue: "0", description: "Parts of input and output." },
      { name: "costUsd / budgetUsd", type: "number", defaultValue: "—", description: "Spend, and the cap that drives the meter." },
      { name: "model / title", type: "string", defaultValue: "'' / 'Usage'", description: "Model label and heading." },
    ],
    defaultUsage: `<DxTokenMeter v-bind="usage" :cost-usd="0.84" :budget-usd="1" model="claude-sonnet-5-5" />`,
  },
  {
    slug: "eval-table",
    tag: "DxEvalTable",
    title: "Eval Results Table",
    seoTitle: "DxEvalTable — LLM Eval Scores vs Baseline",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "Eval scores with pass/fail against a threshold and the change from a baseline run.",
    description:
      "Results table for prompt and agent evals: a score bar with the threshold marked, the change against the last run, and a pass rate and mean in the header.",
    variantsCount: 2,
    a11yNotes: [
      "A real table with row headers; score bars are decorative next to the number.",
      "Changes read as 'up 4 points' to screen readers, not just a coloured +4.",
    ],
    props: [
      { name: "results", type: "DxEvalResult[]", defaultValue: "required", description: "{ id, name, score (0–1), baseline?, passed? }." },
      { name: "threshold", type: "number", defaultValue: "0.8", description: "Scores at or above pass." },
      { name: "title", type: "string", defaultValue: "'Eval results'", description: "Heading." },
    ],
    defaultUsage: `<DxEvalTable :results="results" :threshold="0.85" />`,
  },
  {
    slug: "agent-fleet",
    tag: "DxAgentFleet",
    title: "Agent Fleet Status",
    seoTitle: "DxAgentFleet — Running Agents Status Board",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "Every agent's status, task, progress and heartbeat, with counts by status.",
    description:
      "Status board for a fleet of background agents: who is running, waiting, blocked or failed, what each is doing, and when it last reported in. Rows are selectable to open a detail view.",
    variantsCount: 2,
    a11yNotes: [
      "Status is always written out next to its dot.",
      "Rows are buttons; the selected one has aria-current.",
    ],
    props: [
      { name: "agents", type: "DxFleetAgent[]", defaultValue: "required", description: "{ id, name, model?, status, task?, progress?, lastSeen? }." },
      { name: "selectedId", type: "string", defaultValue: "—", description: "Highlights one agent." },
      { name: "title", type: "string", defaultValue: "'Agent fleet'", description: "Heading." },
      { name: "@select", type: "(id: string) => void", defaultValue: "—", description: "A row was clicked (React: onSelect)." },
    ],
    defaultUsage: `<DxAgentFleet :agents="agents" :selected-id="openId" @select="openId = $event" />`,
  },
  {
    slug: "run-failure",
    tag: "DxRunFailure",
    title: "Run Failure & Retry",
    seoTitle: "DxRunFailure — Agent Error, Retry & Skip",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "What failed, the error, attempts left and earlier attempts, with Retry and Skip.",
    description:
      "Failure card for an agent step: the failing tool, error code and message, an attempt counter that disables Retry when attempts run out, and a collapsible history of earlier errors.",
    variantsCount: 2,
    a11yNotes: [
      "Retry is disabled, and says so in text, once attempts run out.",
      "Earlier attempts sit in a native <details> disclosure.",
    ],
    props: [
      { name: "error", type: "string", defaultValue: "required", description: "Error message." },
      { name: "step / code", type: "string", defaultValue: "''", description: "Failing step and error code." },
      { name: "attempt / maxAttempts", type: "number", defaultValue: "1 / 3", description: "Attempt counter." },
      { name: "history", type: "DxRunAttempt[]", defaultValue: "[]", description: "Earlier failures: { attempt, error, at? }." },
      { name: "retrying", type: "boolean", defaultValue: "false", description: "Shows Retry as busy." },
      { name: "@retry / @skip", type: "() => void", defaultValue: "—", description: "Button events (React: onRetry / onSkip)." },
    ],
    defaultUsage: `<DxRunFailure step="deploy_preview" code="RATE_LIMITED" error="429 from api.cloudflare.com" :attempt="2" @retry="retry" />`,
  },
  {
    slug: "context-window",
    tag: "DxContextWindow",
    title: "Context Window",
    seoTitle: "DxContextWindow — LLM Context Window Usage",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "What fills the model's context: system prompt, tools, files and messages against the window size.",
    description:
      "Shows how full an agent's context window is and what is taking up the room, with space held back for the reply. The meter turns amber at the warning level and red when full, and can offer a Compact button.",
    variantsCount: 2,
    a11yNotes: [
      "The bar is role='meter' with a text value such as '66% of 200K tokens used'.",
      "Every part is listed in text with its tokens and share; colour is never the only cue.",
    ],
    props: [
      { name: "segments", type: "DxContextSegment[]", defaultValue: "required", description: "{ id, label, tokens, kind? } where kind is system, tools, files, messages or other." },
      { name: "limit", type: "number", defaultValue: "required", description: "The model's context window, in tokens." },
      { name: "reservedOutputTokens", type: "number", defaultValue: "0", description: "Room held back for the reply." },
      { name: "warnAt", type: "number", defaultValue: "0.8", description: "Share of the window at which the meter turns amber." },
      { name: "model / title", type: "string", defaultValue: "'' / 'Context window'", description: "Model label and heading." },
      { name: "compactable / compactLabel", type: "boolean / string", defaultValue: "false / 'Compact context'", description: "Offer a Compact button once the warning level is reached." },
      { name: "@compact", type: "() => void", defaultValue: "—", description: "Compact was clicked (React: onCompact)." },
    ],
    defaultUsage: `<DxContextWindow :segments="parts" :limit="200000" :reserved-output-tokens="16000" compactable @compact="compact" />`,
  },
  {
    slug: "log-stream",
    tag: "DxLogStream",
    title: "Log Stream",
    seoTitle: "DxLogStream — Live Log Viewer with Level Filters",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "Live log lines that follow the newest entry, with level filters and a jump-to-latest button.",
    description:
      "Log viewer for agent runs, builds and services. It sticks to the newest line until the reader scrolls up, filters by level with counts, and highlights warnings and errors.",
    variantsCount: 2,
    a11yNotes: [
      "The lines sit in a focusable role='log' region, so new lines are announced politely and the area scrolls by keyboard.",
      "Level filters are toggle buttons with aria-pressed; every line spells out its level in text.",
      "The live dot stops pulsing under prefers-reduced-motion.",
    ],
    props: [
      { name: "lines", type: "DxLogLine[]", defaultValue: "required", description: "{ id, message, level?, ts?, source? }; level defaults to info." },
      { name: "title", type: "string", defaultValue: "'Logs'", description: "Heading." },
      { name: "live", type: "boolean", defaultValue: "false", description: "Shows a live indicator." },
      { name: "maxHeight", type: "number", defaultValue: "280", description: "Height of the scrolling area, in px." },
      { name: "emptyText", type: "string", defaultValue: "'No log lines yet.'", description: "Shown when no line matches." },
    ],
    defaultUsage: `<DxLogStream :lines="lines" live />`,
  },
  {
    slug: "diff-view",
    tag: "DxDiffView",
    title: "Diff View",
    seoTitle: "DxDiffView — Unified Diff for Agent Patches",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "One file's unified diff with line numbers and +/− counts, with optional Accept and Reject.",
    description:
      "Renders a unified diff straight from git or an agent's patch: hunks, old and new line numbers, added and removed lines. Turn on reviewable to ask a person to accept or reject the change before it lands.",
    variantsCount: 2,
    a11yNotes: [
      "Added and removed lines carry hidden 'Added:' and 'Removed:' text; the +/− signs and line numbers are hidden from screen readers.",
      "The diff is a focusable, labelled scroll region for long patches.",
    ],
    props: [
      { name: "patch", type: "string", defaultValue: "required", description: "One file's unified diff." },
      { name: "fileName", type: "string", defaultValue: "from the +++ line", description: "Heading; overrides the name in the patch." },
      { name: "maxHeight", type: "number", defaultValue: "360", description: "Height of the scrolling area, in px." },
      { name: "reviewable", type: "boolean", defaultValue: "false", description: "Shows Accept and Reject." },
      { name: "acceptLabel / rejectLabel", type: "string", defaultValue: "'Accept' / 'Reject'", description: "Button text." },
      { name: "@accept / @reject", type: "() => void", defaultValue: "—", description: "Button events (React: onAccept / onReject)." },
    ],
    defaultUsage: `<DxDiffView :patch="patch" reviewable @accept="apply" @reject="discard" />`,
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
