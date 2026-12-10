<script setup lang="ts">
import {
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastRoot,
  ToastTitle,
  ToastViewport,
} from "reka-ui";

export type DxToastVariant = "default" | "success" | "warning" | "danger";

const props = withDefaults(
  defineProps<{
    title: string;
    description?: string;
    variant?: DxToastVariant;
    /** Optional action button label (e.g. "Undo"). Emits `action` when pressed. */
    actionLabel?: string;
    /** Screen-reader alternative for the action. Defaults to `actionLabel`. */
    actionAltText?: string;
    /** Milliseconds before the toast closes itself. */
    duration?: number;
    closeLabel?: string;
  }>(),
  { description: "", variant: "default", actionLabel: "", duration: 5000, closeLabel: "Dismiss notification" },
);

const emit = defineEmits<{ action: [] }>();

const open = defineModel<boolean>("open", { default: false });
</script>

<template>
  <ToastProvider :duration="props.duration">
    <ToastRoot
      v-model:open="open"
      class="dx-toast"
      :data-variant="props.variant"
    >
      <span class="dx-toast__dot" aria-hidden="true" />
      <div class="dx-toast__copy">
        <ToastTitle class="dx-toast__title">{{ props.title }}</ToastTitle>
        <ToastDescription v-if="props.description" class="dx-toast__desc">
          {{ props.description }}
        </ToastDescription>
      </div>
      <ToastAction
        v-if="props.actionLabel"
        class="dx-toast__action"
        :alt-text="props.actionAltText || props.actionLabel"
        @click="emit('action')"
      >
        {{ props.actionLabel }}
      </ToastAction>
      <ToastClose class="dx-toast__close" :aria-label="props.closeLabel">
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        </svg>
      </ToastClose>
    </ToastRoot>
    <ToastViewport class="dx-toast__viewport" />
  </ToastProvider>
</template>

<style>
.dx-toast__viewport {
  position: fixed;
  right: 0;
  bottom: 0;
  z-index: 80;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: min(380px, 100vw);
  max-width: 100vw;
  margin: 0;
  padding: 20px;
  list-style: none;
  outline: none;
}
.dx-toast {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 12px 11px 14px;
  border: 1px solid var(--dx-inverse-line, #2e2825);
  border-radius: var(--dx-radius-lg, 10px);
  background: var(--dx-inverse-bg, #181513);
  color: var(--dx-inverse-ink, #ffffff);
  box-shadow: 0 14px 30px rgba(24, 20, 18, 0.28);
}
.dx-toast:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
.dx-toast[data-state="open"] {
  animation: dx-toast-in 0.24s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-toast[data-state="closed"] {
  animation: dx-toast-out 0.16s ease-in;
}
.dx-toast[data-swipe="move"] {
  transform: translateX(var(--reka-toast-swipe-move-x, 0));
}
.dx-toast[data-swipe="cancel"] {
  transform: translateX(0);
  transition: transform 0.2s ease-out;
}
.dx-toast[data-swipe="end"] {
  animation: dx-toast-swipe-out 0.16s ease-out;
}
.dx-toast__dot {
  flex-shrink: 0;
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--dx-accent, #ff5722);
}
.dx-toast[data-variant="success"] .dx-toast__dot {
  background: var(--dx-success-solid, #22c55e);
}
.dx-toast[data-variant="warning"] .dx-toast__dot {
  background: var(--dx-warning-solid, #f59e0b);
}
.dx-toast[data-variant="danger"] .dx-toast__dot {
  background: var(--dx-danger-solid, #ef4444);
}
.dx-toast__copy {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.dx-toast__title {
  font-size: 13px;
  font-weight: 620;
}
.dx-toast__desc {
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
}
.dx-toast__action {
  flex-shrink: 0;
  padding: 4px 8px;
  border: 0;
  border-radius: var(--dx-radius-sm, 5px);
  background: transparent;
  color: var(--dx-accent-secondary, #ff9254);
  font: inherit;
  font-size: 12px;
  font-weight: 650;
  cursor: pointer;
}
.dx-toast__action:hover {
  background: rgba(255, 255, 255, 0.08);
}
.dx-toast__close {
  display: inline-flex;
  flex-shrink: 0;
  padding: 4px;
  border: 0;
  border-radius: var(--dx-radius-sm, 5px);
  background: transparent;
  color: rgba(255, 255, 255, 0.55);
  cursor: pointer;
}
.dx-toast__close:hover {
  background: rgba(255, 255, 255, 0.08);
  color: var(--dx-inverse-ink, #ffffff);
}
.dx-toast__action:focus-visible,
.dx-toast__close:focus-visible {
  outline: 2px solid var(--dx-accent-secondary, #ff9254);
  outline-offset: 1px;
}
@keyframes dx-toast-in {
  from { opacity: 0; transform: translateY(12px) scale(0.98); }
}
@keyframes dx-toast-out {
  to { opacity: 0; transform: translateX(16px); }
}
@keyframes dx-toast-swipe-out {
  from { transform: translateX(var(--reka-toast-swipe-end-x, 0)); }
  to { opacity: 0; transform: translateX(100%); }
}
@media (prefers-reduced-motion: reduce) {
  .dx-toast[data-state],
  .dx-toast[data-swipe] {
    animation: none;
    transition: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-toast { corner-shape: squircle; border-radius: calc(var(--dx-radius-lg, 10px) * 1.75); }
  .dx-toast__dot { corner-shape: round; border-radius: 999px; }
  .dx-toast__action { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
  .dx-toast__close { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
}
/* squircle:end */
</style>
