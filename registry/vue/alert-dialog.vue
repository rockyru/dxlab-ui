<script setup lang="ts">
import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogRoot,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "reka-ui";

const props = withDefaults(
  defineProps<{
    title: string;
    description?: string;
    actionLabel?: string;
    cancelLabel?: string;
    /** "danger" styles the action for destructive, irreversible steps. */
    tone?: "default" | "danger";
  }>(),
  { description: "", actionLabel: "Continue", cancelLabel: "Cancel", tone: "default" },
);

const emit = defineEmits<{ action: []; cancel: [] }>();

const open = defineModel<boolean>("open", { default: false });
</script>

<template>
  <AlertDialogRoot v-model:open="open">
    <AlertDialogTrigger v-if="$slots.trigger" as-child>
      <slot name="trigger" />
    </AlertDialogTrigger>
    <AlertDialogPortal>
      <AlertDialogOverlay class="dx-alert-dialog__overlay" />
      <AlertDialogContent
        class="dx-alert-dialog"
        :data-tone="props.tone"
        v-bind="props.description ? {} : { 'aria-describedby': undefined }"
      >
        <span v-if="props.tone === 'danger'" class="dx-alert-dialog__icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 9v4M12 17h.01" />
            <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
          </svg>
        </span>
        <div class="dx-alert-dialog__text">
          <AlertDialogTitle class="dx-alert-dialog__title">{{ props.title }}</AlertDialogTitle>
          <AlertDialogDescription v-if="props.description" class="dx-alert-dialog__desc">
            {{ props.description }}
          </AlertDialogDescription>
          <div v-if="$slots.default" class="dx-alert-dialog__body">
            <slot />
          </div>
        </div>
        <footer class="dx-alert-dialog__foot">
          <AlertDialogCancel class="dx-alert-dialog__btn" @click="emit('cancel')">
            {{ props.cancelLabel }}
          </AlertDialogCancel>
          <AlertDialogAction
            class="dx-alert-dialog__btn dx-alert-dialog__btn--action"
            @click="emit('action')"
          >
            {{ props.actionLabel }}
          </AlertDialogAction>
        </footer>
      </AlertDialogContent>
    </AlertDialogPortal>
  </AlertDialogRoot>
</template>

<style>
.dx-alert-dialog__overlay {
  position: fixed;
  inset: 0;
  z-index: 70;
  background: rgba(24, 20, 18, 0.48);
  backdrop-filter: blur(4px);
}
.dx-alert-dialog__overlay[data-state="open"] {
  animation: dx-alert-dialog-fade-in 0.18s ease-out;
}
.dx-alert-dialog__overlay[data-state="closed"] {
  animation: dx-alert-dialog-fade-out 0.14s ease-in;
}
.dx-alert-dialog {
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 71;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 14px;
  width: min(440px, calc(100vw - 40px));
  max-height: calc(100dvh - 40px);
  padding: 20px 20px 16px;
  border: 1px solid var(--dx-line, #ede4dd);
  border-radius: var(--dx-radius-lg, 10px);
  background: var(--dx-paper, #ffffff);
  color: var(--dx-ink, #211c19);
  box-shadow: 0 24px 64px rgba(24, 20, 18, 0.24);
  overflow-y: auto;
  transform: translate(-50%, -50%);
}
.dx-alert-dialog:focus {
  outline: none;
}
.dx-alert-dialog[data-state="open"] {
  animation: dx-alert-dialog-in 0.22s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-alert-dialog[data-state="closed"] {
  animation: dx-alert-dialog-out 0.14s ease-in;
}
.dx-alert-dialog__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background: var(--dx-danger-bg, #fef2f2);
  color: var(--dx-danger, #c2271a);
}
.dx-alert-dialog__text {
  grid-column: 2;
  min-width: 0;
}
.dx-alert-dialog:not([data-tone="danger"]) .dx-alert-dialog__text {
  grid-column: 1 / -1;
}
.dx-alert-dialog__title {
  margin: 0;
  font-size: 16px;
  font-weight: 630;
}
.dx-alert-dialog__desc {
  margin: 5px 0 0;
  color: var(--dx-muted, #665b54);
  font-size: 13px;
  line-height: 1.5;
}
.dx-alert-dialog__body {
  margin-top: 10px;
  font-size: 13px;
}
.dx-alert-dialog__foot {
  display: flex;
  grid-column: 1 / -1;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 4px;
}
.dx-alert-dialog__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 32px;
  padding: 6px 14px;
  border: 1px solid var(--dx-border-strong, #d9ccc3);
  border-radius: var(--dx-radius-md, 8px);
  background: var(--dx-paper, #ffffff);
  color: var(--dx-ink, #211c19);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s, border-color 0.15s, box-shadow 0.15s;
}
.dx-alert-dialog__btn:hover {
  background: var(--dx-recess, #f5efe9);
}
.dx-alert-dialog__btn:focus-visible {
  outline: none;
  border-color: var(--dx-accent, #ff5722);
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
.dx-alert-dialog__btn--action {
  border-color: transparent;
  background: var(--dx-accent-fill, var(--dx-accent, #c43c0e));
  color: var(--dx-on-accent, #ffffff);
}
.dx-alert-dialog__btn--action:hover {
  background: color-mix(in oklab, var(--dx-accent-fill, var(--dx-accent, #c43c0e)), black 12%);
}
.dx-alert-dialog[data-tone="danger"] .dx-alert-dialog__btn--action {
  background: color-mix(in oklab, var(--dx-danger-solid, #ef4444), black 30%);
  color: var(--dx-inverse-ink, #ffffff);
}
.dx-alert-dialog[data-tone="danger"] .dx-alert-dialog__btn--action:hover {
  background: color-mix(in oklab, var(--dx-danger-solid, #ef4444), black 40%);
}
.dx-alert-dialog__btn--action:focus-visible {
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
@keyframes dx-alert-dialog-fade-in {
  from { opacity: 0; }
}
@keyframes dx-alert-dialog-fade-out {
  to { opacity: 0; }
}
@keyframes dx-alert-dialog-in {
  from { opacity: 0; transform: translate(-50%, -48%) scale(0.97); }
}
@keyframes dx-alert-dialog-out {
  to { opacity: 0; transform: translate(-50%, -49%) scale(0.98); }
}
@media (prefers-reduced-motion: reduce) {
  .dx-alert-dialog__overlay[data-state],
  .dx-alert-dialog[data-state] {
    animation: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-alert-dialog { corner-shape: squircle; border-radius: calc(var(--dx-radius-lg, 10px) * 1.75); }
  .dx-alert-dialog__icon { corner-shape: round; border-radius: 999px; }
  .dx-alert-dialog__btn { corner-shape: squircle; border-radius: calc(var(--dx-radius-md, 8px) * 1.75); }
}
/* squircle:end */
</style>
