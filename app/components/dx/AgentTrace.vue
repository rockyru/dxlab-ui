<script setup lang="ts">
export interface DxAgentStepItem {
  label: string;
  detail?: string;
  status: "done" | "running" | "pending";
}

withDefaults(
  defineProps<{
    title?: string;
    elapsed?: string;
    steps?: DxAgentStepItem[];
  }>(),
  {
    title: "Agent execution trace",
    elapsed: "1.4s",
    steps: () => [
      {
        label: "Read design tokens in dxlab-ui.css",
        detail: "42 tokens",
        status: "done",
      },
      {
        label: "Synthesize accessible Vue SFC",
        detail: "DxMetricCard.vue",
        status: "running",
      },
      {
        label: "Verify WCAG AA contrast & typecheck",
        detail: "queued",
        status: "pending",
      },
    ],
  },
);
</script>

<template>
  <section class="dx-trace" aria-label="Agent workflow status">
    <header class="dx-trace-head">
      <span class="dx-trace-title">
        <UiIcon name="spark" :size="14" />
        <span>{{ title }}</span>
      </span>
      <DxBadge v-if="elapsed" tone="accent" mono>{{ elapsed }}</DxBadge>
    </header>

    <ol class="dx-trace-list">
      <li
        v-for="(step, idx) in steps"
        :key="`${step.label}-${idx}`"
        :class="['dx-trace-step', `is-${step.status}`]"
      >
        <span class="dx-trace-indicator" aria-hidden="true">
          <UiIcon v-if="step.status === 'done'" name="check" :size="10" />
          <span v-else-if="step.status === 'running'" class="dx-badge-dot" />
          <span v-else>·</span>
        </span>
        <span class="dx-trace-label">{{ step.label }}</span>
        <span v-if="step.detail" class="dx-trace-detail">{{ step.detail }}</span>
      </li>
    </ol>
  </section>
</template>
