<script setup lang="ts">
import { computed, useId } from "vue";
import DxBadge from "./badge.vue";

export interface DxEvalResult {
  id: string;
  name: string;
  /** Score from 0 to 1. */
  score: number;
  /** The previous run's score, to show the change. */
  baseline?: number;
  /** Overrides the pass/fail worked out from `threshold`. */
  passed?: boolean;
}

const props = withDefaults(
  defineProps<{
    results: DxEvalResult[];
    /** Scores at or above this pass. */
    threshold?: number;
    title?: string;
  }>(),
  { threshold: 0.8, title: "Eval results" },
);

const titleId = useId();
const pct = (v: number) => `${Math.round(v * 100)}%`;
const passes = (r: DxEvalResult) => r.passed ?? r.score >= props.threshold;

const summary = computed(() => {
  const n = props.results.length || 1;
  const mean = props.results.reduce((a, r) => a + r.score, 0) / n;
  const withBase = props.results.filter((r) => r.baseline !== undefined);
  const baseMean = withBase.length ? withBase.reduce((a, r) => a + r.baseline!, 0) / withBase.length : undefined;
  const meanOfSame = withBase.length ? withBase.reduce((a, r) => a + r.score, 0) / withBase.length : undefined;
  return {
    passed: props.results.filter(passes).length,
    mean,
    delta: baseMean !== undefined && meanOfSame !== undefined ? meanOfSame - baseMean : undefined,
  };
});

function delta(r: DxEvalResult) {
  if (r.baseline === undefined) return undefined;
  const d = Math.round((r.score - r.baseline) * 100);
  return { d, text: d === 0 ? "±0" : `${d > 0 ? "+" : "−"}${Math.abs(d)}`, label: d === 0 ? "no change" : `${d > 0 ? "up" : "down"} ${Math.abs(d)} points` };
}
</script>

<template>
  <section class="dx-evals" :aria-labelledby="titleId">
    <header class="dx-evals__head">
      <h3 :id="titleId" class="dx-evals__title">{{ props.title }}</h3>
      <div class="dx-evals__summary">
        <span><strong>{{ summary.passed }}/{{ props.results.length }}</strong> passed</span>
        <span>mean <strong>{{ pct(summary.mean) }}</strong></span>
        <span v-if="summary.delta !== undefined" :data-trend="summary.delta > 0 ? 'up' : summary.delta < 0 ? 'down' : 'flat'">
          {{ summary.delta >= 0 ? "+" : "−" }}{{ Math.abs(Math.round(summary.delta * 100)) }} vs baseline
        </span>
      </div>
    </header>
    <!-- Focusable so keyboard users can scroll it when the table overflows. -->
    <div class="dx-evals__scroll" tabindex="0" role="region" :aria-labelledby="titleId">
      <table class="dx-evals__table">
        <thead>
          <tr>
            <th scope="col">Eval</th>
            <th scope="col">Score</th>
            <th scope="col" class="is-num">Change</th>
            <th scope="col" class="is-num">Result</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in props.results" :key="r.id">
            <th scope="row" class="dx-evals__name">{{ r.name }}</th>
            <td>
              <span class="dx-evals__score">
                <span class="dx-evals__track" aria-hidden="true">
                  <span class="dx-evals__fill" :data-pass="passes(r) ? '' : undefined" :style="{ width: pct(Math.max(0, Math.min(1, r.score))) }" />
                  <span class="dx-evals__threshold" :style="{ left: pct(props.threshold) }" />
                </span>
                <span class="dx-evals__pct">{{ pct(r.score) }}</span>
              </span>
            </td>
            <td class="is-num">
              <span
                v-if="delta(r)"
                class="dx-evals__delta"
                :data-trend="delta(r)!.d > 0 ? 'up' : delta(r)!.d < 0 ? 'down' : 'flat'"
              ><span aria-hidden="true">{{ delta(r)!.text }}</span><span class="dx-evals__sr">{{ delta(r)!.label }}</span></span>
              <span v-else class="dx-evals__none"><span aria-hidden="true">—</span><span class="dx-evals__sr">no baseline</span></span>
            </td>
            <td class="is-num">
              <DxBadge :tone="passes(r) ? 'success' : 'danger'">{{ passes(r) ? "Pass" : "Fail" }}</DxBadge>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style>
.dx-evals {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 15px;
  border: 1px solid var(--dx-line);
  border-radius: var(--dx-radius-lg);
  background: var(--dx-paper);
  color: var(--dx-ink);
}
.dx-evals__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px 14px;
}
.dx-evals__title {
  margin: 0;
  font-size: 13.5px;
  font-weight: 640;
}
.dx-evals__summary {
  display: flex;
  gap: 12px;
  font-size: 12px;
  color: var(--dx-muted);
}
.dx-evals__summary strong {
  color: var(--dx-ink);
  font-variant-numeric: tabular-nums;
}
.dx-evals [data-trend="up"] {
  color: var(--dx-success);
}
.dx-evals [data-trend="down"] {
  color: var(--dx-danger);
}
.dx-evals__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.dx-evals__scroll {
  overflow-x: auto;
  border-radius: var(--dx-radius-sm);
}
.dx-evals__scroll:focus-visible {
  outline: 2px solid var(--dx-accent);
  outline-offset: 2px;
}
.dx-evals__table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12.5px;
}
.dx-evals__table th,
.dx-evals__table td {
  padding: 7px 8px;
  border-top: 1px solid var(--dx-line);
  text-align: left;
  white-space: nowrap;
}
.dx-evals__table thead th {
  border-top: 0;
  font-size: 11px;
  font-weight: 600;
  color: var(--dx-muted);
}
.dx-evals__table .is-num {
  text-align: right;
}
.dx-evals__name {
  font-weight: 560;
}
.dx-evals__score {
  display: flex;
  align-items: center;
  gap: 8px;
}
.dx-evals__track {
  position: relative;
  width: 96px;
  height: 6px;
  border-radius: 999px;
  background: var(--dx-surface-subtle);
}
.dx-evals__fill {
  position: absolute;
  inset: 0 auto 0 0;
  border-radius: 999px;
  background: var(--dx-danger-solid);
}
.dx-evals__fill[data-pass] {
  background: var(--dx-success-solid);
}
.dx-evals__threshold {
  position: absolute;
  top: -3px;
  bottom: -3px;
  width: 2px;
  margin-left: -1px;
  background: var(--dx-ink);
}
.dx-evals__pct,
.dx-evals__delta {
  font-family: var(--dx-mono);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
}
.dx-evals__none {
  color: var(--dx-muted);
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-evals { corner-shape: squircle; border-radius: calc(var(--dx-radius-lg) * 1.75); }
  .dx-evals__scroll { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm) * 1.75); }
  .dx-evals__track { corner-shape: round; border-radius: 999px; }
  .dx-evals__fill { corner-shape: round; border-radius: 999px; }
}
/* squircle:end */
</style>
