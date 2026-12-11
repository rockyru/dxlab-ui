<script setup lang="ts">
import { computed, useId } from "vue";

// Prop names match the Vercel AI SDK's usage object, so `v-bind="usage"` works.
const props = withDefaults(
  defineProps<{
    inputTokens: number;
    outputTokens: number;
    /** Input tokens served from the prompt cache (counted inside inputTokens). */
    cachedInputTokens?: number;
    /** Reasoning tokens (counted inside outputTokens). */
    reasoningTokens?: number;
    costUsd?: number;
    budgetUsd?: number;
    model?: string;
    title?: string;
  }>(),
  { cachedInputTokens: 0, reasoningTokens: 0, costUsd: undefined, budgetUsd: undefined, model: "", title: "Usage" },
);

const titleId = useId();
const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });

const segments = computed(() => {
  const cached = Math.max(0, Math.min(props.cachedInputTokens, props.inputTokens));
  const reasoning = Math.max(0, Math.min(props.reasoningTokens, props.outputTokens));
  return [
    { key: "input", label: "Input", value: Math.max(0, props.inputTokens - cached) },
    { key: "cached", label: "Cached", value: cached },
    { key: "output", label: "Output", value: Math.max(0, props.outputTokens - reasoning) },
    { key: "reasoning", label: "Reasoning", value: reasoning },
  ];
});
const total = computed(() => segments.value.reduce((a, s) => a + s.value, 0));
const share = (v: number) => (total.value ? `${(v / total.value) * 100}%` : "0%");

// A zero budget is spent as soon as anything costs money.
const budgetShare = computed(() => {
  if (props.costUsd === undefined || props.budgetUsd === undefined) return undefined;
  if (props.budgetUsd <= 0) return props.costUsd > 0 ? Infinity : 0;
  return props.costUsd / props.budgetUsd;
});
const budgetPct = computed(() => (budgetShare.value === Infinity ? 100 : Math.round((budgetShare.value ?? 0) * 100)));
const budgetTone = computed(() => {
  const s = budgetShare.value ?? 0;
  return s >= 1 ? "danger" : s >= 0.8 ? "warning" : "ok";
});
</script>

<template>
  <section class="dx-tokens" :aria-labelledby="titleId">
    <header class="dx-tokens__head">
      <h3 :id="titleId" class="dx-tokens__title">{{ props.title }}</h3>
      <span v-if="props.model" class="dx-tokens__model">{{ props.model }}</span>
    </header>
    <p class="dx-tokens__total">
      <strong>{{ compact.format(total) }}</strong> tokens
      <span v-if="props.costUsd !== undefined"> · {{ usd.format(props.costUsd) }}</span>
    </p>
    <div class="dx-tokens__bar" aria-hidden="true">
      <span
        v-for="s in segments"
        v-show="s.value > 0"
        :key="s.key"
        class="dx-tokens__seg"
        :data-kind="s.key"
        :style="{ width: share(s.value) }"
      />
    </div>
    <dl class="dx-tokens__legend">
      <div v-for="s in segments" :key="s.key" class="dx-tokens__item" :data-kind="s.key">
        <dt><span class="dx-tokens__swatch" aria-hidden="true" />{{ s.label }}</dt>
        <dd>{{ compact.format(s.value) }}</dd>
      </div>
    </dl>
    <div v-if="budgetShare !== undefined" class="dx-tokens__budget" :data-tone="budgetTone">
      <div class="dx-tokens__budget-row">
        <span>Budget</span>
        <span>{{ usd.format(props.costUsd!) }} of {{ usd.format(props.budgetUsd!) }}</span>
      </div>
      <div
        class="dx-tokens__meter"
        role="meter"
        aria-label="Budget used"
        :aria-valuenow="Math.min(100, budgetPct)"
        aria-valuemin="0"
        aria-valuemax="100"
        :aria-valuetext="budgetShare === Infinity ? 'Over a zero budget' : `${budgetPct}% of budget used`"
      >
        <span :style="{ width: `${Math.min(1, budgetShare) * 100}%` }" />
      </div>
    </div>
  </section>
</template>

<style>
.dx-tokens {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 15px;
  border: 1px solid var(--dx-line);
  border-radius: var(--dx-radius-lg);
  background: var(--dx-paper);
  color: var(--dx-ink);
}
.dx-tokens__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.dx-tokens__title {
  margin: 0;
  font-size: 13.5px;
  font-weight: 640;
}
.dx-tokens__model {
  font-family: var(--dx-mono);
  font-size: 11px;
  color: var(--dx-muted);
}
.dx-tokens__total {
  margin: 0;
  font-size: 12.5px;
  color: var(--dx-muted);
}
.dx-tokens__total strong {
  font-size: 20px;
  font-weight: 680;
  color: var(--dx-ink);
  font-variant-numeric: tabular-nums;
}
.dx-tokens__bar {
  display: flex;
  height: 10px;
  gap: 2px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--dx-surface-subtle);
}
.dx-tokens__seg {
  height: 100%;
}
.dx-tokens__seg,
.dx-tokens__swatch {
  background: var(--dx-accent);
}
.dx-tokens__seg[data-kind="cached"],
[data-kind="cached"] .dx-tokens__swatch {
  background: var(--dx-accent-secondary);
}
.dx-tokens__seg[data-kind="output"],
[data-kind="output"] .dx-tokens__swatch {
  background: var(--dx-ink);
}
.dx-tokens__seg[data-kind="reasoning"],
[data-kind="reasoning"] .dx-tokens__swatch {
  background: var(--dx-muted);
}
.dx-tokens__legend {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
  margin: 0;
}
.dx-tokens__item dt {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--dx-muted);
}
.dx-tokens__item dd {
  margin: 2px 0 0;
  font-family: var(--dx-mono);
  font-size: 12.5px;
  font-weight: 600;
}
.dx-tokens__swatch {
  width: 8px;
  height: 8px;
  border-radius: 2px;
}
.dx-tokens__budget {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 10px;
  border-top: 1px solid var(--dx-line);
}
.dx-tokens__budget-row {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--dx-muted);
}
.dx-tokens__budget-row span:last-child {
  font-family: var(--dx-mono);
  color: var(--dx-ink);
}
.dx-tokens__meter {
  height: 6px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--dx-surface-subtle);
}
.dx-tokens__meter span {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--dx-success-solid);
}
.dx-tokens__budget[data-tone="warning"] .dx-tokens__meter span {
  background: var(--dx-warning-solid);
}
.dx-tokens__budget[data-tone="danger"] .dx-tokens__meter span {
  background: var(--dx-danger-solid);
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-tokens { corner-shape: squircle; border-radius: calc(var(--dx-radius-lg) * 1.75); }
  .dx-tokens__bar { corner-shape: round; border-radius: 999px; }
  .dx-tokens__swatch { corner-shape: squircle; border-radius: calc(2px * 1.75); }
  .dx-tokens__meter { corner-shape: round; border-radius: 999px; }
  .dx-tokens__meter span { corner-shape: round; border-radius: 999px; }
}
/* squircle:end */
</style>
