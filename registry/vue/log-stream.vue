<script setup lang="ts">
import { computed, nextTick, ref, useId, watch } from "vue";
import DxButton from "./button.vue";

export type DxLogLevel = "debug" | "info" | "warn" | "error";

export interface DxLogLine {
  id: string;
  message: string;
  level?: DxLogLevel;
  /** Timestamp, already formatted. */
  ts?: string;
  /** Where the line came from, e.g. a service or agent name. */
  source?: string;
}

const props = withDefaults(
  defineProps<{
    lines: DxLogLine[];
    title?: string;
    /** Shows a live indicator while lines are still arriving. */
    live?: boolean;
    /** Height of the scrolling area, in px. */
    maxHeight?: number;
    emptyText?: string;
  }>(),
  { title: "Logs", live: false, maxHeight: 280, emptyText: "No log lines yet." },
);

const LEVELS: DxLogLevel[] = ["debug", "info", "warn", "error"];
const titleId = useId();
const viewport = ref<HTMLElement | null>(null);
const hidden = ref([] as DxLogLevel[]);
// Follows the newest line until the reader scrolls up.
const follow = ref(true);

const counts = computed(() => {
  const c = { debug: 0, info: 0, warn: 0, error: 0 };
  for (const l of props.lines) c[l.level ?? "info"]++;
  return c;
});
const visible = computed(() => props.lines.filter((l) => !hidden.value.includes(l.level ?? "info")));

function toggle(level: DxLogLevel) {
  hidden.value = hidden.value.includes(level) ? hidden.value.filter((l) => l !== level) : [...hidden.value, level];
}
function toBottom() {
  const el = viewport.value;
  if (el) el.scrollTop = el.scrollHeight;
}
function onScroll() {
  const el = viewport.value;
  if (el) follow.value = el.scrollHeight - el.scrollTop - el.clientHeight < 8;
}
function jump() {
  follow.value = true;
  toBottom();
}

watch(
  () => [visible.value.length, props.lines[props.lines.length - 1]?.id],
  () => {
    if (follow.value) nextTick(toBottom);
  },
  { immediate: true },
);
</script>

<template>
  <section class="dx-logs" :aria-labelledby="titleId">
    <header class="dx-logs__head">
      <h3 :id="titleId" class="dx-logs__title">
        {{ props.title }}
        <span v-if="props.live" class="dx-logs__live"><span class="dx-logs__dot" aria-hidden="true" />Live</span>
      </h3>
      <div class="dx-logs__filters" role="group" aria-label="Show levels">
        <button
          v-for="level in LEVELS"
          :key="level"
          type="button"
          class="dx-logs__filter"
          :data-level="level"
          :aria-pressed="!hidden.includes(level)"
          @click="toggle(level)"
        >
          {{ level }} <span class="dx-logs__count">{{ counts[level] }}</span>
        </button>
      </div>
    </header>
    <div
      ref="viewport"
      class="dx-logs__viewport"
      role="log"
      :aria-labelledby="titleId"
      tabindex="0"
      :style="{ maxHeight: `${props.maxHeight}px` }"
      @scroll="onScroll"
    >
      <p v-if="!visible.length" class="dx-logs__empty">{{ props.emptyText }}</p>
      <div v-for="l in visible" :key="l.id" class="dx-logs__line" :data-level="l.level ?? 'info'">
        <span v-if="l.ts" class="dx-logs__ts">{{ l.ts }}</span>
        <span class="dx-logs__level">{{ l.level ?? "info" }}</span>
        <span v-if="l.source" class="dx-logs__source">{{ l.source }}</span>
        <span class="dx-logs__msg">{{ l.message }}</span>
      </div>
    </div>
    <footer v-if="!follow" class="dx-logs__foot">
      <DxButton variant="ghost" size="sm" @click="jump">Jump to latest</DxButton>
    </footer>
  </section>
</template>

<style>
.dx-logs {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 15px;
  border: 1px solid var(--dx-line);
  border-radius: var(--dx-radius-lg);
  background: var(--dx-paper);
  color: var(--dx-ink);
}
.dx-logs__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
}
.dx-logs__title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-size: 13.5px;
  font-weight: 640;
}
.dx-logs__live {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 600;
  color: var(--dx-success);
}
.dx-logs__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dx-success-solid);
  animation: dx-logs-pulse 1.6s ease-in-out infinite;
}
@keyframes dx-logs-pulse {
  50% {
    opacity: 0.35;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dx-logs__dot {
    animation: none;
  }
}
.dx-logs__filters {
  display: flex;
  gap: 4px;
}
.dx-logs__filter {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border: 1px solid var(--dx-line);
  border-radius: var(--dx-radius-sm);
  background: transparent;
  color: var(--dx-muted);
  font: inherit;
  font-family: var(--dx-mono);
  font-size: 11px;
  cursor: pointer;
}
.dx-logs__filter[aria-pressed="true"] {
  border-color: var(--dx-border-strong);
  background: var(--dx-surface-subtle);
  color: var(--dx-ink);
}
.dx-logs__filter[aria-pressed="false"] {
  text-decoration: line-through;
}
.dx-logs__filter:focus-visible {
  outline: 2px solid var(--dx-accent);
  outline-offset: 1px;
}
.dx-logs__count {
  color: var(--dx-muted);
}
.dx-logs__viewport {
  overflow: auto;
  padding: 6px 0;
  border: 1px solid var(--dx-line);
  border-radius: var(--dx-radius-md);
  background: var(--dx-surface-subtle);
  font-family: var(--dx-mono);
  font-size: 12px;
  line-height: 1.55;
}
.dx-logs__viewport:focus-visible {
  outline: 2px solid var(--dx-accent);
  outline-offset: 1px;
}
.dx-logs__empty {
  margin: 0;
  padding: 10px 12px;
  color: var(--dx-muted);
}
.dx-logs__line {
  display: flex;
  gap: 10px;
  padding: 1px 12px;
}
.dx-logs__line[data-level="warn"] {
  background: var(--dx-warning-bg);
}
.dx-logs__line[data-level="error"] {
  background: var(--dx-danger-bg);
}
.dx-logs__ts,
.dx-logs__source {
  flex: none;
  color: var(--dx-muted);
}
.dx-logs__level {
  flex: none;
  width: 5ch;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--dx-muted);
}
.dx-logs__line[data-level="info"] .dx-logs__level {
  color: var(--dx-ink);
}
.dx-logs__line[data-level="warn"] .dx-logs__level {
  color: var(--dx-warning);
}
.dx-logs__line[data-level="error"] .dx-logs__level {
  color: var(--dx-danger);
}
.dx-logs__msg {
  min-width: 0;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.dx-logs__foot {
  display: flex;
  justify-content: flex-end;
  margin-top: -4px;
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-logs { corner-shape: squircle; border-radius: calc(var(--dx-radius-lg) * 1.75); }
  .dx-logs__dot { corner-shape: round; border-radius: 50%; }
  .dx-logs__filter { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm) * 1.75); }
  .dx-logs__viewport { corner-shape: squircle; border-radius: calc(var(--dx-radius-md) * 1.75); }
}
/* squircle:end */
</style>
