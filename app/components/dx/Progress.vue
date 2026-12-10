<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    value: number;
    max?: number;
    label?: string;
    tone?: "accent" | "ink" | "success";
    showValue?: boolean;
  }>(),
  {
    max: 100,
    label: "",
    tone: "accent",
    showValue: true,
  },
);

const percent = computed(() => {
  const safeMax = props.max > 0 ? props.max : 100;
  return Math.max(0, Math.min(100, Math.round((props.value / safeMax) * 100)));
});
</script>

<template>
  <div
    :class="[
      'dx-progress',
      props.tone !== 'accent' ? `dx-progress-${props.tone}` : '',
    ]"
  >
    <div v-if="props.label || props.showValue" class="dx-progress-head">
      <span v-if="props.label" class="dx-progress-label">{{ props.label }}</span>
      <span v-if="props.showValue" class="dx-progress-val">{{ percent }}%</span>
    </div>
    <div
      class="dx-progress-track"
      role="progressbar"
      :aria-label="props.label || 'Progress'"
      :aria-valuenow="percent"
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <div class="dx-progress-fill" :style="{ width: `${percent}%` }" />
    </div>
  </div>
</template>
