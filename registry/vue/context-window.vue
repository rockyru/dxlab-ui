<script setup lang="ts">
import { computed, useId } from "vue";
import DxButton from "./button.vue";

export type DxContextKind = "system" | "tools" | "files" | "messages" | "other";

export interface DxContextSegment {
  id: string;
  label: string;
  tokens: number;
  kind?: DxContextKind;
}

const props = withDefaults(
  defineProps<{
    segments: DxContextSegment[];
    /** The model's context window, in tokens. */
    limit: number;
    /** Tokens held back for the reply. */
    reservedOutputTokens?: number;
    /** Share of the window (0–1) at which the meter turns amber. */
    warnAt?: number;
    model?: string;
    title?: string;
    /** Shows a compact button once the warning level is reached. */
    compactable?: boolean;
    compactLabel?: string;
  }>(),
  {
    reservedOutputTokens: 0,
    warnAt: 0.8,
    model: "",
    title: "Context window",
    compactable: false,
    compactLabel: "Compact context",
  },
);
const emit = defineEmits<{ compact: [] }>();

const titleId = useId();
const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

const parts = computed(() =>
  props.segments.map((s) => ({ ...s, tokens: Math.max(0, s.tokens), kind: s.kind ?? "other" })),
);
const used = computed(() => parts.value.reduce((a, s) => a + s.tokens, 0));
const reserved = computed(() => Math.max(0, props.reservedOutputTokens));
const limit = computed(() => Math.max(0, props.limit));
const taken = computed(() => used.value + reserved.value);
const free = computed(() => Math.max(0, limit.value - taken.value));
// Bars are drawn against the larger of the window and what is in it, so an overflow never spills out.
const scale = computed(() => Math.max(limit.value, taken.value));
const width = (v: number) => (scale.value ? `${(v / scale.value) * 100}%` : "0%");
const fill = computed(() => (limit.value ? taken.value / limit.value : taken.value > 0 ? Infinity : 0));
const pct = computed(() => (fill.value === Infinity ? 100 : Math.round(fill.value * 100)));
const tone = computed(() => (fill.value >= 1 ? "danger" : fill.value >= props.warnAt ? "warning" : "ok"));
const share = (v: number) => (limit.value ? `${Math.round((v / limit.value) * 100)}%` : "—");
const valueText = computed(() =>
  fill.value >= 1
    ? `Full: ${compact.format(taken.value)} of ${compact.format(limit.value)} tokens`
    : `${pct.value}% of ${compact.format(limit.value)} tokens used`,
);
</script>

<template>
  <section class="dx-context" :aria-labelledby="titleId" :data-tone="tone">
    <header class="dx-context__head">
      <h3 :id="titleId" class="dx-context__title">{{ props.title }}</h3>
      <span v-if="props.model" class="dx-context__model">{{ props.model }}</span>
    </header>
    <p class="dx-context__total">
      <strong>{{ compact.format(taken) }}</strong> of {{ compact.format(limit) }} tokens
      <span class="dx-context__pct">· {{ pct }}%</span>
    </p>
    <div
      class="dx-context__bar"
      role="meter"
      aria-label="Context used"
      :aria-valuenow="Math.min(100, pct)"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-valuetext="valueText"
    >
      <span
        v-for="s in parts"
        v-show="s.tokens > 0"
        :key="s.id"
        class="dx-context__seg"
        :data-kind="s.kind"
        :style="{ width: width(s.tokens) }"
      />
      <span v-if="reserved > 0" class="dx-context__seg" data-kind="reserved" :style="{ width: width(reserved) }" />
    </div>
    <ul class="dx-context__legend">
      <li v-for="s in parts" :key="s.id" class="dx-context__item" :data-kind="s.kind">
        <span class="dx-context__swatch" aria-hidden="true" />
        <span class="dx-context__label">{{ s.label }}</span>
        <span class="dx-context__num">{{ compact.format(s.tokens) }}</span>
        <span class="dx-context__share">{{ share(s.tokens) }}</span>
      </li>
      <li v-if="reserved > 0" class="dx-context__item" data-kind="reserved">
        <span class="dx-context__swatch" aria-hidden="true" />
        <span class="dx-context__label">Reserved for output</span>
        <span class="dx-context__num">{{ compact.format(reserved) }}</span>
        <span class="dx-context__share">{{ share(reserved) }}</span>
      </li>
      <li class="dx-context__item" data-kind="free">
        <span class="dx-context__swatch" aria-hidden="true" />
        <span class="dx-context__label">Free</span>
        <span class="dx-context__num">{{ compact.format(free) }}</span>
        <span class="dx-context__share">{{ share(free) }}</span>
      </li>
    </ul>
    <footer v-if="props.compactable && tone !== 'ok'" class="dx-context__foot">
      <span class="dx-context__hint">{{ tone === "danger" ? "The window is full." : "The window is nearly full." }}</span>
      <DxButton variant="secondary" size="sm" @click="emit('compact')">{{ props.compactLabel }}</DxButton>
    </footer>
  </section>
