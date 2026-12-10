import { getComponentIcon } from "./icons.ts";
import { sourcesFor } from "./sources.ts";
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
  },
];

export const chartComponents: UiComponentEntry[] = seeds.map((s) => ({
  ...s,
  ...sourcesFor(s.slug),
  pillar: "Charts",
  category: "Charts & Analytics",
  icon: getComponentIcon(s.slug),
  fileName: s.fileName ?? `app/components/dx/${s.tag.replace(/^Dx/, "")}.vue`,
  reactFileName: `components/ui/${s.slug}.tsx`,
}));
