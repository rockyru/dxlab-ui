<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    label: string;
    value: string;
    delta?: string;
    trend?: "up" | "down" | "flat";
    caption?: string;
    sparkline?: number[];
  }>(),
  {
    delta: "",
    trend: "up",
    caption: "vs. previous 30 days",
    sparkline: () => [24, 32, 28, 45, 42, 58, 66, 74],
  },
);

const sparkPath = computed(() => {
  const pts = props.sparkline;
  if (!pts.length) return "";
  const min = Math.min(...pts);
  const max = Math.max(...pts);
  const range = max - min || 1;
  const w = 88;
  const h = 28;
  return pts
    .map((val, idx) => {
      const x = pts.length === 1 ? w / 2 : (idx / (pts.length - 1)) * w;
      const y = h - ((val - min) / range) * (h - 4) - 2;
      return `${idx === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
});
</script>

<template>
  <article class="dx-metric">
    <div class="dx-metric-top">
      <span class="dx-metric-label">{{ props.label }}</span>
      <slot name="badge" />
    </div>

    <div class="dx-metric-main">
      <strong class="dx-metric-value">{{ props.value }}</strong>
      <svg
        v-if="sparkPath"
        class="dx-metric-spark"
        viewBox="0 0 88 32"
        fill="none"
        aria-hidden="true"
      >
        <path
          :d="sparkPath"
          :stroke="
            props.trend === 'down'
              ? 'var(--dx-danger)'
              : 'var(--dx-accent)'
          "
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </div>

    <div v-if="props.delta || props.caption" class="dx-metric-foot">
      <span
        v-if="props.delta"
        :class="['dx-metric-delta', `is-${props.trend}`]"
      >
        {{ props.delta }}
      </span>
      <span v-if="props.caption">{{ props.caption }}</span>
    </div>
  </article>
</template>
