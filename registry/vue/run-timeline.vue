<script setup lang="ts">
import { computed, useId } from "vue";

export interface DxRunStep {
  id: string;
  label: string;
  /** What ran: a tool call, a model turn, reasoning, or a message. */
  kind?: "tool" | "model" | "reasoning" | "message";
  state: "pending" | "running" | "done" | "error" | "skipped";
  /** Milliseconds from the start of the run. */
  startMs: number;
  /** How long it took. Running steps without it extend to the end of the run. */
  durationMs?: number;
  detail?: string;
}

const props = withDefaults(
  defineProps<{
    steps: DxRunStep[];
    title?: string;
    /** Length of the run in ms. Defaults to the end of the last step. */
    totalMs?: number;
  }>(),
  { title: "Run timeline", totalMs: undefined },
);

const titleId = useId();
const total = computed(() => {
  if (props.totalMs) return props.totalMs;
  const ends = props.steps.map((s) => s.startMs + (s.durationMs ?? 0));
  return Math.max(1, ...ends);
});

type StepState = DxRunStep["state"];
const STATE_LABEL: Record<StepState, string> = {
  pending: "Pending",
  running: "Running",
  done: "Done",
  error: "Failed",
  skipped: "Skipped",
};

function formatMs(ms: number) {
  if (ms < 1000) return `${Math.round(ms)}ms`;
  if (ms < 59_500) return `${(ms / 1000).toFixed(ms < 9_950 ? 1 : 0)}s`;
  // Round to whole seconds first, so 119.7s reads "2m 0s", not "1m 60s".
  const total = Math.round(ms / 1000);
  return `${Math.floor(total / 60)}m ${total % 60}s`;
}

function bar(s: DxRunStep) {
  const length = s.durationMs ?? (s.state === "running" ? total.value - s.startMs : 0);
  const left = Math.min(100, (s.startMs / total.value) * 100);
  const width = Math.max(1.2, Math.min(100 - left, (length / total.value) * 100));
  return { left: `${left}%`, width: `${width}%` };
}
</script>

<template>
  <section class="dx-run" :aria-labelledby="titleId">
    <header class="dx-run__head">
      <h3 :id="titleId" class="dx-run__title">{{ props.title }}</h3>
      <span class="dx-run__total">{{ formatMs(total) }}</span>
    </header>
    <ol class="dx-run__list">
      <li v-for="s in props.steps" :key="s.id" class="dx-run__row" :data-state="s.state">
        <span class="dx-run__label">
          <span class="dx-run__name">{{ s.label }}</span>
          <span v-if="s.kind" class="dx-run__kind">{{ s.kind }}</span>
        </span>
        <span class="dx-run__track" aria-hidden="true">
          <span class="dx-run__bar" :style="bar(s)" />
        </span>
        <span class="dx-run__meta">
          <span class="dx-run__state">{{ STATE_LABEL[s.state] }}</span>
          <span v-if="s.durationMs !== undefined">{{ formatMs(s.durationMs) }}</span>
          <span class="dx-run__sr">, started at {{ formatMs(s.startMs) }}</span>
        </span>
        <span v-if="s.detail" class="dx-run__detail">{{ s.detail }}</span>
      </li>
    </ol>
  </section>
</template>

<style>
.dx-run {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 15px;
  border: 1px solid var(--dx-line);
  border-radius: var(--dx-radius-lg);
  background: var(--dx-paper);
  color: var(--dx-ink);
}
.dx-run__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}
.dx-run__title {
  margin: 0;
  font-size: 13.5px;
  font-weight: 640;
}
.dx-run__total {
  font-family: var(--dx-mono);
  font-size: 11.5px;
  color: var(--dx-muted);
}
.dx-run__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.dx-run__row {
  display: grid;
  grid-template-columns: minmax(0, 150px) minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 12px;
  row-gap: 2px;
  font-size: 12.5px;
}
.dx-run__label {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.dx-run__name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dx-run__kind {
  flex: none;
  font-family: var(--dx-mono);
  font-size: 10px;
  color: var(--dx-muted);
}
.dx-run__track {
  position: relative;
  height: 8px;
  border-radius: 999px;
  background: var(--dx-surface-subtle);
}
.dx-run__bar {
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 999px;
  background: var(--dx-border-strong);
}
.dx-run__row[data-state="done"] .dx-run__bar {
  background: var(--dx-success-solid);
}
.dx-run__row[data-state="error"] .dx-run__bar {
  background: var(--dx-danger-solid);
}
.dx-run__row[data-state="running"] .dx-run__bar {
  background: repeating-linear-gradient(-45deg, var(--dx-accent) 0 6px, var(--dx-accent-secondary) 6px 12px);
  background-size: 17px 17px;
  animation: dx-run-stripes 0.8s linear infinite;
}
.dx-run__row[data-state="skipped"] .dx-run__name,
.dx-run__row[data-state="pending"] .dx-run__name {
  color: var(--dx-muted);
}
.dx-run__meta {
  display: flex;
  gap: 8px;
  font-family: var(--dx-mono);
  font-size: 11px;
  color: var(--dx-muted);
  white-space: nowrap;
}
.dx-run__row[data-state="error"] .dx-run__state {
  color: var(--dx-danger);
}
.dx-run__row[data-state="running"] .dx-run__state {
  color: var(--dx-accent-ink);
}
.dx-run__detail {
  grid-column: 2 / -1;
  font-family: var(--dx-mono);
  font-size: 11px;
  color: var(--dx-muted);
}
.dx-run__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
@keyframes dx-run-stripes {
  to {
    background-position: 17px 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dx-run__row[data-state="running"] .dx-run__bar {
    animation: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-run { corner-shape: squircle; border-radius: calc(var(--dx-radius-lg) * 1.75); }
  .dx-run__track { corner-shape: round; border-radius: 999px; }
  .dx-run__bar { corner-shape: round; border-radius: 999px; }
}
/* squircle:end */
</style>
