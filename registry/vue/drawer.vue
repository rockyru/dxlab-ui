<script setup lang="ts">
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
} from "reka-ui";

export type DxDrawerSide = "right" | "left" | "bottom" | "top";

const props = withDefaults(
  defineProps<{
    title: string;
    description?: string;
    side?: DxDrawerSide;
    /** Close when the backdrop is clicked or Escape is pressed. */
    dismissible?: boolean;
    closeLabel?: string;
  }>(),
  { description: "", side: "right", dismissible: true, closeLabel: "Close drawer" },
);

const open = defineModel<boolean>("open", { default: false });

function close() {
  open.value = false;
}

function guard(event: Event) {
  if (!props.dismissible) event.preventDefault();
}
</script>

<template>
  <DialogRoot v-model:open="open">
    <DialogTrigger v-if="$slots.trigger" as-child>
      <slot name="trigger" />
    </DialogTrigger>
    <DialogPortal>
      <DialogOverlay class="dx-drawer__overlay" />
      <DialogContent
        class="dx-drawer"
        v-bind="props.description ? {} : { 'aria-describedby': undefined }"
        :data-side="props.side"
        @escape-key-down="guard"
        @interact-outside="guard"
      >
        <span v-if="props.side === 'bottom'" class="dx-drawer__grip" aria-hidden="true" />
        <header class="dx-drawer__head">
          <div class="dx-drawer__heading">
            <DialogTitle class="dx-drawer__title">{{ props.title }}</DialogTitle>
            <DialogDescription v-if="props.description" class="dx-drawer__desc">
              {{ props.description }}
            </DialogDescription>
          </div>
          <DialogClose class="dx-drawer__close" :aria-label="props.closeLabel">
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
            </svg>
          </DialogClose>
        </header>

        <div class="dx-drawer__body">
          <slot :close="close" />
        </div>

        <footer v-if="$slots.footer" class="dx-drawer__foot">
          <slot name="footer" :close="close" />
        </footer>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>

