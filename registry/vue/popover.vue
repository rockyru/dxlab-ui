<script lang="ts">
import { defineComponent, h, mergeProps, useId, type Component, type PropType } from "vue";
import {
  PopoverAnchor,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverPortal,
  PopoverRoot,
  PopoverTrigger,
} from "reka-ui";

/** Root part: holds the open state (v-model:open). */
export const DxPopoverRoot = PopoverRoot;
/** The element that opens the popover. Use `as-child` to render your own button. */
export const DxPopoverTrigger = PopoverTrigger;
/** Positions the panel against another element than the trigger. */
export const DxPopoverAnchor = PopoverAnchor;
/** Any element that closes the popover. Use `as-child` to render your own button. */
export const DxPopoverClose = PopoverClose;

/** The floating panel, rendered in a portal next to the trigger. */
export const DxPopoverContent = defineComponent({
  name: "DxPopoverContent",
  inheritAttrs: false,
  props: {
    side: { type: String as PropType<"top" | "right" | "bottom" | "left">, default: "bottom" },
    align: { type: String as PropType<"start" | "center" | "end">, default: "center" },
    sideOffset: { type: Number, default: 8 },
    collisionPadding: { type: Number, default: 8 },
    /** Draw a small arrow pointing at the trigger. */
    arrow: { type: Boolean, default: false },
    /** Pad the panel. Turn off to lay out your own header and body. */
    padded: { type: Boolean, default: true },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const { arrow, padded, ...position } = props;
      return h(PopoverPortal, null, {
        default: () =>
          h(
            PopoverContent as Component,
            mergeProps(attrs, { ...position, class: "dx-popover", "data-padded": padded ? "" : undefined }),
            {
              default: () => [
                slots.default?.(),
                arrow ? h(PopoverArrow, { class: "dx-popover__arrow", width: 12, height: 6 }) : null,
              ],
            },
          ),
      });
    };
  },
});
</script>

<script setup lang="ts">
// Ready-made popover with a title and close button. For any other layout,
// compose DxPopoverRoot, DxPopoverTrigger and DxPopoverContent instead.
const props = withDefaults(
  defineProps<{
    /** Heading shown at the top of the panel; also names the panel for screen readers. */
    title?: string;
    /** Accessible name when there is no visible title. */
    ariaLabel?: string;
    side?: "top" | "right" | "bottom" | "left";
    align?: "start" | "center" | "end";
    sideOffset?: number;
    arrow?: boolean;
    /** Show an × button in the corner. */
    closeButton?: boolean;
    closeLabel?: string;
    /** Trap focus and block the page while open. */
    modal?: boolean;
  }>(),
  {
    title: "",
    side: "bottom",
    align: "center",
    sideOffset: 8,
    arrow: false,
    closeButton: true,
    closeLabel: "Close",
    modal: false,
  },
);

const open = defineModel<boolean>("open", { default: false });
const titleId = useId();

function close() {
  open.value = false;
}
</script>

<template>
  <DxPopoverRoot v-model:open="open" :modal="props.modal">
    <DxPopoverTrigger as-child>
      <slot name="trigger" :open="open" />
    </DxPopoverTrigger>
    <DxPopoverContent
      :side="props.side"
      :align="props.align"
      :side-offset="props.sideOffset"
      :arrow="props.arrow"
      :padded="false"
      :aria-labelledby="props.title ? titleId : undefined"
      :aria-label="props.title ? undefined : props.ariaLabel"
    >
      <header v-if="props.title || props.closeButton" class="dx-popover__head">
        <p v-if="props.title" :id="titleId" class="dx-popover__title">{{ props.title }}</p>
        <DxPopoverClose v-if="props.closeButton" class="dx-popover__close" :aria-label="props.closeLabel">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
        </DxPopoverClose>
      </header>
      <div class="dx-popover__body">
        <slot :close="close" />
      </div>
    </DxPopoverContent>
  </DxPopoverRoot>
</template>

<style>
.dx-popover {
  z-index: var(--dx-z-popover, 75);
  width: min(300px, calc(100vw - 16px));
  max-height: var(--reka-popover-content-available-height);
  overflow-y: auto;
  border: 1px solid var(--dx-border-strong, #d9ccc3);
  border-radius: var(--dx-radius-md, 8px);
  background: var(--dx-paper, #ffffff);
  color: var(--dx-ink, #211c19);
  font-size: 13px;
  box-shadow: 0 12px 28px rgba(33, 28, 25, 0.14);
  transform-origin: var(--reka-popover-content-transform-origin);
}
.dx-popover[data-padded] {
  padding: 14px;
}
.dx-popover:focus {
  outline: none;
}
.dx-popover[data-state="open"] {
  animation: dx-popover-in 0.16s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-popover[data-state="closed"] {
  animation: dx-popover-out 0.1s ease-in forwards;
}
.dx-popover[data-side="bottom"] {
  --dx-popover-from: translateY(-4px);
}
.dx-popover[data-side="top"] {
  --dx-popover-from: translateY(4px);
}
.dx-popover[data-side="left"] {
  --dx-popover-from: translateX(4px);
}
.dx-popover[data-side="right"] {
  --dx-popover-from: translateX(-4px);
}
.dx-popover__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 10px 0 14px;
}
.dx-popover__title {
  margin: 0;
  font-size: 13.5px;
  font-weight: 630;
}
.dx-popover__close {
  display: inline-flex;
  flex-shrink: 0;
  margin-left: auto;
  padding: 4px;
  border: 0;
  border-radius: var(--dx-radius-sm, 5px);
  background: transparent;
  color: var(--dx-muted, #665b54);
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s, box-shadow 0.15s;
}
.dx-popover__close:hover {
  background: var(--dx-recess, #f5efe9);
  color: var(--dx-ink, #211c19);
}
.dx-popover__close:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
.dx-popover__body {
  padding: 14px;
}
.dx-popover__head + .dx-popover__body {
  padding-top: 8px;
}
.dx-popover__arrow {
  fill: var(--dx-paper, #ffffff);
  stroke: var(--dx-border-strong, #d9ccc3);
}
@keyframes dx-popover-in {
  from {
    opacity: 0;
    transform: var(--dx-popover-from, none) scale(0.98);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes dx-popover-out {
  to {
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dx-popover[data-state] {
    animation: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-popover { corner-shape: squircle; border-radius: calc(var(--dx-radius-md, 8px) * 1.75); }
  .dx-popover__close { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
}
/* squircle:end */
</style>
