<script setup lang="ts">
export interface DxChartPoint {
  label: string;
  value: number;
  formatted?: string;
}

const props = withDefaults(
  defineProps<{
    title: string;
    subtitle?: string;
    unit?: string;
    series?: DxChartPoint[];
  }>(),
  {
    subtitle: "Interactive hover inspection",
    unit: "",
    series: () => [
      { label: "Mon", value: 42 },
      { label: "Tue", value: 64 },
      { label: "Wed", value: 58 },
      { label: "Thu", value: 86 },
      { label: "Fri", value: 94 },
      { label: "Sat", value: 71 },
      { label: "Sun", value: 108 },
    ],
  },
);

const activeIndex = ref(Math.max(0, props.series.length - 1));

watch(
  () => props.series.length,
  (len) => {
    if (activeIndex.value >= len) {
      activeIndex.value = Math.max(0, len - 1);
    }
  },
);

const maxVal = computed(() =>
  Math.max(1, ...props.series.map((pt) => pt.value)),
);

const activePoint = computed(
  () => props.series[activeIndex.value] ?? props.series[0],
);
</script>

<template>
  <section class="dx-chart-card">
    <header class="dx-chart-head">
      <div>
        <h3 class="dx-chart-title">{{ props.title }}</h3>
        <p v-if="props.subtitle" class="dx-chart-sub">{{ props.subtitle }}</p>
      </div>
      <div v-if="activePoint" class="dx-chart-readout">
        <strong>
          {{
            activePoint.formatted ??
            `${activePoint.value}${props.unit ? ` ${props.unit}` : ""}`
          }}
        </strong>
        <span>{{ activePoint.label }}</span>
      </div>
    </header>

    <div class="dx-chart-bars" role="list" :aria-label="props.title">
      <div
        v-for="(pt, idx) in props.series"
        :key="pt.label"
        role="listitem"
        tabindex="0"
        :class="['dx-chart-col', { 'is-active': idx === activeIndex }]"
        @mouseenter="activeIndex = idx"
        @focus="activeIndex = idx"
        @click="activeIndex = idx"
      >
        <div
          class="dx-chart-bar"
          :style="{
            height: `${Math.max(10, Math.round((pt.value / maxVal) * 100))}%`,
          }"
        />
      </div>
    </div>

    <div class="dx-chart-x" aria-hidden="true">
      <span v-for="pt in props.series" :key="pt.label">{{ pt.label }}</span>
    </div>
  </section>
</template>
