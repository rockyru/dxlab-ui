import { getComponentIcon } from "./icons.ts";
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
  vueSource: string;
  reactSource: string;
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
      { name: "modelValue", type: "string", defaultValue: "required", description: "Prompt text." },
      { name: "modelName", type: "string", defaultValue: "'Claude 4.6 Sonnet'", description: "Active model label." },
      { name: "contextChips", type: "string[]", defaultValue: "['AGENTS.md']", description: "Pinned files." },
    ],
    defaultUsage: `<DxAgentComposer v-model="prompt" model-name="Claude 4.6 Sonnet" :context-chips="['AGENTS.md']" />`,
    vueSource: `<script setup lang="ts">
const props = defineProps<{ modelValue: string; modelName?: string; contextChips?: string[] }>();
const emit = defineEmits<{ "update:modelValue": [v: string]; submit: [v: string] }>();
</script>
<template>
  <div class="dx-composer">
    <div v-if="props.contextChips?.length" class="dx-composer-chips">
      <span v-for="c in props.contextChips" :key="c" class="dx-composer-chip">{{ c }}</span>
    </div>
    <textarea rows="2" class="dx-composer-input" :value="props.modelValue" @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)" />
    <div class="dx-composer-bar">
      <span class="dx-composer-model">{{ props.modelName || "Claude 4.6 Sonnet" }}</span>
      <DxButton variant="primary" size="sm" @click="emit('submit', props.modelValue)">Run prompt</DxButton>
    </div>
  </div>
</template>`,
    reactSource: `export function DxAgentComposer({ value, onChange, onSubmit, modelName = "Claude 4.6 Sonnet", contextChips = ["AGENTS.md"] }: { value: string; onChange: (v: string) => void; onSubmit?: (v: string) => void; modelName?: string; contextChips?: string[] }) {
  return (
    <div className="flex flex-col gap-2.5 rounded-2xl border border-[#D9CCC3] bg-white p-3.5 focus-within:border-[#FF5722] focus-within:ring-2 focus-within:ring-[#FFE2D2]">
      {contextChips.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {contextChips.map((c) => (
            <span key={c} className="rounded-md border border-[#EDE4DD] bg-[#FAF8F6] px-2 py-0.5 font-mono text-[11px] text-[#211C19]">{c}</span>
          ))}
        </div>
      )}
      <textarea
        rows={2}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Ask the agent to inspect routes or generate code..."
        className="w-full resize-none bg-transparent text-sm text-[#211C19] outline-none"
      />
      <div className="flex items-center justify-between border-t border-[#EDE4DD] pt-2">
        <span className="rounded-md border border-[#EDE4DD] bg-[#FAF8F6] px-2.5 py-1 text-xs font-semibold">{modelName}</span>
        <button type="button" onClick={() => onSubmit?.(value)} className="rounded-md bg-[#FF5722] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#E64A19]">
          Run prompt →
        </button>
      </div>
    </div>
  );
}`,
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
    vueSource: `<script setup lang="ts">
withDefaults(defineProps<{ label?: string; tokens?: string }>(), { label: "Reasoning across workspace...", tokens: "412 tok" });
</script>
<template>
  <div class="dx-thinking-pill" role="status" aria-live="polite">
    <span class="dx-wave-dots" aria-hidden="true"><i /><i /><i /></span>
    <span>{{ label }}</span>
    <code v-if="tokens" style="font-size:11px;color:var(--dx-muted)">{{ tokens }}</code>
  </div>
</template>`,
    reactSource: `export function DxAgentThinking({ label = "Reasoning across workspace...", tokens = "412 tok" }: { label?: string; tokens?: string }) {
  return (
    <div role="status" aria-live="polite" className="inline-flex items-center gap-2.5 rounded-full border border-[#EDE4DD] bg-white px-3.5 py-1.5 text-xs font-medium text-[#211C19]">
      <span aria-hidden="true" className="inline-flex items-center gap-1">
        <i className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#FF5722]" />
        <i className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#FF5722] [animation-delay:150ms]" />
        <i className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#FF5722] [animation-delay:300ms]" />
      </span>
      <span>{label}</span>
      {tokens && <code className="font-mono text-[11px] text-[#665B54]">{tokens}</code>}
    </div>
  );
}`,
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
      { name: "title / elapsed", type: "string", defaultValue: "'Agent trace' / '1.4s'", description: "Run title and duration." },
      { name: "steps", type: "{ label: string; detail?: string; status: 'done' | 'running' | 'pending' }[]", defaultValue: "3 steps", description: "Step timeline." },
    ],
    defaultUsage: `<DxAgentTrace title="Verification Run" elapsed="1.4s" />`,
    vueSource: `<script setup lang="ts">
defineProps<{ title?: string; elapsed?: string; steps: { label: string; detail?: string; status: "done" | "running" | "pending" }[] }>();
</script>
<template>
  <section class="dx-trace">
    <header class="dx-trace-head">
      <span class="dx-trace-title">{{ title || "Agent execution trace" }}</span>
      <DxBadge v-if="elapsed" tone="accent" mono>{{ elapsed }}</DxBadge>
    </header>
    <ol class="dx-trace-list">
      <li v-for="(s, i) in steps" :key="i" :class="['dx-trace-step', \`is-\${s.status}\`]">
        <span class="dx-trace-indicator">{{ s.status === "done" ? "✓" : "·" }}</span>
        <span class="dx-trace-label">{{ s.label }}</span>
        <span v-if="s.detail" class="dx-trace-detail">{{ s.detail }}</span>
      </li>
    </ol>
  </section>
</template>`,
    reactSource: `export function DxAgentTrace({ title = "Agent execution trace", elapsed = "1.4s", steps }: { title?: string; elapsed?: string; steps: { label: string; detail?: string; status: "done" | "running" | "pending" }[] }) {
  return (
    <section className="flex flex-col gap-3 rounded-2xl border border-[#EDE4DD] bg-white p-4">
      <header className="flex items-center justify-between">
        <strong className="text-xs font-semibold text-[#211C19]">{title}</strong>
        <span className="rounded-full bg-[#FFE2D2] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#BD380F]">{elapsed}</span>
      </header>
      <ol className="flex flex-col gap-2 text-xs">
        {steps.map((s, i) => (
          <li key={i} className="grid grid-cols-[18px_1fr_auto] items-center gap-2.5">
            <span className={\`flex h-4 w-4 items-center justify-center rounded-full border text-[10px] \${s.status === "done" ? "border-green-200 bg-green-50 text-green-700" : s.status === "running" ? "border-[#FF5722] bg-[#FFE2D2] text-[#FF5722]" : "border-[#EDE4DD]"}\`}>
              {s.status === "done" ? "✓" : "·"}
            </span>
            <span className="truncate font-medium text-[#211C19]">{s.label}</span>
            {s.detail && <code className="font-mono text-[11px] text-[#665B54]">{s.detail}</code>}
          </li>
        ))}
      </ol>
    </section>
  );
}`,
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
    vueSource: `<script setup lang="ts">
defineProps<{ agents: { role: string; model: string; task: string; state: "working" | "done" }[] }>();
</script>
<template>
  <div style="display:grid;gap:8px;width:100%">
    <div v-for="a in agents" :key="a.role" style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;border:1px solid var(--dx-line);border-radius:10px;background:var(--dx-paper)">
      <div>
        <strong style="font-size:13px;display:block">{{ a.role }}</strong>
        <small style="color:var(--dx-muted)">{{ a.task }}</small>
      </div>
      <DxBadge :tone="a.state === 'working' ? 'accent' : 'success'" dot :pulse="a.state === 'working'">{{ a.model }}</DxBadge>
    </div>
  </div>
</template>`,
    reactSource: `export function DxMultiAgentPanel({ agents }: { agents: { role: string; model: string; task: string; state: "working" | "done" }[] }) {
  return (
    <div className="grid w-full gap-2">
      {agents.map((a) => (
        <div key={a.role} className="flex items-center justify-between gap-3 rounded-xl border border-[#EDE4DD] bg-white px-3.5 py-2.5">
          <div>
            <strong className="block text-xs font-semibold text-[#211C19]">{a.role}</strong>
            <span className="text-[11px] text-[#665B54]">{a.task}</span>
          </div>
          <span className={\`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold \${a.state === "working" ? "bg-[#FFE2D2] text-[#BD380F]" : "bg-green-50 text-green-700"}\`}>
            {a.model}
          </span>
        </div>
      ))}
    </div>
  );
}`,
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
    vueSource: `<script setup lang="ts">
const props = withDefaults(defineProps<{ code: string; language?: string; filename?: string }>(), { language: "vue" });
const copied = ref(false);
async function copy() { await navigator.clipboard.writeText(props.code); copied.value = true; setTimeout(() => (copied.value = false), 1500); }
</script>
<template>
  <div class="dx-codeblock">
    <div class="dx-codeblock-head">
      <div class="dx-codeblock-meta">
        <span class="dx-codeblock-lang">{{ props.language }}</span>
        <span v-if="props.filename">{{ props.filename }}</span>
      </div>
      <button type="button" class="dx-codeblock-copy" @click="copy">{{ copied ? "Copied" : "Copy" }}</button>
    </div>
    <pre class="dx-codeblock-pre" tabindex="0"><code>{{ props.code }}</code></pre>
  </div>
</template>`,
    reactSource: `import * as React from "react";

export function DxCodeBlock({ code, language = "tsx", filename }: { code: string; language?: string; filename?: string }) {
  const [copied, setCopied] = React.useState(false);
  return (
    <div className="overflow-hidden rounded-2xl border border-[#2E2825] bg-[#181412] text-[#F6F1EC]">
      <div className="flex items-center justify-between border-b border-[#2E2825] bg-[#211C19] px-3.5 py-2">
        <div className="flex items-center gap-2 font-mono text-xs text-[#D6CBC3]">
          <span className="rounded bg-[#FF5722]/20 px-1.5 py-0.5 text-[10px] uppercase text-[#FF9E80]">{language}</span>
          {filename && <span>{filename}</span>}
        </div>
        <button
          type="button"
          onClick={() => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
          className="rounded border border-[#3A322E] bg-[#28221F] px-2.5 py-1 text-[11px] font-medium hover:border-[#FF5722]"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre tabIndex={0} className="overflow-x-auto p-4 font-mono text-xs leading-relaxed"><code>{code}</code></pre>
    </div>
  );
}`,
  },
  {
    slug: "data-table",
    tag: "DxDataTable",
    fileName: "app/components/dx/DataTable.vue",
    title: "Table",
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
    vueSource: `<script setup lang="ts">
const props = defineProps<{ columns: { key: string; label: string; align?: "left" | "right"; sortable?: boolean }[]; rows: Record<string, string | number>[] }>();
const sortKey = ref("");
const asc = ref(true);
const sorted = computed(() => !sortKey.value ? props.rows : [...props.rows].sort((a, b) => (asc.value ? 1 : -1) * String(a[sortKey.value]).localeCompare(String(b[sortKey.value]), undefined, { numeric: true })));
</script>
<template>
  <div class="dx-table-wrap">
    <table class="dx-table">
      <thead><tr><th v-for="c in props.columns" :key="c.key" :class="{ 'is-right': c.align === 'right', 'is-sortable': c.sortable }" @click="c.sortable && (asc = sortKey === c.key ? !asc : true, sortKey = c.key)">{{ c.label }}</th></tr></thead>
      <tbody><tr v-for="(r, i) in sorted" :key="i"><td v-for="c in props.columns" :key="c.key" :class="{ 'is-right': c.align === 'right' }">{{ r[c.key] }}</td></tr></tbody>
    </table>
  </div>
</template>`,
    reactSource: `import * as React from "react";

export function DxDataTable({ columns, rows }: { columns: { key: string; label: string; align?: "left" | "right"; sortable?: boolean }[]; rows: Record<string, string | number>[] }) {
  const [sortKey, setSortKey] = React.useState("");
  const [asc, setAsc] = React.useState(true);
  const sorted = React.useMemo(() => {
    if (!sortKey) return rows;
    return [...rows].sort((a, b) => (asc ? 1 : -1) * String(a[sortKey] ?? "").localeCompare(String(b[sortKey] ?? ""), undefined, { numeric: true }));
  }, [rows, sortKey, asc]);
  return (
    <div className="overflow-x-auto rounded-2xl border border-[#EDE4DD] bg-white">
      <table className="w-full border-collapse text-left text-xs">
        <thead className="border-b border-[#EDE4DD] bg-[#FAF8F6] text-[11px] uppercase text-[#665B54]">
          <tr>
            {columns.map((c) => (
              <th key={c.key} onClick={() => c.sortable && (setAsc(sortKey === c.key ? !asc : true), setSortKey(c.key))} className={\`px-3.5 py-2.5 \${c.sortable ? "cursor-pointer" : ""} \${c.align === "right" ? "text-right" : ""}\`}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#EDE4DD]">
          {sorted.map((r, i) => (
            <tr key={i} className="hover:bg-[#FFF9F5]">
              {columns.map((c) => (
                <td key={c.key} className={\`px-3.5 py-2.5 \${c.align === "right" ? "text-right font-mono tabular-nums" : ""}\`}>{r[c.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}`,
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
    vueSource: `<script setup lang="ts">
const props = defineProps<{ items: { label: string; hint: string; tag?: string }[] }>();
const emit = defineEmits<{ pick: [label: string] }>();
const query = ref("");
const filtered = computed(() =>
  props.items.filter((i) => (i.label + " " + i.hint).toLowerCase().includes(query.value.toLowerCase())),
);
</script>
<template>
  <div class="dx-cmd-dialog">
    <div class="dx-cmd-input-row">
      <input v-model="query" placeholder="Type a command or search..." class="dx-cmd-input" >
      <DxKbd keys="Esc" />
    </div>
    <ul class="dx-cmd-list" role="listbox">
      <li v-for="it in filtered" :key="it.label" role="option" class="dx-cmd-item" @click="emit('pick', it.label)">
        <div><strong>{{ it.label }}</strong><small>{{ it.hint }}</small></div>
        <code v-if="it.tag" class="dx-cmd-tag">{{ it.tag }}</code>
      </li>
    </ul>
  </div>
</template>`,
    reactSource: `import * as React from "react";

export function DxCommandPalette({ items, onPick }: { items: { label: string; hint: string; tag?: string }[]; onPick: (label: string) => void }) {
  const [q, setQ] = React.useState("");
  const filtered = items.filter((i) => (i.label + " " + i.hint).toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#EDE4DD] bg-white shadow-xl">
      <div className="border-b border-[#EDE4DD] px-4 py-3">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type a command or search..." className="w-full bg-transparent text-sm outline-none" />
      </div>
      <ul className="max-h-64 overflow-y-auto p-2">
        {filtered.map((it) => (
          <li key={it.label} onClick={() => onPick(it.label)} className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs hover:bg-[#FFF9F5]">
            <span><strong className="font-semibold text-[#211C19]">{it.label}</strong> <span className="text-[#665B54]">· {it.hint}</span></span>
            {it.tag && <code className="font-mono text-[10px] text-[#BD380F]">{it.tag}</code>}
          </li>
        ))}
      </ul>
    </div>
  );
}`,
  },
  {
    slug: "notification-center",
    tag: "DxNotificationCenter",
    title: "Notification Center",
    seoTitle: "DxNotificationCenter — Activity & Alert Feed",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "Tabbed inbox panel for Worker deploys, security alerts, and agent completions with mark-all-read.",
    description:
      "BoardUI-style notification feed card with Unread filter pill, Signal unread indicators, timestamps, and one-click mark-all-read state.",
    variantsCount: 2,
    a11yNotes: ["Announces unread count in header badge and marks read/unread state explicitly."],
    props: [
      { name: "items", type: "{ id: string; title: string; time: string; unread: boolean }[]", defaultValue: "3 alerts", description: "Notification feed entries." },
    ],
    defaultUsage: `<DxNotificationCenter :items="notifications" />`,
    vueSource: `<script setup lang="ts">
const items = ref([
  { id: "1", title: "ui.dxlab.cloud deployed to Manila edge", time: "2m ago", unread: true },
  { id: "2", title: "Agent completed 59 registry schemas", time: "14m ago", unread: true },
]);
function markAll() { items.value = items.value.map((i) => ({ ...i, unread: false })); }
</script>
<template>
  <DxCard title="Notifications">
    <template #actions><button type="button" style="font-size:12px;color:var(--dx-accent-ink)" @click="markAll">Mark all read</button></template>
    <div style="display:flex;flex-direction:column;gap:10px">
      <div v-for="n in items" :key="n.id" style="display:flex;justify-content:space-between;gap:10px;font-size:12.5px">
        <span><strong v-if="n.unread" style="color:var(--dx-accent)">● </strong>{{ n.title }}</span>
        <small style="color:var(--dx-muted)">{{ n.time }}</small>
      </div>
    </div>
  </DxCard>
</template>`,
    reactSource: `import * as React from "react";

export function DxNotificationCenter({ initial }: { initial: { id: string; title: string; time: string; unread: boolean }[] }) {
  const [items, setItems] = React.useState(initial);
  return (
    <section className="rounded-2xl border border-[#EDE4DD] bg-white p-4">
      <header className="mb-3 flex items-center justify-between">
        <strong className="text-sm font-semibold text-[#211C19]">Notifications</strong>
        <button type="button" onClick={() => setItems(items.map((i) => ({ ...i, unread: false })))} className="text-xs font-semibold text-[#BD380F]">
          Mark all read
        </button>
      </header>
      <div className="flex flex-col gap-2.5 text-xs">
        {items.map((n) => (
          <div key={n.id} className="flex items-center justify-between gap-3">
            <span className="text-[#211C19]">{n.unread && <b className="mr-1.5 text-[#FF5722]">●</b>}{n.title}</span>
            <span className="font-mono text-[11px] text-[#665B54]">{n.time}</span>
          </div>
        ))}
      </div>
    </section>
  );
}`,
  },
  {
    slug: "auth-card",
    tag: "DxAuthCard",
    title: "Authentication & Passkey Card",
    seoTitle: "DxAuthCard — OAuth, Passkey & Magic Link Sign-In",
    pillar: "Blocks",
    category: "Agentic AI & Blocks",
    summary: "Clean authentication block combining GitHub/Passkey sign-in with magic-link email input.",
    description:
      "Production sign-in card built from DXLAB primitives featuring OAuth/Passkey quick buttons, hairline 'OR' divider, and magic-link email form.",
    variantsCount: 2,
    a11yNotes: ["Associates email input label and uses native form submit keyboard behavior."],
    props: [
      { name: "heading", type: "string", defaultValue: "'Sign in to DXLAB Cloud'", description: "Card title." },
    ],
    defaultUsage: `<DxAuthCard heading="Sign in to DXLAB Studio" />`,
    vueSource: `<script setup lang="ts">
const email = ref("");
</script>
<template>
  <DxCard kicker="Workspace Access" title="Sign in to DXLAB">
    <form style="display:flex;flex-direction:column;gap:12px" @submit.prevent>
      <DxButton variant="dark" block>Continue with GitHub</DxButton>
      <DxInput v-model="email" type="email" label="Work email" placeholder="you@company.com" />
      <DxButton variant="primary" type="submit" block>Send magic link</DxButton>
    </form>
  </DxCard>
</template>`,
    reactSource: `import * as React from "react";

export function DxAuthCard({ onSubmit }: { onSubmit?: (email: string) => void }) {
  const [email, setEmail] = React.useState("");
  return (
    <section className="w-full max-w-sm rounded-2xl border border-[#EDE4DD] bg-white p-5">
      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#BD380F]">Workspace Access</span>
      <h3 className="mt-1 text-lg font-semibold text-[#211C19]">Sign in to DXLAB</h3>
      <form onSubmit={(e) => { e.preventDefault(); onSubmit?.(email); }} className="mt-4 flex flex-col gap-3">
        <button type="button" className="w-full rounded-md bg-[#211C19] py-2 text-xs font-semibold text-white">Continue with GitHub</button>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="w-full rounded-md border border-[#D9CCC3] px-3 py-2 text-sm" />
        <button type="submit" className="w-full rounded-md bg-[#FF5722] py-2 text-xs font-semibold text-white">Send magic link</button>
      </form>
    </section>
  );
}`,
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
    vueSource: `<script setup lang="ts">
const reveal = ref(false);
const strict = ref(true);
</script>
<template>
  <DxCard kicker="Security" title="Scoped Edge API Token">
    <div style="display:flex;flex-direction:column;gap:12px">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 11px;border:1px solid var(--dx-line);border-radius:8px;font-family:var(--dx-mono);font-size:12px">
        <span>{{ reveal ? "dx_live_98a4c210e77b4f19c" : "dx_live_••••••••••••f19c" }}</span>
        <button type="button" style="color:var(--dx-accent-ink)" @click="reveal = !reveal">{{ reveal ? "Hide" : "Reveal" }}</button>
      </div>
      <DxSwitch v-model="strict" label="Enforce IP & Hostname allowlist" />
    </div>
  </DxCard>
</template>`,
    reactSource: `import * as React from "react";

export function DxSettingsPanel() {
  const [reveal, setReveal] = React.useState(false);
  return (
    <section className="rounded-2xl border border-[#EDE4DD] bg-white p-4.5">
      <span className="text-[11px] font-semibold uppercase text-[#BD380F]">Security</span>
      <h3 className="text-sm font-semibold text-[#211C19]">Scoped Edge API Token</h3>
      <div className="mt-3 flex items-center justify-between rounded-lg border border-[#EDE4DD] bg-[#FAF8F6] px-3 py-2 font-mono text-xs">
        <span>{reveal ? "dx_live_98a4c210e77b4f19c" : "dx_live_••••••••••••f19c"}</span>
        <button type="button" onClick={() => setReveal(!reveal)} className="font-sans font-semibold text-[#BD380F]">
          {reveal ? "Hide" : "Reveal"}
        </button>
      </div>
    </section>
  );
}`,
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
    vueSource: `<script setup lang="ts">
withDefaults(
  defineProps<{
    surface?: "paper" | "wash" | "dark";
    contained?: boolean;
    sidebarOpen?: boolean;
    mainId?: string;
  }>(),
  { surface: "paper", contained: false, sidebarOpen: false, mainId: "main" },
);
</script>
<template>
  <div :class="['dx-app-shell', { 'is-contained': contained }]" :data-dx-surface="surface">
    <a v-if="!contained" class="skip" :href="\`#\${mainId}\`">Skip to content</a>
    <slot name="header" />
    <div :class="['dx-docs-wrap', 'dx-docs-grid', { 'no-sidebar': !$slots.sidebar, 'no-aside': !$slots.aside }]">
      <aside v-if="$slots.sidebar" :class="['dx-docs-left', { 'is-open': sidebarOpen }]">
        <slot name="sidebar" />
      </aside>
      <main :id="mainId" class="dx-docs-center"><slot /></main>
      <aside v-if="$slots.aside" class="dx-docs-right"><slot name="aside" /></aside>
    </div>
    <footer v-if="$slots.footer" class="dx-docs-footer">
      <div class="dx-docs-wrap dx-docs-footer-inner"><slot name="footer" /></div>
    </footer>
  </div>
</template>`,
    reactSource: `import type { ReactNode } from "react";

export function DxAppShell({
  header,
  sidebar,
  aside,
  footer,
  children,
}: {
  header?: ReactNode;
  sidebar?: ReactNode;
  aside?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#211C19]">
      {header}
      <div className="mx-auto grid w-full max-w-[1380px] flex-1 grid-cols-1 gap-8 px-6 lg:grid-cols-[224px_minmax(0,1fr)_216px]">
        {sidebar && <aside className="py-6 lg:sticky lg:top-20 lg:self-start">{sidebar}</aside>}
        <main className="min-w-0 py-8">{children}</main>
        {aside && <aside className="hidden py-6 xl:block xl:sticky xl:top-20 xl:self-start">{aside}</aside>}
      </div>
      {footer && <footer className="border-t border-[#EDE4DD] px-6 py-5 text-xs text-[#665B54]">{footer}</footer>}
    </div>
  );
}`,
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
    vueSource: `<script setup lang="ts">
withDefaults(defineProps<{ navLabel?: string; sticky?: boolean }>(), { navLabel: "Sections", sticky: true });
</script>
<template>
  <header :class="['dx-docs-header', { 'is-static': !sticky }]">
    <div class="dx-docs-wrap dx-docs-header-inner">
      <div class="dx-docs-header-left">
        <slot name="leading" />
        <slot name="brand" />
        <nav v-if="$slots.nav" class="dx-docs-topnav" :aria-label="navLabel"><slot name="nav" /></nav>
      </div>
      <div v-if="$slots.actions" class="dx-docs-header-right"><slot name="actions" /></div>
    </div>
  </header>
</template>`,
    reactSource: `import type { ReactNode } from "react";

export function DxTopbar({
  leading,
  brand,
  nav,
  actions,
}: {
  leading?: ReactNode;
  brand?: ReactNode;
  nav?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#EDE4DD] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-6 px-6">
        <div className="flex items-center gap-6">
          {leading}
          {brand}
          {nav && <nav className="hidden items-center gap-5 text-sm text-[#665B54] md:flex">{nav}</nav>}
        </div>
        {actions && <div className="flex items-center gap-3">{actions}</div>}
      </div>
    </header>
  );
}`,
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
    vueSource: `<script setup lang="ts">
export interface DxSidebarItem { key: string; label: string; to?: string; active?: boolean }
export interface DxSidebarGroup { title: string; count?: number; items: DxSidebarItem[] }
defineProps<{ groups: DxSidebarGroup[]; label?: string }>();
const emit = defineEmits<{ select: [key: string] }>();
</script>
<template>
  <nav :aria-label="label || 'Sidebar'">
    <div v-for="group in groups" :key="group.title" class="dx-nav-group">
      <div class="dx-nav-group-title">
        <span>{{ group.title }}</span>
        <small v-if="group.count !== undefined">{{ group.count }}</small>
      </div>
      <ul class="dx-nav-list">
        <li v-for="item in group.items" :key="item.key">
          <NuxtLink v-if="item.to" :to="item.to" :class="['dx-nav-link', { 'is-active': item.active }]">
            <span>{{ item.label }}</span>
          </NuxtLink>
          <button v-else type="button" :class="['dx-nav-link', { 'is-active': item.active }]" @click="emit('select', item.key)">
            <span>{{ item.label }}</span>
          </button>
        </li>
      </ul>
    </div>
  </nav>
</template>`,
    reactSource: `export interface DxSidebarGroup {
  title: string;
  count?: number;
  items: { key: string; label: string; href?: string; active?: boolean }[];
}

export function DxSidebar({ groups, onSelect }: { groups: DxSidebarGroup[]; onSelect?: (key: string) => void }) {
  return (
    <nav className="flex flex-col gap-5">
      {groups.map((group) => (
        <div key={group.title}>
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#211C19]">
            <span>{group.title}</span>
            {group.count !== undefined && <span className="text-[#665B54]">{group.count}</span>}
          </div>
          <ul className="border-l border-[#EDE4DD]">
            {group.items.map((item) => (
              <li key={item.key}>
                <button
                  type="button"
                  onClick={() => onSelect?.(item.key)}
                  className={\`-ml-px flex w-full border-l-2 py-1.5 pl-3.5 text-left text-[13.5px] \${item.active ? "border-[#FF5722] font-semibold text-[#BD380F]" : "border-transparent text-[#665B54] hover:text-[#211C19]"}\`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}`,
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
    vueSource: `<script setup lang="ts">
export interface DxCrumb { label: string; to?: string }
withDefaults(
  defineProps<{ title: string; eyebrow?: string; description?: string; crumbs?: DxCrumb[]; rule?: boolean }>(),
  { eyebrow: "", description: "", crumbs: () => [], rule: true },
);
</script>
<template>
  <header class="dx-page-header">
    <nav v-if="crumbs.length" class="dx-doc-breadcrumb" aria-label="Breadcrumb">
      <template v-for="(c, i) in crumbs" :key="c.label + i">
        <span v-if="i > 0" aria-hidden="true">/</span>
        <strong v-if="i === crumbs.length - 1" aria-current="page">{{ c.label }}</strong>
        <NuxtLink v-else-if="c.to" :to="c.to">{{ c.label }}</NuxtLink>
        <span v-else>{{ c.label }}</span>
      </template>
    </nav>
    <div class="dx-page-header-row">
      <div class="dx-page-header-copy">
        <small v-if="eyebrow" class="eyebrow">{{ eyebrow }}</small>
        <h1 class="dx-doc-title">{{ title }}</h1>
        <p v-if="description || $slots.default" class="dx-doc-lead"><slot>{{ description }}</slot></p>
      </div>
      <div v-if="$slots.actions" class="dx-page-header-actions"><slot name="actions" /></div>
    </div>
    <hr v-if="rule" class="dx-doc-rule">
  </header>
</template>`,
    reactSource: `import type { ReactNode } from "react";

export function DxPageHeader({
  title,
  description,
  crumbs = [],
  actions,
}: {
  title: string;
  description?: string;
  crumbs?: { label: string; href?: string }[];
  actions?: ReactNode;
}) {
  return (
    <header className="w-full">
      {crumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-xs text-[#665B54]">
          {crumbs.map((c, i) => (
            <span key={c.label + i} className="inline-flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              <span className={i === crumbs.length - 1 ? "font-semibold text-[#211C19]" : ""}>{c.label}</span>
            </span>
          ))}
        </nav>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#211C19]">{title}</h1>
          {description && <p className="mt-2 max-w-[65ch] text-base text-[#665B54]">{description}</p>}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
      <hr className="my-6 border-0 border-t border-[#EDE4DD]" />
    </header>
  );
}`,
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
    vueSource: `<script setup lang="ts">
withDefaults(defineProps<{ width?: "narrow" | "default" | "wide"; stickyAside?: boolean }>(), {
  width: "default",
  stickyAside: true,
});
</script>
<template>
  <div :class="['dx-page-layout', \`is-\${width}\`]">
    <header v-if="$slots.header" class="dx-page-layout-head"><slot name="header" /></header>
    <div :class="['dx-page-layout-body', { 'has-aside': $slots.aside }]">
      <div class="dx-page-layout-main"><slot /></div>
      <aside v-if="$slots.aside" :class="['dx-page-layout-aside', { 'is-sticky': stickyAside }]">
        <slot name="aside" />
      </aside>
    </div>
    <footer v-if="$slots.footer" class="dx-page-layout-foot"><slot name="footer" /></footer>
  </div>
</template>`,
    reactSource: `import type { ReactNode } from "react";

export function DxPageLayout({
  width = "default",
  header,
  aside,
  footer,
  children,
}: {
  width?: "narrow" | "default" | "wide";
  header?: ReactNode;
  aside?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}) {
  const maxW = width === "narrow" ? "max-w-[680px]" : width === "wide" ? "max-w-full" : "max-w-[960px]";
  return (
    <div className={\`mx-auto flex w-full flex-col gap-6 \${maxW}\`}>
      {header}
      <div className={\`grid grid-cols-1 items-start gap-6 \${aside ? "md:grid-cols-[minmax(0,1fr)_220px]" : ""}\`}>
        <div className="min-w-0">{children}</div>
        {aside && <aside className="md:sticky md:top-20">{aside}</aside>}
      </div>
      {footer && <footer className="border-t border-[#EDE4DD] pt-4">{footer}</footer>}
    </div>
  );
}`,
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
    vueSource: `<template>
  <div style="display:grid;grid-template-columns:190px 1fr;gap:14px;border:1px solid var(--dx-line);border-radius:14px;padding:14px;background:var(--dx-paper)">
    <div class="dx-tree">
      <div class="dx-tree-row is-active">app/layouts/ui.vue</div>
      <div class="dx-tree-row">server/routes/r/</div>
      <div class="dx-tree-row">wrangler.jsonc</div>
    </div>
    <div style="display:flex;flex-direction:column;gap:12px">
      <DxAgentTrace title="Swarm Coordinator" elapsed="1.8s" />
      <DxAgentComposer model-value="Add /r/button.json Shadcn endpoint" />
    </div>
  </div>
</template>`,
    reactSource: `import { DxAgentTrace } from "./agent-trace";
import { DxAgentComposer } from "./agent-composer";

export function DxAiWorkspaceTemplate() {
  return (
    <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#EDE4DD] bg-white p-4 md:grid-cols-[200px_1fr]">
      <aside className="rounded-xl border border-[#EDE4DD] p-2 font-mono text-xs">
        <div className="rounded bg-[#FFF9F5] px-2.5 py-1.5 font-semibold text-[#BD380F]">app/layouts/ui.vue</div>
        <div className="px-2.5 py-1.5">server/routes/r/</div>
      </aside>
      <div className="flex flex-col gap-3">
        <DxAgentTrace steps={[{ label: "Synthesize registry schema", status: "done" }, { label: "Verify Worker build", status: "running" }]} />
        <DxAgentComposer value="Add /r/button.json Shadcn endpoint" onChange={() => {}} />
      </div>
    </div>
  );
}`,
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
    vueSource: `<template>
  <div style="display:flex;flex-direction:column;gap:14px">
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px">
      <DxMetricCard label="Edge Requests" value="1.42M" delta="+22.4%" trend="up" />
      <DxMetricCard label="Registry Pulls" value="38.9k" delta="+41.0%" trend="up" />
    </div>
    <DxChartCard title="Daily CLI Installs" unit="adds" />
  </div>
</template>`,
    reactSource: `import { DxMetricCard } from "./metric-card";
import { DxAreaChart } from "./area-chart";

export function DxAnalyticsTemplate() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <DxMetricCard label="Edge Requests" value="1.42M" delta="+22.4%" />
        <DxMetricCard label="Registry Pulls" value="38.9k" delta="+41.0%" />
      </div>
      <DxAreaChart title="Monthly Registry Bandwidth" total="412 GB" />
    </div>
  );
}`,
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
    vueSource: `<template>
  <div style="display:flex;flex-direction:column;gap:14px">
    <DxCard kicker="Current Plan" title="DXLAB Pro · $24/mo" footer="Next renewal Jan 1, 2027">
      <DxProgress label="Included AI Agent Tokens (3.4M / 5M)" :value="68" />
    </DxCard>
  </div>
</template>`,
    reactSource: `import { DxProgress } from "./progress";

export function DxBillingTemplate() {
  return (
    <div className="rounded-2xl border border-[#EDE4DD] bg-white p-5">
      <span className="text-[11px] font-semibold uppercase text-[#BD380F]">Current Plan</span>
      <h3 className="mt-1 text-base font-semibold text-[#211C19]">DXLAB Pro · $24/mo</h3>
      <div className="mt-4"><DxProgress label="Monthly Token Quota" value={68} /></div>
    </div>
  );
}`,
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
    vueSource: `<template>
  <DxCard kicker="Organization" title="Workspace & Edge Security">
    <div style="display:flex;flex-direction:column;gap:12px">
      <DxInput model-value="ui.dxlab.cloud" label="Custom Registry Domain" prefix="https://" mono />
      <DxSwitch :model-value="true" label="Require signed commits on registry publish" />
    </div>
  </DxCard>
</template>`,
    reactSource: `import { DxInput } from "./input";
import { DxSwitch } from "./switch";

export function DxOrgSettingsTemplate() {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-[#EDE4DD] bg-white p-5">
      <DxInput label="Custom Registry Domain" prefix="https://" defaultValue="ui.dxlab.cloud" mono />
      <DxSwitch checked={true} onChange={() => {}} label="Require signed commits on registry publish" />
    </div>
  );
}`,
  },
];

export const blockAndTemplateComponents: UiComponentEntry[] = seeds.map((s) => ({
  ...s,
  icon: getComponentIcon(s.slug),
  fileName: s.fileName ?? `app/components/dx/${s.tag.replace(/^Dx/, "")}.vue`,
  reactFileName: `components/ui/${s.slug}.tsx`,
}));
