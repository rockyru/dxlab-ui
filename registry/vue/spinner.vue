<script setup lang="ts">
import { computed } from "vue";

export type DxSpinnerSize = "sm" | "md" | "lg";

const props = withDefaults(
  defineProps<{
    /** "sm" (16px), "md" (24px), "lg" (36px), or a number of pixels. */
    size?: DxSpinnerSize | number;
    /** Accessible text announced to screen readers. */
    label?: string;
  }>(),
  { size: "md", label: "Loading" },
);

const SIZES: Record<DxSpinnerSize, number> = { sm: 16, md: 24, lg: 36 };
const px = computed(() => (typeof props.size === "number" ? props.size : SIZES[props.size] ?? 24));
</script>

<template>
  <span class="dx-spinner" role="status">
    <svg
      class="dx-spinner__svg"
      :width="px"
      :height="px"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.5"
      stroke-linecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="9" opacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" />
    </svg>
    <span class="dx-spinner__label">{{ props.label }}</span>
  </span>
</template>

<style>
.dx-spinner {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: inherit;
  line-height: 0;
}
.dx-spinner__svg {
  flex: none;
  animation: dx-spinner-spin 0.8s linear infinite;
}
.dx-spinner__label {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
@keyframes dx-spinner-spin {
  to { transform: rotate(360deg); }
}
@media (prefers-reduced-motion: reduce) {
  .dx-spinner__svg { animation-duration: 2.4s; }
}
</style>
