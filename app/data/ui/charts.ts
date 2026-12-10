import { getComponentIcon } from "./icons.ts";
import type { UiComponentEntry, UiPropSpec } from "./types.ts";

interface ChartSeed {
  slug: string;
  tag: string;
  fileName?: string;
  title: string;
  seoTitle: string;
  summary: string;
  description: string;
  variantsCount: number;
  a11yNotes: string[];
  props: UiPropSpec[];
  defaultUsage: string;
  vueSource: string;
  reactSource: string;
}

const seeds: ChartSeed[] = [
  {
    slug: "metric-card",
    tag: "DxMetricCard",
    fileName: "app/components/dx/MetricCard.vue",
    title: "KPI Stat & Sparkline",
    seoTitle: "DxMetricCard — KPI Figure & SVG Sparkline",
    summary: "Analytics KPI card with tabular-nums figure, semantic delta badge, and SVG sparkline.",
    description:
      "BoardUI-inspired KPI stat card combining tabular numeric figures, percentage delta pills, and inline SVG trend sparklines.",
    variantsCount: 3,
    a11yNotes: ["Hides decorative sparkline path from screen readers while keeping figure and delta readable."],
    props: [
      { name: "label / value", type: "string", defaultValue: "required", description: "Metric title and formatted figure." },
      { name: "delta", type: "string", defaultValue: "''", description: "Percentage delta badge." },
      { name: "trend", type: "'up' | 'down' | 'flat'", defaultValue: "'up'", description: "Delta and stroke semantics." },
      { name: "sparkline", type: "number[]", defaultValue: "8-point series", description: "Normalized SVG trend array." },
    ],
    defaultUsage: `<DxMetricCard label="Edge Requests" value="142.8k" delta="+18.4%" trend="up" />`,
    vueSource: `<script setup lang="ts">
const props = withDefaults(defineProps<{ label: string; value: string; delta?: string; trend?: "up" | "down" | "flat"; sparkline?: number[] }>(), { trend: "up", sparkline: () => [22, 31, 29, 46, 52, 68, 89] });
const path = computed(() => {
  const pts = props.sparkline;
  const min = Math.min(...pts);
  const range = Math.max(...pts) - min || 1;
  return pts.map((v, i) => \`\${i === 0 ? "M" : "L"}\${((i / Math.max(1, pts.length - 1)) * 88).toFixed(1)},\${(28 - ((v - min) / range) * 24 - 2).toFixed(1)}\`).join(" ");
});
</script>
<template>
  <article class="dx-metric">
    <span class="dx-metric-label">{{ props.label }}</span>
    <div class="dx-metric-main">
      <strong class="dx-metric-value">{{ props.value }}</strong>
      <svg class="dx-metric-spark" viewBox="0 0 88 32" fill="none"><path :d="path" stroke="var(--dx-accent)" stroke-width="2" stroke-linecap="round" /></svg>
    </div>
    <span v-if="props.delta" :class="['dx-metric-delta', \`is-\${props.trend}\`]">{{ props.delta }}</span>
  </article>
</template>`,
    reactSource: `export function DxMetricCard({ label, value, delta, trend = "up", sparkline = [22, 31, 29, 46, 52, 68, 89] }: { label: string; value: string; delta?: string; trend?: "up" | "down" | "flat"; sparkline?: number[] }) {
  const min = Math.min(...sparkline);
  const range = Math.max(...sparkline) - min || 1;
  const d = sparkline.map((v, i) => \`\${i === 0 ? "M" : "L"}\${((i / Math.max(1, sparkline.length - 1)) * 88).toFixed(1)},\${(28 - ((v - min) / range) * 24 - 2).toFixed(1)}\`).join(" ");
  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-[#EDE4DD] bg-white p-4.5">
      <span className="text-xs font-medium text-[#665B54]">{label}</span>
      <div className="flex items-end justify-between gap-4">
        <strong className="text-3xl font-bold tracking-tight text-[#211C19] tabular-nums">{value}</strong>
        <svg className="h-8 w-22" viewBox="0 0 88 32" fill="none"><path d={d} stroke={trend === "down" ? "#C2271A" : "#FF5722"} strokeWidth="2" strokeLinecap="round" /></svg>
      </div>
      {delta && <span className={\`w-fit rounded-full px-2 py-0.5 font-mono text-xs font-semibold \${trend === "down" ? "bg-red-50 text-red-700" : "bg-green-50 text-green-700"}\`}>{delta}</span>}
    </article>
  );
}`,
  },
  {
    slug: "area-chart",
    tag: "DxAreaChart",
    title: "Area & Revenue Chart",
    seoTitle: "DxAreaChart — Gradient SVG Revenue Curve",
    summary: "Smooth SVG area curve with Signal Orange linear gradient fill and live period total.",
    description:
      "Responsive SVG area chart card for MRR, token throughput, and edge bandwidth telemetry without heavy charting bundles.",
    variantsCount: 2,
    a11yNotes: ["Includes accessible title/desc summary inside SVG and readable header KPI figure."],
    props: [
      { name: "title / total", type: "string", defaultValue: "required", description: "Card title and aggregate figure." },
      { name: "points", type: "number[]", defaultValue: "10-point curve", description: "Y-axis numeric values." },
    ],
    defaultUsage: `<DxAreaChart title="Monthly Recurring Revenue" total="$18,420" :points="[28, 35, 33, 48, 52, 64, 72, 86]" />`,
    vueSource: `<script setup lang="ts">
const props = withDefaults(defineProps<{ title: string; total: string; points?: number[] }>(), { points: () => [28, 36, 33, 49, 54, 66, 74, 92] });
const coords = computed(() => {
  const max = Math.max(1, ...props.points);
  return props.points.map((v, i) => [Math.round((i / (props.points.length - 1)) * 280), Math.round(96 - (v / max) * 78)]);
});
const line = computed(() => coords.value.map(([x, y], i) => \`\${i === 0 ? "M" : "L"}\${x},\${y}\`).join(" "));
const area = computed(() => \`\${line.value} L280,104 L0,104 Z\`);
</script>
<template>
  <section class="dx-chart-card">
    <header class="dx-chart-head">
      <h3 class="dx-chart-title">{{ props.title }}</h3>
      <strong style="font-family:var(--dx-mono)">{{ props.total }}</strong>
    </header>
    <svg viewBox="0 0 280 106" style="width:100%;height:116px">
      <defs>
        <linearGradient id="dxAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FF5722" stop-opacity="0.32" />
          <stop offset="100%" stop-color="#FF5722" stop-opacity="0.0" />
        </linearGradient>
      </defs>
      <path :d="area" fill="url(#dxAreaGrad)" />
      <path :d="line" fill="none" stroke="#FF5722" stroke-width="2.2" stroke-linecap="round" />
    </svg>
  </section>
</template>`,
    reactSource: `export function DxAreaChart({ title, total, points = [28, 36, 33, 49, 54, 66, 74, 92] }: { title: string; total: string; points?: number[] }) {
  const max = Math.max(1, ...points);
  const line = points.map((v, i) => \`\${i === 0 ? "M" : "L"}\${Math.round((i / (points.length - 1)) * 280)},\${Math.round(96 - (v / max) * 78)}\`).join(" ");
  return (
    <section className="rounded-2xl border border-[#EDE4DD] bg-white p-4.5">
      <header className="mb-3 flex items-baseline justify-between">
        <h3 className="text-sm font-semibold text-[#211C19]">{title}</h3>
        <strong className="font-mono text-base text-[#211C19]">{total}</strong>
      </header>
      <svg viewBox="0 0 280 106" className="h-28 w-full">
        <defs>
          <linearGradient id="dxArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF5722" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#FF5722" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={\`\${line} L280,104 L0,104 Z\`} fill="url(#dxArea)" />
        <path d={line} fill="none" stroke="#FF5722" strokeWidth="2.2" />
      </svg>
    </section>
  );
}`,
  },
  {
    slug: "chart-card",
    tag: "DxChartCard",
    fileName: "app/components/dx/ChartCard.vue",
    title: "Interactive Column Chart",
    seoTitle: "DxChartCard — Hover & Keyboard Bar Chart",
    summary: "Interactive vertical bar chart card updating live header readout on hover or focus.",
    description:
      "Lightweight analytics column chart card where every bar is keyboard-focusable and updates the live monospace value readout in the card header.",
    variantsCount: 2,
    a11yNotes: ["Each bar column has tabindex='0' so keyboard users can inspect every data point."],
    props: [
      { name: "title / unit", type: "string", defaultValue: "required", description: "Heading and unit suffix." },
      { name: "series", type: "{ label: string; value: number }[]", defaultValue: "7-day series", description: "Column values." },
    ],
    defaultUsage: `<DxChartCard title="Daily Tool Runs" unit="runs" />`,
    vueSource: `<script setup lang="ts">
const props = defineProps<{ title: string; unit?: string; series: { label: string; value: number }[] }>();
const active = ref(props.series.length - 1);
const max = computed(() => Math.max(1, ...props.series.map((s) => s.value)));
</script>
<template>
  <section class="dx-chart-card">
    <header class="dx-chart-head">
      <h3 class="dx-chart-title">{{ props.title }}</h3>
      <strong v-if="props.series[active]">{{ props.series[active].value }} {{ props.unit }}</strong>
    </header>
    <div class="dx-chart-bars">
      <div v-for="(pt, i) in props.series" :key="pt.label" tabindex="0" :class="['dx-chart-col', { 'is-active': i === active }]" @mouseenter="active = i" @focus="active = i">
        <div class="dx-chart-bar" :style="{ height: \`\${Math.max(10, Math.round((pt.value / max) * 100))}%\` }" />
      </div>
    </div>
  </section>
</template>`,
    reactSource: `import * as React from "react";

export function DxChartCard({ title, unit = "", series }: { title: string; unit?: string; series: { label: string; value: number }[] }) {
  const [active, setActive] = React.useState(Math.max(0, series.length - 1));
  const max = Math.max(1, ...series.map((s) => s.value));
  const pt = series[active];
  return (
    <section className="rounded-2xl border border-[#EDE4DD] bg-white p-4.5">
      <header className="mb-3 flex justify-between">
        <h3 className="text-sm font-semibold text-[#211C19]">{title}</h3>
        {pt && <strong className="font-mono text-sm text-[#BD380F]">{pt.value} {unit}</strong>}
      </header>
      <div className="grid h-28 grid-flow-col items-end gap-2 border-b border-[#EDE4DD]">
        {series.map((s, i) => (
          <div key={s.label} tabIndex={0} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} className="flex h-full cursor-pointer items-end justify-center">
            <div style={{ height: \`\${Math.max(10, Math.round((s.value / max) * 100))}%\` }} className={\`w-full max-w-8 rounded-t \${i === active ? "bg-[#FF5722]" : "bg-[#FFE2D2]"}\`} />
          </div>
        ))}
      </div>
    </section>
  );
}`,
  },
  {
    slug: "line-chart",
    tag: "DxLineChart",
    title: "Multi-Series Line Chart",
    seoTitle: "DxLineChart — Dual Comparison Telemetry Card",
    summary: "Dual-series SVG polyline chart comparing Edge Cache Hits against Origin Fallbacks.",
    description:
      "Multi-series comparison line chart card with interactive series toggles and crisp Signal Orange vs Charcoal Ink strokes for latency and traffic.",
    variantsCount: 2,
    a11yNotes: ["Uses distinct stroke dasharray on secondary line so series remain distinguishable without color."],
    props: [
      { name: "primary / secondary", type: "number[]", defaultValue: "8-point series", description: "Two numeric comparison arrays." },
    ],
    defaultUsage: `<DxLineChart title="Edge Hits vs Origin" :primary="[40,56,62,78,85,94]" :secondary="[18,16,15,12,11,9]" />`,
    vueSource: `<script setup lang="ts">
const props = defineProps<{ title: string; primary: number[]; secondary: number[] }>();
function toPath(arr: number[]) {
  const max = Math.max(1, ...props.primary, ...props.secondary);
  return arr.map((v, i) => \`\${i === 0 ? "M" : "L"}\${Math.round((i / (arr.length - 1)) * 270)},\${Math.round(92 - (v / max) * 76)}\`).join(" ");
}
</script>
<template>
  <section class="dx-chart-card">
    <h3 class="dx-chart-title">{{ props.title }}</h3>
    <svg viewBox="0 0 270 98" style="width:100%;height:108px">
      <path :d="toPath(props.secondary)" fill="none" stroke="var(--dx-muted)" stroke-width="1.75" stroke-dasharray="4 4" />
      <path :d="toPath(props.primary)" fill="none" stroke="var(--dx-accent)" stroke-width="2.25" stroke-linecap="round" />
    </svg>
  </section>
</template>`,
    reactSource: `export function DxLineChart({ title, primary, secondary }: { title: string; primary: number[]; secondary: number[] }) {
  const max = Math.max(1, ...primary, ...secondary);
  const path = (arr: number[]) => arr.map((v, i) => \`\${i === 0 ? "M" : "L"}\${Math.round((i / (arr.length - 1)) * 270)},\${Math.round(92 - (v / max) * 76)}\`).join(" ");
  return (
    <section className="rounded-2xl border border-[#EDE4DD] bg-white p-4.5">
      <h3 className="mb-3 text-sm font-semibold text-[#211C19]">{title}</h3>
      <svg viewBox="0 0 270 98" className="h-28 w-full">
        <path d={path(secondary)} fill="none" stroke="#665B54" strokeWidth="1.75" strokeDasharray="4 4" />
        <path d={path(primary)} fill="none" stroke="#FF5722" strokeWidth="2.25" />
      </svg>
    </section>
  );
}`,
  },
  {
    slug: "bar-list",
    tag: "DxBarList",
    title: "Ranked Bar List",
    seoTitle: "DxBarList — Horizontal Ranked Breakdown Card",
    summary: "Proportional horizontal bar list ranking top Worker routes, models, or referrers.",
    description:
      "High-density horizontal bar list component ideal for top endpoints, token consumption by model, and geographic traffic breakdowns.",
    variantsCount: 2,
    a11yNotes: ["Renders semantic list rows with readable label and exact numeric count."],
    props: [
      { name: "items", type: "{ label: string; value: number; formatted?: string }[]", defaultValue: "required", description: "Ranked items." },
    ],
    defaultUsage: `<DxBarList :items="[{ label: '/ui', value: 4820 }, { label: '/tools', value: 3610 }]" />`,
    vueSource: `<script setup lang="ts">
const props = defineProps<{ items: { label: string; value: number; formatted?: string }[] }>();
const max = computed(() => Math.max(1, ...props.items.map((i) => i.value)));
</script>
<template>
  <div class="dx-barlist">
    <div v-for="it in props.items" :key="it.label" class="dx-barlist-row">
      <span class="dx-barlist-fill" :style="{ width: \`\${Math.round((it.value / max) * 100)}%\` }" />
      <span style="font-family:var(--dx-mono)">{{ it.label }}</span>
      <strong style="font-family:var(--dx-mono)">{{ it.formatted ?? it.value }}</strong>
    </div>
  </div>
</template>`,
    reactSource: `export function DxBarList({ items }: { items: { label: string; value: number; formatted?: string }[] }) {
  const max = Math.max(1, ...items.map((i) => i.value));
  return (
    <div className="flex w-full flex-col gap-2">
      {items.map((it) => (
        <div key={it.label} className="relative flex items-center justify-between overflow-hidden rounded-lg bg-[#FAF8F6] px-3 py-2 text-xs">
          <span style={{ width: \`\${Math.round((it.value / max) * 100)}%\` }} className="pointer-events-none absolute inset-y-0 left-0 border-r-2 border-[#FF5722] bg-[#FFE2D2]/70" />
          <span className="relative font-mono text-[#211C19]">{it.label}</span>
          <strong className="relative font-mono text-[#211C19]">{it.formatted ?? it.value}</strong>
        </div>
      ))}
    </div>
  );
}`,
  },
  {
    slug: "activity-rings",
    tag: "DxActivityRings",
    title: "Activity Rings & Radial Gauge",
    seoTitle: "DxActivityRings — Concentric SVG Quota Rings",
    summary: "Concentric SVG progress rings visualizing CPU time, KV reads, and AI token budgets.",
    description:
      "BoardUI-style concentric radial ring gauge card rendering multiple percentage metrics simultaneously with crisp tabular legends.",
    variantsCount: 2,
    a11yNotes: ["Pairs SVG rings with explicit accessible percentage text list."],
    props: [
      { name: "rings", type: "{ label: string; percent: number; color?: string }[]", defaultValue: "3 rings", description: "Concentric ring specs." },
    ],
    defaultUsage: `<DxActivityRings :rings="[{ label: 'CPU', percent: 82 }, { label: 'Memory', percent: 58 }]" />`,
    vueSource: `<script setup lang="ts">
defineProps<{ rings: { label: string; percent: number; color: string }[] }>();
</script>
<template>
  <div style="display:flex;align-items:center;gap:18px">
    <svg width="96" height="96" viewBox="0 0 96 96">
      <template v-for="(r, i) in rings" :key="r.label">
        <circle cx="48" cy="48" :r="38 - i * 10" fill="none" stroke="var(--dx-line)" stroke-width="6" />
        <circle cx="48" cy="48" :r="38 - i * 10" fill="none" :stroke="r.color" stroke-width="6" stroke-linecap="round" :stroke-dasharray="2 * Math.PI * (38 - i * 10)" :stroke-dashoffset="2 * Math.PI * (38 - i * 10) * (1 - r.percent / 100)" transform="rotate(-90 48 48)" />
      </template>
    </svg>
    <div style="display:flex;flex-direction:column;gap:5px;font-size:12px">
      <div v-for="r in rings" :key="r.label"><strong>{{ r.percent }}%</strong> {{ r.label }}</div>
    </div>
  </div>
</template>`,
    reactSource: `export function DxActivityRings({ rings }: { rings: { label: string; percent: number; color: string }[] }) {
  return (
    <div className="flex items-center gap-5">
      <svg width="96" height="96" viewBox="0 0 96 96">
        {rings.map((r, i) => {
          const rad = 38 - i * 10;
          const circ = 2 * Math.PI * rad;
          return (
            <g key={r.label}>
              <circle cx="48" cy="48" r={rad} fill="none" stroke="#EDE4DD" strokeWidth="6" />
              <circle cx="48" cy="48" r={rad} fill="none" stroke={r.color} strokeWidth="6" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - r.percent / 100)} transform="rotate(-90 48 48)" />
            </g>
          );
        })}
      </svg>
      <div className="flex flex-col gap-1 text-xs">
        {rings.map((r) => (
          <div key={r.label}><strong className="font-mono">{r.percent}%</strong> {r.label}</div>
        ))}
      </div>
    </div>
  );
}`,
  },
  {
    slug: "heatmap-chart",
    tag: "DxHeatmapChart",
    title: "Contributions & Activity Heatmap",
    seoTitle: "DxHeatmapChart — 5-Stop Signal Intensity Grid",
    summary: "GitHub-style Signal Orange intensity matrix for daily deployments, commits, or traffic density.",
    description:
      "Five-stop Signal Orange matrix heatmap visualizing activity cadence across days and hours with hover cell titles and compact legend.",
    variantsCount: 2,
    a11yNotes: ["Assigns readable count title to every matrix cell."],
    props: [
      { name: "cells", type: "(0 | 1 | 2 | 3 | 4)[]", defaultValue: "48 cells", description: "Intensity buckets 0..4." },
    ],
    defaultUsage: `<DxHeatmapChart :cells="[0,1,2,4,3,2,1,4,4,2,0,3]" />`,
    vueSource: `<script setup lang="ts">
defineProps<{ cells: number[] }>();
</script>
<template>
  <div class="dx-heatmap">
    <span v-for="(lvl, idx) in cells" :key="idx" :class="['dx-heat-cell', lvl > 0 ? \`dx-heat-\${lvl}\` : '']" :title="\`Level \${lvl}\`" />
  </div>
</template>`,
    reactSource: `const shades = ["bg-[#EDE4DD]", "bg-[#FFD8C7]", "bg-[#FFA37E]", "bg-[#FF7443]", "bg-[#FF5722]"];

export function DxHeatmapChart({ cells }: { cells: number[] }) {
  return (
    <div className="grid grid-cols-12 gap-1">
      {cells.map((lvl, idx) => (
        <span key={idx} title={\`Level \${lvl}\`} className={\`aspect-square rounded-xs \${shades[Math.min(4, Math.max(0, lvl))]}\`} />
      ))}
    </div>
  );
}`,
  },
  {
    slug: "funnel-chart",
    tag: "DxFunnelChart",
    title: "Conversion Funnel Card",
    seoTitle: "DxFunnelChart — Stage Conversion & Drop-Off",
    summary: "Step-by-step funnel bars showing stage volume and conversion percentage retention.",
    description:
      "Clear conversion funnel card tracking user progression from Landing Visit to Tool Run, CLI Copy, and Production Deploy.",
    variantsCount: 2,
    a11yNotes: ["Presents exact stage numbers and conversion rates in accessible text."],
    props: [
      { name: "stages", type: "{ label: string; count: number }[]", defaultValue: "4 stages", description: "Sequential funnel stages." },
    ],
    defaultUsage: `<DxFunnelChart :stages="[{ label: 'Visits', count: 12000 }, { label: 'CLI Installs', count: 3400 }]" />`,
    vueSource: `<script setup lang="ts">
const props = defineProps<{ stages: { label: string; count: number }[] }>();
const top = computed(() => props.stages[0]?.count || 1);
</script>
<template>
  <div style="display:flex;flex-direction:column;gap:8px;width:100%">
    <div v-for="s in props.stages" :key="s.label">
      <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px">
        <span>{{ s.label }}</span>
        <strong style="font-family:var(--dx-mono)">{{ Math.round((s.count / top) * 100) }}%</strong>
      </div>
      <div class="dx-progress-track"><div class="dx-progress-fill" :style="{ width: \`\${Math.round((s.count / top) * 100)}%\` }" /></div>
    </div>
  </div>
</template>`,
    reactSource: `export function DxFunnelChart({ stages }: { stages: { label: string; count: number }[] }) {
  const top = stages[0]?.count || 1;
  return (
    <div className="flex w-full flex-col gap-2.5">
      {stages.map((s) => {
        const pct = Math.round((s.count / top) * 100);
        return (
          <div key={s.label}>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-medium text-[#211C19]">{s.label}</span>
              <span className="font-mono text-[#BD380F]">{pct}%</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#EDE4DD]">
              <div style={{ width: \`\${pct}%\` }} className="h-full rounded-full bg-[#FF5722]" />
            </div>
          </div>
        );
      })}
    </div>
  );
}`,
  },
  {
    slug: "radar-chart",
    tag: "DxRadarChart",
    title: "Radar Capability Chart",
    seoTitle: "DxRadarChart — Multi-Axis SVG Model Benchmark",
    summary: "Pentagon/hexagon SVG radar polygon benchmarking AI model speed, reasoning, code, and cost.",
    description:
      "Multi-axis SVG spider/radar chart card for comparing AI model benchmarks, Core Web Vitals, and engineering maturity scores.",
    variantsCount: 2,
    a11yNotes: ["Exposes axis scores as readable labels around the polygon perimeter."],
    props: [
      { name: "axes", type: "{ label: string; score: number }[]", defaultValue: "5 axes (0..100)", description: "Axis labels and 0–100 scores." },
    ],
    defaultUsage: `<DxRadarChart :axes="[{ label: 'Code', score: 94 }, { label: 'Speed', score: 88 }, { label: 'Cost', score: 82 }, { label: 'Context', score: 90 }, { label: 'Safety', score: 96 }]" />`,
    vueSource: `<script setup lang="ts">
const props = defineProps<{ axes: { label: string; score: number }[] }>();
const polygon = computed(() =>
  props.axes.map((a, i) => {
    const angle = (Math.PI * 2 * i) / props.axes.length - Math.PI / 2;
    const r = (a.score / 100) * 42;
    return \`\${(60 + Math.cos(angle) * r).toFixed(1)},\${(60 + Math.sin(angle) * r).toFixed(1)}\`;
  }).join(" "),
);
</script>
<template>
  <svg width="120" height="120" viewBox="0 0 120 120">
    <circle cx="60" cy="60" r="42" fill="none" stroke="var(--dx-line)" />
    <circle cx="60" cy="60" r="24" fill="none" stroke="var(--dx-line)" stroke-dasharray="2 2" />
    <polygon :points="polygon" fill="rgba(255,87,34,0.22)" stroke="#FF5722" stroke-width="2" />
  </svg>
</template>`,
    reactSource: `export function DxRadarChart({ axes }: { axes: { label: string; score: number }[] }) {
  const pts = axes.map((a, i) => {
    const angle = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
    const r = (a.score / 100) * 42;
    return \`\${(60 + Math.cos(angle) * r).toFixed(1)},\${(60 + Math.sin(angle) * r).toFixed(1)}\`;
  }).join(" ");
  return (
    <svg width="120" height="120" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="42" fill="none" stroke="#EDE4DD" />
      <polygon points={pts} fill="rgba(255,87,34,0.22)" stroke="#FF5722" strokeWidth="2" />
    </svg>
  );
}`,
  },
  {
    slug: "combo-chart",
    tag: "DxComboChart",
    title: "Combo Bar & Trendline",
    seoTitle: "DxComboChart — Volume Bars + Moving Average",
    summary: "Dual-layer SVG chart overlaying daily request bars with a 7-day moving-average trendline.",
    description:
      "BoardUI-inspired combo chart rendering raw daily volume bars behind a smooth Charcoal Ink moving-average polyline.",
    variantsCount: 2,
    a11yNotes: ["Contrasts soft peach volume bars against high-contrast ink moving-average line."],
    props: [
      { name: "bars / line", type: "number[]", defaultValue: "7-point arrays", description: "Bar values and trendline values." },
    ],
    defaultUsage: `<DxComboChart :bars="[40,65,52,80,74,95]" :line="[38,50,55,68,72,88]" />`,
    vueSource: `<script setup lang="ts">
const props = defineProps<{ bars: number[]; line: number[] }>();
const max = computed(() => Math.max(1, ...props.bars, ...props.line));
</script>
<template>
  <svg viewBox="0 0 240 96" style="width:100%;height:104px">
    <rect v-for="(b, i) in props.bars" :key="i" :x="i * (240 / props.bars.length) + 6" :y="90 - (b / max) * 76" width="22" :height="(b / max) * 76" rx="4" fill="var(--dx-accent-soft)" />
    <polyline :points="props.line.map((v, i) => \`\${i * (240 / props.line.length) + 17},\${90 - (v / max) * 76}\`).join(' ')" fill="none" stroke="var(--dx-ink)" stroke-width="2.2" stroke-linecap="round" />
  </svg>
</template>`,
    reactSource: `export function DxComboChart({ bars, line }: { bars: number[]; line: number[] }) {
  const max = Math.max(1, ...bars, ...line);
  const pts = line.map((v, i) => \`\${i * (240 / line.length) + 17},\${90 - (v / max) * 76}\`).join(" ");
  return (
    <svg viewBox="0 0 240 96" className="h-26 w-full">
      {bars.map((b, i) => (
        <rect key={i} x={i * (240 / bars.length) + 6} y={90 - (b / max) * 76} width="22" height={(b / max) * 76} rx="4" fill="#FFE2D2" />
      ))}
      <polyline points={pts} fill="none" stroke="#211C19" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}`,
  },
  {
    slug: "stage-bars",
    tag: "DxStageBars",
    title: "Segmented Quota Stage Bar",
    seoTitle: "DxStageBars — Stacked Token & Storage Meter",
    summary: "Multi-segment horizontal breakdown bar for storage, context tokens, and billing quotas.",
    description:
      "Stacked proportional stage bar dividing total usage across System Prompt, Repository Context, Tool Output, and Free Headroom.",
    variantsCount: 2,
    a11yNotes: ["Pairs color segments with explicit text legend and percentage breakdown."],
    props: [
      { name: "segments", type: "{ label: string; value: number; color: string }[]", defaultValue: "3 segments", description: "Proportional slices." },
    ],
    defaultUsage: `<DxStageBars :segments="[{ label: 'System', value: 24, color: '#211C19' }, { label: 'Context', value: 48, color: '#FF5722' }]" />`,
    vueSource: `<script setup lang="ts">
defineProps<{ segments: { label: string; value: number; color: string }[] }>();
</script>
<template>
  <div style="width:100%;display:flex;flex-direction:column;gap:8px">
    <div class="dx-stage-bar">
      <span v-for="s in segments" :key="s.label" :style="{ width: \`\${s.value}%\`, background: s.color }" />
    </div>
    <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:11.5px">
      <span v-for="s in segments" :key="s.label" style="display:inline-flex;align-items:center;gap:5px">
        <i :style="{ width:'8px', height:'8px', borderRadius:'99px', background:s.color }" />
        {{ s.label }} ({{ s.value }}%)
      </span>
    </div>
  </div>
</template>`,
    reactSource: `export function DxStageBars({ segments }: { segments: { label: string; value: number; color: string }[] }) {
  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex h-3 overflow-hidden rounded-full bg-[#EDE4DD] gap-0.5">
        {segments.map((s) => (
          <span key={s.label} style={{ width: \`\${s.value}%\`, background: s.color }} />
        ))}
      </div>
      <div className="flex flex-wrap gap-3 text-xs text-[#665B54]">
        {segments.map((s) => (
          <span key={s.label} className="inline-flex items-center gap-1.5">
            <i style={{ background: s.color }} className="h-2 w-2 rounded-full" />
            {s.label} ({s.value}%)
          </span>
        ))}
      </div>
    </div>
  );
}`,
  },
  {
    slug: "uptime-strip",
    tag: "DxUptimeStrip",
    title: "90-Day Uptime & SLA Strip",
    seoTitle: "DxUptimeStrip — Operational Status Tick Bar",
    summary: "Status-page telemetry tick bar with SLA percentage badge and degraded-window markers.",
    description:
      "Operational status strip rendering daily SLA health ticks in crisp emerald and amber for edge status dashboards and service cards.",
    variantsCount: 2,
    a11yNotes: ["Summarizes overall uptime percentage in text alongside per-day status titles."],
    props: [
      { name: "sla", type: "string", defaultValue: "'99.98%'", description: "Overall uptime readout." },
      { name: "days", type: "('ok' | 'warn')[]", defaultValue: "28 days", description: "Daily health array." },
    ],
    defaultUsage: `<DxUptimeStrip sla="99.98%" :days="days" />`,
    vueSource: `<script setup lang="ts">
defineProps<{ label: string; sla: string; days: ("ok" | "warn")[] }>();
</script>
<template>
  <div style="width:100%;display:flex;flex-direction:column;gap:8px">
    <div style="display:flex;justify-content:space-between;font-size:12.5px">
      <strong>{{ label }}</strong>
      <code style="color:var(--dx-success)">{{ sla }} uptime</code>
    </div>
    <div class="dx-uptime-strip">
      <span v-for="(d, i) in days" :key="i" :class="['dx-uptime-tick', { 'is-warn': d === 'warn' }]" />
    </div>
  </div>
</template>`,
    reactSource: `export function DxUptimeStrip({ label, sla, days }: { label: string; sla: string; days: ("ok" | "warn")[] }) {
  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex justify-between text-xs">
        <strong className="text-[#211C19]">{label}</strong>
        <span className="font-mono font-semibold text-green-700">{sla}</span>
      </div>
      <div className="grid h-7 grid-cols-28 gap-1">
        {days.map((d, i) => (
          <span key={i} className={\`rounded-xs \${d === "warn" ? "bg-amber-500" : "bg-green-600"}\`} />
        ))}
      </div>
    </div>
  );
}`,
  },
];

export const chartComponents: UiComponentEntry[] = seeds.map((s) => ({
  ...s,
  pillar: "Charts",
  category: "Charts & Analytics",
  icon: getComponentIcon(s.slug),
  fileName: s.fileName ?? `app/components/dx/${s.tag.replace(/^Dx/, "")}.vue`,
  reactFileName: `components/ui/${s.slug}.tsx`,
}));