</template>

<style>
.dx-context {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 15px;
  border: 1px solid var(--dx-line);
  border-radius: var(--dx-radius-lg);
  background: var(--dx-paper);
  color: var(--dx-ink);
}
.dx-context__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.dx-context__title {
  margin: 0;
  font-size: 13.5px;
  font-weight: 640;
}
.dx-context__model {
  font-family: var(--dx-mono);
  font-size: 11px;
  color: var(--dx-muted);
}
.dx-context__total {
  margin: 0;
  font-size: 12.5px;
  color: var(--dx-muted);
}
.dx-context__total strong {
  font-size: 20px;
  font-weight: 680;
  color: var(--dx-ink);
  font-variant-numeric: tabular-nums;
}
.dx-context[data-tone="warning"] .dx-context__pct {
  color: var(--dx-warning);
  font-weight: 600;
}
.dx-context[data-tone="danger"] .dx-context__pct {
  color: var(--dx-danger);
  font-weight: 600;
}
.dx-context__bar {
  display: flex;
  height: 12px;
  gap: 2px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--dx-surface-subtle);
  box-shadow: inset 0 0 0 1px var(--dx-line);
}
.dx-context__seg {
  height: 100%;
}
.dx-context__seg,
.dx-context__swatch {
  background: var(--dx-border-strong);
}
.dx-context__seg[data-kind="system"],
[data-kind="system"] > .dx-context__swatch {
  background: var(--dx-ink);
}
.dx-context__seg[data-kind="tools"],
[data-kind="tools"] > .dx-context__swatch {
  background: var(--dx-accent-secondary);
}
.dx-context__seg[data-kind="files"],
[data-kind="files"] > .dx-context__swatch {
  background: var(--dx-muted);
}
.dx-context__seg[data-kind="messages"],
[data-kind="messages"] > .dx-context__swatch {
  background: var(--dx-accent);
}
.dx-context__seg[data-kind="reserved"],
[data-kind="reserved"] > .dx-context__swatch {
  background: repeating-linear-gradient(135deg, var(--dx-border-strong) 0 3px, transparent 3px 6px);
}
[data-kind="free"] > .dx-context__swatch {
  background: var(--dx-surface-subtle);
  box-shadow: inset 0 0 0 1px var(--dx-border-strong);
}
.dx-context__legend {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.dx-context__item {
  display: grid;
  grid-template-columns: 8px minmax(0, 1fr) auto 3.5em;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}
.dx-context__swatch {
  width: 8px;
  height: 8px;
  border-radius: 2px;
}
.dx-context__label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dx-context__num {
  font-family: var(--dx-mono);
  font-weight: 600;
}
.dx-context__share {
  text-align: right;
  font-family: var(--dx-mono);
  color: var(--dx-muted);
}
.dx-context__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--dx-line);
}
.dx-context__hint {
  font-size: 12px;
  color: var(--dx-muted);
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-context { corner-shape: squircle; border-radius: calc(var(--dx-radius-lg) * 1.75); }
  .dx-context__bar { corner-shape: round; border-radius: 999px; }
  .dx-context__swatch { corner-shape: squircle; border-radius: calc(2px * 1.75); }
}
/* squircle:end */
</style>
