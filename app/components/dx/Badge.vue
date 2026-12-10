<script setup lang="ts">
export type DxBadgeTone =
  | "neutral"
  | "accent"
  | "ink"
  | "success"
  | "warning"
  | "danger";

withDefaults(
  defineProps<{
    tone?: DxBadgeTone;
    dot?: boolean;
    pulse?: boolean;
    mono?: boolean;
  }>(),
  {
    tone: "neutral",
    dot: false,
    pulse: false,
    mono: false,
  },
);
</script>

<template>
  <span
    :class="[
      'dx-badge',
      tone !== 'neutral' ? `dx-badge-${tone}` : '',
      { 'dx-badge-pulse': pulse && dot, 'dx-badge-mono': mono },
    ]"
  >
    <span v-if="dot" class="dx-badge-dot" aria-hidden="true" />
    <slot />
  </span>
</template>