<style>
.dx-drawer__overlay {
  position: fixed;
  inset: 0;
  z-index: 70;
  background: rgba(24, 20, 18, 0.48);
  backdrop-filter: blur(4px);
}
.dx-drawer__overlay[data-state="open"] {
  animation: dx-drawer-fade-in 0.2s ease-out;
}
.dx-drawer__overlay[data-state="closed"] {
  animation: dx-drawer-fade-out 0.18s ease-in;
}
.dx-drawer {
  position: fixed;
  z-index: 71;
  display: flex;
  flex-direction: column;
  background: var(--dx-paper, #ffffff);
  color: var(--dx-ink, #211c19);
  box-shadow: 0 24px 64px rgba(24, 20, 18, 0.24);
}
.dx-drawer:focus {
  outline: none;
}
.dx-drawer[data-side="right"],
.dx-drawer[data-side="left"] {
  top: 0;
  bottom: 0;
  width: min(400px, 100%);
}
.dx-drawer[data-side="right"] {
  right: 0;
  border-left: 1px solid var(--dx-line, #ede4dd);
}
.dx-drawer[data-side="left"] {
  left: 0;
  border-right: 1px solid var(--dx-line, #ede4dd);
}
.dx-drawer[data-side="bottom"] {
  right: 0;
  bottom: 0;
  left: 0;
  max-height: 85dvh;
  border-top: 1px solid var(--dx-line, #ede4dd);
  border-radius: var(--dx-radius-lg, 10px) var(--dx-radius-lg, 10px) 0 0;
}
.dx-drawer[data-side="top"] {
  top: 0;
  right: 0;
  left: 0;
  max-height: 85dvh;
  border-bottom: 1px solid var(--dx-line, #ede4dd);
  border-radius: 0 0 var(--dx-radius-lg, 10px) var(--dx-radius-lg, 10px);
}
.dx-drawer[data-side="right"][data-state="open"] {
  animation: dx-drawer-in-right 0.28s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-drawer[data-side="right"][data-state="closed"] {
  animation: dx-drawer-out-right 0.2s ease-in;
}
.dx-drawer[data-side="left"][data-state="open"] {
  animation: dx-drawer-in-left 0.28s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-drawer[data-side="left"][data-state="closed"] {
  animation: dx-drawer-out-left 0.2s ease-in;
}
.dx-drawer[data-side="bottom"][data-state="open"] {
  animation: dx-drawer-in-bottom 0.28s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-drawer[data-side="bottom"][data-state="closed"] {
  animation: dx-drawer-out-bottom 0.2s ease-in;
}
.dx-drawer[data-side="top"][data-state="open"] {
  animation: dx-drawer-in-top 0.28s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-drawer[data-side="top"][data-state="closed"] {
  animation: dx-drawer-out-top 0.2s ease-in;
}
.dx-drawer__grip {
  align-self: center;
  width: 36px;
  height: 4px;
  margin-top: 8px;
  border-radius: 999px;
  background: var(--dx-border-strong, #d9ccc3);
}
.dx-drawer__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  padding: 16px 18px 13px;
  border-bottom: 1px solid var(--dx-line, #ede4dd);
}
.dx-drawer__heading {
  min-width: 0;
}
.dx-drawer__title {
  margin: 0;
  font-size: 16px;
  font-weight: 630;
}
.dx-drawer__desc {
  margin: 3px 0 0;
  color: var(--dx-muted, #665b54);
  font-size: 12.5px;
}
.dx-drawer__close {
  display: inline-flex;
  flex-shrink: 0;
  padding: 5px;
  border: 0;
  border-radius: var(--dx-radius-sm, 5px);
  background: transparent;
  color: var(--dx-muted, #665b54);
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s, box-shadow 0.15s;
}
.dx-drawer__close:hover {
  background: var(--dx-recess, #f5efe9);
  color: var(--dx-ink, #211c19);
}
.dx-drawer__close:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
.dx-drawer__body {
  flex: 1;
  min-height: 0;
  padding: 16px 18px;
  font-size: 13.5px;
  overflow-y: auto;
}
.dx-drawer__foot {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 11px 18px;
  border-top: 1px solid var(--dx-line, #ede4dd);
  background: var(--dx-surface-subtle, #faf8f6);
}
@keyframes dx-drawer-fade-in {
  from { opacity: 0; }
}
@keyframes dx-drawer-fade-out {
  to { opacity: 0; }
}
@keyframes dx-drawer-in-right {
  from { transform: translateX(100%); }
}
@keyframes dx-drawer-out-right {
  to { transform: translateX(100%); }
}
@keyframes dx-drawer-in-left {
  from { transform: translateX(-100%); }
}
@keyframes dx-drawer-out-left {
  to { transform: translateX(-100%); }
}
@keyframes dx-drawer-in-bottom {
  from { transform: translateY(100%); }
}
@keyframes dx-drawer-out-bottom {
  to { transform: translateY(100%); }
}
@keyframes dx-drawer-in-top {
  from { transform: translateY(-100%); }
}
@keyframes dx-drawer-out-top {
  to { transform: translateY(-100%); }
}
@media (prefers-reduced-motion: reduce) {
  .dx-drawer__overlay[data-state],
  .dx-drawer[data-side][data-state] {
    animation: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-drawer[data-side="bottom"] { corner-shape: squircle; border-radius: calc(var(--dx-radius-lg, 10px) * 1.75) calc(var(--dx-radius-lg, 10px) * 1.75) 0 0; }
  .dx-drawer[data-side="top"] { corner-shape: squircle; border-radius: 0 0 calc(var(--dx-radius-lg, 10px) * 1.75) calc(var(--dx-radius-lg, 10px) * 1.75); }
  .dx-drawer__grip { corner-shape: round; border-radius: 999px; }
  .dx-drawer__close { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
}
/* squircle:end */
</style>
