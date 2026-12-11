<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import DxMetricCard from "~~/registry/vue/metric-card.vue";
import DxAreaChart from "~~/registry/vue/area-chart.vue";
import DxBarList from "~~/registry/vue/bar-list.vue";
import DxHeatmapChart from "~~/registry/vue/heatmap-chart.vue";
import DxSegmented from "~~/registry/vue/segmented.vue";
import DxCard from "~~/registry/vue/card.vue";
import DxDateRangePicker, { type DxDateRange } from "~~/registry/vue/date-range-picker.vue";

/* ---------- deterministic sample data ---------- */
const DAY = 86_400_000;
const TODAY = "2026-12-10"; // fixed so SSR and client always agree

/** Seeded 0..1 value from an integer key (no Math.random anywhere). */
function rnd(key: number): number {
  let t = (key + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const dayIndex = (iso: string) => Math.floor(Date.parse(`${iso}T00:00:00Z`) / DAY);
const isoOf = (idx: number) => new Date(idx * DAY).toISOString().slice(0, 10);

interface Day { idx: number; visitors: number; views: number; bounce: number; session: number }
function makeDay(idx: number): Day {
  const dow = (idx + 4) % 7; // 0 = Sunday
  const weekend = dow === 0 || dow === 6 ? 0.68 : 1;
  const trend = 1 + ((idx - dayIndex("2026-01-01")) / 365) * 0.45;
  const visitors = Math.round(2600 * weekend * trend * (0.86 + rnd(idx * 7 + 1) * 0.28));
  return {
    idx,
    visitors,
    views: Math.round(visitors * (2.3 + rnd(idx * 7 + 2) * 0.7)),
    bounce: 0.38 + rnd(idx * 7 + 3) * 0.12 + (weekend < 1 ? 0.03 : 0),
    session: 128 + rnd(idx * 7 + 4) * 70,
  };
}

interface Totals { visitors: number; views: number; bounce: number; session: number }
function sum(days: Day[]): Totals {
  const visitors = days.reduce((a, d) => a + d.visitors, 0);
  return {
    visitors,
    views: days.reduce((a, d) => a + d.views, 0),
    bounce: days.reduce((a, d) => a + d.bounce * d.visitors, 0) / Math.max(1, visitors),
    session: days.reduce((a, d) => a + d.session * d.visitors, 0) / Math.max(1, visitors),
  };
}

const fmtInt = (n: number) => (n >= 10_000 ? `${(n / 1000).toFixed(n >= 100_000 ? 0 : 1)}k` : n.toLocaleString("en-US"));
const fmtDur = (s: number) => `${Math.floor(s / 60)}m ${String(Math.round(s % 60)).padStart(2, "0")}s`;
const fmtPct = (n: number) => `${(n * 100).toFixed(1)}%`;
const fmtDelta = (cur: number, prev: number) => {
  const d = prev ? ((cur - prev) / prev) * 100 : 0;
  return `${d >= 0 ? "+" : "-"}${Math.abs(d).toFixed(1)}%`;
};

/* ---------- state ---------- */
// The registry area chart letterboxes inside a fixed viewBox; let it stretch to the card instead.
const chartEl = ref<HTMLElement | null>(null);
onMounted(() => chartEl.value?.querySelector("svg")?.setAttribute("preserveAspectRatio", "none"));

const presets = [
  { value: "7d", label: "7d", days: 7 },
  { value: "30d", label: "30d", days: 30 },
  { value: "90d", label: "90d", days: 90 },
];
const preset = ref("30d");
const granularity = ref("day");
const range = ref<DxDateRange>({ start: isoOf(dayIndex(TODAY) - 29), end: TODAY });
const breakdown = ref("referrers");

function onPreset(v: string | undefined) {
  const p = presets.find((x) => x.value === v);
  if (!p) return;
  preset.value = p.value;
  range.value = { start: isoOf(dayIndex(TODAY) - p.days + 1), end: TODAY };
}
function onRange(r: DxDateRange | null) {
  if (!r) return;
  range.value = r;
  const n = dayIndex(r.end) - dayIndex(r.start) + 1;
  const match = r.end === TODAY ? presets.find((p) => p.days === n) : undefined;
  preset.value = match ? match.value : "custom";
}

/* ---------- derived ---------- */
const span = computed(() => {
  const s = dayIndex(range.value.start);
  const e = dayIndex(range.value.end);
  return { s, e, n: Math.min(366, Math.max(1, e - s + 1)) };
});
const days = computed(() => Array.from({ length: span.value.n }, (_, i) => makeDay(span.value.e - span.value.n + 1 + i)));
const prevDays = computed(() => Array.from({ length: span.value.n }, (_, i) => makeDay(span.value.e - span.value.n * 2 + 1 + i)));
const cur = computed(() => sum(days.value));
const prev = computed(() => sum(prevDays.value));

const bucketSize = computed(() => (granularity.value === "week" ? 7 : granularity.value === "month" ? 30 : 1));
const buckets = computed(() => {
  const out: { label: string; value: number }[] = [];
  const size = bucketSize.value;
  for (let i = 0; i < days.value.length; i += size) {
    const chunk = days.value.slice(i, i + size);
    const d = new Date(chunk[0]!.idx * DAY);
    out.push({
      label: d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" }),
      value: chunk.reduce((a, x) => a + x.visitors, 0),
    });
  }
  // A single bucket cannot draw a line: fall back to days.
  return out.length > 1 ? out : days.value.map((d) => ({ label: isoOf(d.idx), value: d.visitors }));
});
const points = computed(() => buckets.value.map((b) => b.value));
const axis = computed(() => {
  const b = buckets.value;
  return [b[0], b[Math.floor((b.length - 1) / 2)], b[b.length - 1]].map((x) => x?.label ?? "");
});

function spark(pick: (d: Day) => number) {
  const n = Math.min(10, days.value.length);
  const size = Math.max(1, Math.floor(days.value.length / n));
  const out: number[] = [];
  for (let i = 0; i + size <= days.value.length; i += size) {
    out.push(days.value.slice(i, i + size).reduce((a, d) => a + pick(d), 0) / size);
  }
  return out.length > 1 ? out : [1, 1];
}

const kpis = computed(() => {
  const c = cur.value;
  const p = prev.value;
  const dir = (a: number, b: number, goodWhenDown = false) =>
    Math.abs(a - b) / (b || 1) < 0.002 ? "flat" : (a > b) !== goodWhenDown ? "up" : "down";
  return [
    { label: "Visitors", value: fmtInt(c.visitors), delta: fmtDelta(c.visitors, p.visitors), trend: dir(c.visitors, p.visitors), spark: spark((d) => d.visitors) },
    { label: "Page views", value: fmtInt(c.views), delta: fmtDelta(c.views, p.views), trend: dir(c.views, p.views), spark: spark((d) => d.views) },
    { label: "Bounce rate", value: fmtPct(c.bounce), delta: fmtDelta(c.bounce, p.bounce), trend: dir(c.bounce, p.bounce, true), spark: spark((d) => d.bounce) },
    { label: "Avg. session", value: fmtDur(c.session), delta: fmtDelta(c.session, p.session), trend: dir(c.session, p.session), spark: spark((d) => d.session) },
  ] as { label: string; value: string; delta: string; trend: "up" | "down" | "flat"; spark: number[] }[];
});

const pageWeights: [string, number][] = [
  ["/", 0.31], ["/components", 0.19], ["/r/metric-card.json", 0.12], ["/docs/installation", 0.1],
  ["/applications", 0.08], ["/components/data-table", 0.065], ["/changelog", 0.04],
];
const referrerWeights: [string, number][] = [
  ["Direct", 0.34], ["google.com", 0.27], ["github.com", 0.18], ["x.com", 0.08], ["news.ycombinator.com", 0.06], ["reddit.com", 0.03],
];
const countryWeights: [string, number][] = [
  ["United States", 0.31], ["Germany", 0.12], ["United Kingdom", 0.1], ["India", 0.09], ["Philippines", 0.08], ["Canada", 0.06], ["Brazil", 0.05],
];
function ranked(list: [string, number][], salt: number, base: number, fmt = fmtInt) {
  return list
    .map(([label, w], i) => {
      const value = Math.round(base * w * (0.9 + rnd(span.value.e * 13 + span.value.n * 3 + i + salt) * 0.2));
      return { label, value, formatted: fmt(value) };
    })
    .sort((a, b) => b.value - a.value);
}
const topPages = computed(() => ranked(pageWeights, 100, cur.value.views));
const topBreakdown = computed(() =>
  breakdown.value === "referrers"
    ? ranked(referrerWeights, 200, cur.value.visitors)
    : ranked(countryWeights, 300, cur.value.visitors),
);

const DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const heat = computed(() => {
  const raw: number[] = [];
  for (let d = 0; d < 7; d++) {
    for (let h = 0; h < 24; h++) {
      const work = d < 5 ? 1 : 0.55;
      const daylight = Math.exp(-(((h - 14) / 5.5) ** 2));
      const night = 0.06 + daylight * work;
      raw.push(night * (0.75 + rnd(span.value.e * 31 + span.value.n * 5 + d * 24 + h) * 0.5));
    }
  }
  const max = Math.max(...raw);
  return raw.map((v) => {
    const r = v / max;
    return r > 0.8 ? 4 : r > 0.55 ? 3 : r > 0.32 ? 2 : r > 0.12 ? 1 : 0;
  });
});
const hours = [0, 6, 12, 18];

const rangeLabel = computed(() => `${span.value.n} day${span.value.n === 1 ? "" : "s"} vs previous ${span.value.n}`);
</script>

<template>
  <div class="an">
    <header class="an__head">
      <div class="an__site">
        <span class="an__dot" aria-hidden="true" />
        <div class="an__site-text">
          <h2 class="an__title">ui.dxlab.cloud</h2>
          <span class="an__sub">Analytics · {{ rangeLabel }}</span>
        </div>
      </div>
      <div class="an__controls">
        <DxSegmented
          :model-value="preset"
          :items="presets.map((p) => ({ value: p.value, label: p.label }))"
          size="sm"
          aria-label="Date range preset"
          @update:model-value="onPreset"
        />
        <div class="an__picker">
          <ClientOnly>
            <DxDateRangePicker
              :model-value="range"
              :max="TODAY"
              :presets="[]"
              :number-of-months="2"
              aria-label="Custom date range"
              @update:model-value="onRange"
            />
            <template #fallback><div class="an__picker-ph" /></template>
          </ClientOnly>
        </div>
        <DxSegmented
          v-model="granularity"
          :items="[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }]"
          size="sm"
          aria-label="Chart granularity"
        />
      </div>
    </header>

    <div class="an__body">
      <section class="an__kpis" aria-label="Key metrics">
        <DxMetricCard
          v-for="k in kpis"
          :key="k.label"
          :label="k.label"
          :value="k.value"
          :delta="`${k.delta} vs prev`"
          :trend="k.trend"
          :sparkline="k.spark"
        />
      </section>

      <div ref="chartEl" class="an__chart">
        <DxAreaChart title="Visitors" :total="fmtInt(cur.visitors)" :points="points" />
        <div class="an__axis" aria-hidden="true">
          <span>{{ axis[0] }}</span><span>{{ axis[1] }}</span><span>{{ axis[2] }}</span>
        </div>
      </div>

      <div class="an__two">
        <DxCard title="Top pages" description="By page views">
          <DxBarList :items="topPages" />
        </DxCard>
        <DxCard :title="breakdown === 'referrers' ? 'Top referrers' : 'Top countries'" description="By visitors">
          <template #actions>
            <DxSegmented
              v-model="breakdown"
              :items="[{ value: 'referrers', label: 'Referrers' }, { value: 'countries', label: 'Countries' }]"
              size="sm"
              aria-label="Breakdown"
            />
          </template>
          <DxBarList :items="topBreakdown" />
        </DxCard>
      </div>

      <DxCard title="Activity by weekday and hour" description="Darker means more visitors (UTC)">
        <div class="an__heat">
          <div class="an__heat-days" aria-hidden="true"><span v-for="d in DOW" :key="d">{{ d }}</span></div>
          <div class="an__heat-main">
            <DxHeatmapChart class="an__heatmap" :cells="heat" role="img" aria-label="Heatmap of visitor activity by weekday and hour" />
            <div class="an__heat-hours" aria-hidden="true"><span v-for="h in hours" :key="h">{{ String(h).padStart(2, "0") }}:00</span></div>
          </div>
        </div>
      </DxCard>
    </div>
  </div>
</template>

<style scoped>
.an {
  height: 100%;
  min-height: 0;
  overflow: hidden;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  background: var(--dx-surface-subtle);
  color: var(--dx-ink);
  font-size: 13px;
}
.an__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 16px;
  padding: 14px 22px;
  background: var(--dx-paper);
  border-bottom: 1px solid var(--dx-line);
}
.an__site { display: flex; align-items: center; gap: 10px; min-width: 0; }
.an__dot {
  width: 10px; height: 10px; border-radius: 50%; flex: none;
  background: var(--dx-accent);
  box-shadow: 0 0 0 4px var(--dx-accent-soft);
}
.an__site-text { display: flex; flex-direction: column; min-width: 0; }
.an__title { margin: 0; font-size: 15px; font-weight: 650; letter-spacing: -0.02em; font-family: var(--dx-mono); }
.an__sub { font-size: 11.5px; color: var(--dx-muted); }
.an__controls { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; }

.an__body {
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 18px 22px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.an__body > :deep(*) { flex: none; }
.an__kpis { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.an__kpis :deep(.dx-metric) { padding: 14px 16px; gap: 8px; min-width: 0; }
.an__kpis :deep(.dx-metric-value) { font-size: 22px; }
.an__kpis :deep(.dx-metric-spark) { width: 64px; height: 24px; flex: none; }
.an__kpis :deep(.dx-metric-delta) { align-self: flex-start; }

.an__chart { position: relative; }
.an__chart :deep(.dx-chart-card) { padding-bottom: 30px; }
.an__chart :deep(svg) { height: 230px !important; aspect-ratio: auto; }
.an__chart :deep(svg path) { vector-effect: non-scaling-stroke; }
.an__axis {
  position: absolute; left: 22px; right: 22px; bottom: 28px;
  display: flex; justify-content: space-between;
  font-family: var(--dx-mono); font-size: 10.5px; color: var(--dx-muted);
  transform: translateY(100%);
  pointer-events: none;
}
.an__picker { width: 210px; max-width: 100%; }
.an__picker-ph { height: 36px; border: 1px solid var(--dx-line); border-radius: var(--dx-radius-md); background: var(--dx-paper); }

.an__two { display: grid; grid-template-columns: 1fr; gap: 16px; }
.an__two > :deep(*), .an__body > :deep(.dx-card) { min-width: 0; }
.an__body :deep(.dx-card__body) { min-width: 0; }

.an :deep(.dx-barlist-row > span:not(.dx-barlist-fill)) { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-right: 8px; }
.an__heat { display: flex; gap: 8px; align-items: flex-start; }
.an__heat-days {
  display: grid; grid-template-rows: repeat(7, 1fr); gap: 3px;
  font-family: var(--dx-mono); font-size: 10.5px; color: var(--dx-muted);
  align-self: stretch; padding-bottom: 18px;
}
.an__heat-days span { display: flex; align-items: center; }
.an__heat-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.an__heatmap { grid-template-columns: repeat(24, minmax(0, 1fr)) !important; gap: 2px !important; }
.an__heatmap :deep(.dx-heat-cell), .an__heatmap.dx-heatmap > :deep(.dx-heat-cell) { aspect-ratio: auto; height: 17px; }
.an__heat-hours {
  display: grid; grid-template-columns: repeat(4, 1fr);
  font-family: var(--dx-mono); font-size: 10.5px; color: var(--dx-muted);
}

@container (min-width: 560px) {
  .an__kpis { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .an__two { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .an__head, .an__body { padding-left: 28px; padding-right: 28px; }
}
@container (max-width: 480px) {
  .an__head { padding: 12px 14px; }
  .an__body { padding: 14px; gap: 12px; }
  .an__kpis :deep(.dx-metric-spark) { display: none; }
  .an__heat-days span:nth-child(even) { visibility: hidden; }
}
</style>
