<script lang="ts">
import { defineComponent, h, mergeProps } from "vue";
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

/** The element that opens the dialog. Use `as-child` to render your own button. */
export const DxDialogTrigger = DialogTrigger;
/** Any element that closes the dialog. Use `as-child` to render your own button. */
export const DxDialogClose = DialogClose;

const closeIcon = () =>
  h("svg", { width: 15, height: 15, viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true" }, [
    h("path", { d: "M4 4l8 8M12 4l-8 8", stroke: "currentColor", "stroke-width": 1.5, "stroke-linecap": "round" }),
  ]);

/** The panel, rendered in a portal over a blurred backdrop. */
export const DxDialogContent = defineComponent({
  name: "DxDialogContent",
  inheritAttrs: false,
  props: {
    /** Close when the backdrop is clicked or Escape is pressed. */
    dismissible: { type: Boolean, default: true },
    /** Show the × button in the top-right corner. */
    showClose: { type: Boolean, default: true },
    closeLabel: { type: String, default: "Close dialog" },
  },
  setup(props, { attrs, slots }) {
    const guard = (event: Event) => {
      if (!props.dismissible) event.preventDefault();
    };
    return () =>
      h(DialogPortal, null, {
        default: () => [
          h(DialogOverlay, { class: "dx-dialog__overlay" }),
          h(
            DialogContent,
            mergeProps(attrs, { class: "dx-dialog", onEscapeKeyDown: guard, onInteractOutside: guard }),
            {
              default: () => [
                slots.default?.(),
                props.showClose
                  ? h(DialogClose, { class: "dx-dialog__close", "aria-label": props.closeLabel }, { default: closeIcon })
                  : null,
              ],
            },
          ),
        ],
      });
  },
});

function part(name: string, tag: string, className: string) {
  return defineComponent({
    name,
    setup(_, { slots }) {
      return () => h(tag, { class: className }, slots.default?.());
    },
  });
}

/** Title and description block at the top of the panel. */
export const DxDialogHeader = part("DxDialogHeader", "header", "dx-dialog__header");
/** Scrolling body between the header and the footer. */
export const DxDialogBody = part("DxDialogBody", "div", "dx-dialog__body");
/** Action row at the bottom of the panel. */
export const DxDialogFooter = part("DxDialogFooter", "footer", "dx-dialog__footer");

export const DxDialogTitle = defineComponent({
  name: "DxDialogTitle",
  setup(_, { slots }) {
    return () => h(DialogTitle, { class: "dx-dialog__title" }, slots);
  },
});

export const DxDialogDescription = defineComponent({
  name: "DxDialogDescription",
  setup(_, { slots }) {
    return () => h(DialogDescription, { class: "dx-dialog__desc" }, slots);
  },
});
</script>

<script setup lang="ts">
/** Root: holds the open state (v-model:open). */
const open = defineModel<boolean>("open", { default: false });

function close() {
  open.value = false;
}
</script>

<template>
  <DialogRoot v-model:open="open">
    <slot :close="close" />
  </DialogRoot>
</template>

<style>
.dx-dialog__overlay {
  position: fixed;
  inset: 0;
  z-index: 70;
  background: rgba(24, 20, 18, 0.48);
  backdrop-filter: blur(4px);
}
.dx-dialog__overlay[data-state="open"] {
  animation: dx-dialog-fade-in 0.18s ease-out;
}
.dx-dialog__overlay[data-state="closed"] {
  animation: dx-dialog-fade-out 0.14s ease-in;
}
.dx-dialog {
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 71;
  display: flex;
  flex-direction: column;
  width: min(500px, calc(100vw - 40px));
  max-height: calc(100dvh - 40px);
  border: 1px solid var(--dx-line, #ede4dd);
  border-radius: var(--dx-radius-lg, 10px);
  background: var(--dx-paper, #ffffff);
  color: var(--dx-ink, #211c19);
  box-shadow: 0 24px 64px rgba(24, 20, 18, 0.24);
  overflow: hidden;
  transform: translate(-50%, -50%);
}
.dx-dialog:focus {
  outline: none;
}
.dx-dialog[data-state="open"] {
  animation: dx-dialog-in 0.22s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-dialog[data-state="closed"] {
  animation: dx-dialog-out 0.14s ease-in;
}
.dx-dialog__header {
  min-width: 0;
  padding: 16px 48px 13px 18px;
  border-bottom: 1px solid var(--dx-line, #ede4dd);
}
.dx-dialog__title {
  margin: 0;
  font-size: 16px;
  font-weight: 630;
}
.dx-dialog__desc {
  margin: 3px 0 0;
  color: var(--dx-muted, #665b54);
  font-size: 12.5px;
}
.dx-dialog__close {
  position: absolute;
  top: 14px;
  right: 14px;
  display: inline-flex;
  padding: 5px;
  border: 0;
  border-radius: var(--dx-radius-sm, 5px);
  background: transparent;
  color: var(--dx-muted, #665b54);
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s, box-shadow 0.15s;
}
.dx-dialog__close:hover {
  background: var(--dx-recess, #f5efe9);
  color: var(--dx-ink, #211c19);
}
.dx-dialog__close:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
.dx-dialog__body {
  flex: 1;
  padding: 16px 18px;
  font-size: 13.5px;
  overflow-y: auto;
}
.dx-dialog__footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 11px 18px;
  border-top: 1px solid var(--dx-line, #ede4dd);
  background: var(--dx-surface-subtle, #faf8f6);
}
@keyframes dx-dialog-fade-in {
  from { opacity: 0; }
}
@keyframes dx-dialog-fade-out {
  to { opacity: 0; }
}
@keyframes dx-dialog-in {
  from { opacity: 0; transform: translate(-50%, -48%) scale(0.97); }
}
@keyframes dx-dialog-out {
  to { opacity: 0; transform: translate(-50%, -49%) scale(0.98); }
}
@media (prefers-reduced-motion: reduce) {
  .dx-dialog__overlay[data-state],
  .dx-dialog[data-state] {
    animation: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-dialog { corner-shape: squircle; border-radius: calc(var(--dx-radius-lg, 10px) * 1.75); }
  .dx-dialog__close { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
}
/* squircle:end */
</style>
