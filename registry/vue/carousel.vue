<script setup lang="ts">
// CSS scroll-snap carousel. Every direct child in the default slot becomes a slide.
import { Comment, Fragment, computed, h, nextTick, onBeforeUnmount, onMounted, onUpdated, ref, useSlots, watch } from "vue";
import type { VNode } from "vue";
import DxIconButton from "./icon-button.vue";

const props = withDefaults(
  defineProps<{
    /** Accessible name of the carousel region. */
    ariaLabel?: string;
    /** Slides visible at once (1 to 4). */
    slidesPerView?: 1 | 2 | 3 | 4;
    /** Gap between slides in px. */
    gap?: number;
    /** Show dot indicators between the previous and next buttons. */
    showDots?: boolean;
    orientation?: "horizontal" | "vertical";
  }>(),
  { ariaLabel: "Carousel", slidesPerView: 1, gap: 12, showDots: false, orientation: "horizontal" },
);

/** Index of the first visible slide (v-model:index). */
const index = defineModel<number>("index", { default: 0 });

const slots = useSlots();
const track = ref<HTMLElement | null>(null);
const count = ref(0);
const atStart = ref(true);
const atEnd = ref(true);
const horizontal = computed(() => props.orientation === "horizontal");
const maxIndex = computed(() => Math.max(0, count.value - props.slidesPerView));
const dots = computed(() => Array.from({ length: maxIndex.value + 1 }, (_, i) => i));

function flatten(nodes: VNode[]): VNode[] {
  return nodes.flatMap((n) => {
    if (n.type === Fragment) return flatten((n.children as VNode[]) ?? []);
    if (n.type === Comment) return [];
    return [n];
  });
}

const Slides = () => {
  const items = flatten(slots.default?.() ?? []);
  return items.map((vnode, i) =>
    h(
      "div",
      {
        class: "dx-carousel__slide",
        role: "group",
        "aria-roledescription": "slide",
        "aria-label": `${i + 1} of ${items.length}`,
        "data-active": i >= index.value && i < index.value + props.slidesPerView ? "" : undefined,
      },
      [vnode],
    ),
  );
};

function slideStart(i: number): number {
  const el = track.value;
  const slide = el?.children[i] as HTMLElement | undefined;
  const first = el?.children[0] as HTMLElement | undefined;
  if (!el || !slide || !first) return 0;
  const a = slide.getBoundingClientRect();
  const b = first.getBoundingClientRect();
  return horizontal.value ? a.left - b.left : a.top - b.top;
}

function reducedMotion() {
  return globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

function scrollToIndex(i: number) {
  const el = track.value;
  if (!el) return;
  const target = Math.min(Math.max(i, 0), maxIndex.value);
  const pos = slideStart(target);
  el.scrollTo({
    [horizontal.value ? "left" : "top"]: pos,
    behavior: reducedMotion() ? "auto" : "smooth",
  });
}

function measure() {
  const el = track.value;
  if (!el) return;
  count.value = el.children.length;
  const pos = horizontal.value ? el.scrollLeft : el.scrollTop;
  const size = horizontal.value ? el.clientWidth : el.clientHeight;
  const total = horizontal.value ? el.scrollWidth : el.scrollHeight;
  atStart.value = pos <= 1;
  atEnd.value = pos + size >= total - 1;
  const step = el.children.length > 1 ? slideStart(1) : 0;
  let next = step > 0 ? Math.round(pos / step) : 0;
  if (atEnd.value) next = maxIndex.value;
  next = Math.min(Math.max(next, 0), maxIndex.value);
  measured = next;
  if (next !== index.value) index.value = next;
}
// Last index measure() derived from the scroll position; the watcher below ignores it.
let measured = -1;

let raf = 0;
function onScroll() {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(measure);
}

function onKeydown(e: KeyboardEvent) {
  const t = e.target as HTMLElement;
  if (t.closest("input, textarea, select, [contenteditable='true']")) return;
  const prev = horizontal.value ? "ArrowLeft" : "ArrowUp";
  const next = horizontal.value ? "ArrowRight" : "ArrowDown";
  if (e.key === prev) {
    e.preventDefault();
    scrollToIndex(index.value - 1);
  } else if (e.key === next) {
    e.preventDefault();
    scrollToIndex(index.value + 1);
  }
}

let ro: ResizeObserver | undefined;
let mo: MutationObserver | undefined;
onMounted(() => {
  // Jump to the initial v-model:index before measuring, so it isn't overwritten with 0.
  if (index.value > 0) track.value?.scrollTo({ [horizontal.value ? "left" : "top"]: slideStart(index.value) });
  measure();
  if (track.value) {
    ro = new ResizeObserver(measure);
    ro.observe(track.value);
    mo = new MutationObserver(measure);
    mo.observe(track.value, { childList: true });
  }
});
onUpdated(measure);
onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
  ro?.disconnect();
  mo?.disconnect();
});

// Parent-driven index changes scroll to that slide. Changes that came from scrolling
// (measure) are skipped, so a swipe or a running smooth scroll isn't retargeted.
watch(index, (v) => {
  if (v === measured) return;
  const el = track.value;
  if (!el) return;
  const pos = horizontal.value ? el.scrollLeft : el.scrollTop;
  if (Math.abs(slideStart(v) - pos) > 2) scrollToIndex(v);
});
watch(() => [props.orientation, props.slidesPerView], () => nextTick(measure));
</script>

<template>
  <div
    class="dx-carousel"
    role="region"
    aria-roledescription="carousel"
    :aria-label="props.ariaLabel"
    :data-orientation="props.orientation"
    :style="{ '--dx-carousel-gap': `${props.gap}px`, '--dx-carousel-per-view': props.slidesPerView }"
    @keydown="onKeydown"
  >
    <div ref="track" class="dx-carousel__track" tabindex="0" @scroll.passive="onScroll">
      <Slides />
    </div>
    <div class="dx-carousel__controls">
      <DxIconButton
        size="sm"
        ariaLabel="Previous slide"
        :disabled="atStart"
        @click="scrollToIndex(index - 1)"
      >
        <svg viewBox="0 0 12 12" width="14" height="14" aria-hidden="true" :class="{ 'dx-carousel__up': !horizontal }">
          <path d="M7.5 2.5 4 6l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </DxIconButton>
      <div v-if="props.showDots && dots.length > 1" class="dx-carousel__dots">
        <button
          v-for="d in dots"
          :key="d"
          type="button"
          class="dx-carousel__dot"
          :aria-label="`Go to slide ${d + 1}`"
          :aria-current="d === index ? 'true' : undefined"
          :data-active="d === index ? '' : undefined"
          @click="scrollToIndex(d)"
        />
      </div>
      <DxIconButton
        size="sm"
        ariaLabel="Next slide"
        :disabled="atEnd"
        @click="scrollToIndex(index + 1)"
      >
        <svg viewBox="0 0 12 12" width="14" height="14" aria-hidden="true" :class="{ 'dx-carousel__down': !horizontal }">
          <path d="M4.5 2.5 8 6 4.5 9.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </DxIconButton>
    </div>
  </div>
</template>

<style>
.dx-carousel {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  border-radius: var(--dx-radius-md, 8px);
}
.dx-carousel__track:focus-visible {
  outline: 2px solid var(--dx-accent, #ff5722);
  outline-offset: 3px;
}
.dx-carousel__track {
  display: flex;
  gap: var(--dx-carousel-gap, 12px);
  overflow: auto hidden;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  overscroll-behavior: contain;
}
.dx-carousel__track::-webkit-scrollbar {
  display: none;
}
.dx-carousel[data-orientation="vertical"] .dx-carousel__track {
  flex-direction: column;
  height: var(--dx-carousel-height, 16rem);
  overflow: hidden auto;
  scroll-snap-type: y mandatory;
}
.dx-carousel__slide {
  flex: 0 0 calc((100% - var(--dx-carousel-gap, 12px) * (var(--dx-carousel-per-view, 1) - 1)) / var(--dx-carousel-per-view, 1));
  min-width: 0;
  min-height: 0;
  scroll-snap-align: start;
}
.dx-carousel__controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}
.dx-carousel__up {
  rotate: 90deg;
}
.dx-carousel__down {
  rotate: 90deg;
}
.dx-carousel__dots {
  display: flex;
  align-items: center;
  gap: 4px;
}
.dx-carousel__dot {
  position: relative;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
}
.dx-carousel__dot::after {
  content: "";
  position: absolute;
  inset: 6px;
  border-radius: 999px;
  background: var(--dx-border-strong, #d9ccc3);
  transition: background-color 0.16s ease, inset 0.16s ease;
}
.dx-carousel__dot:hover::after {
  background: var(--dx-muted, #665b54);
}
.dx-carousel__dot[data-active]::after {
  inset: 5px;
  background: var(--dx-accent, #ff5722);
}
.dx-carousel__dot:focus-visible {
  outline: 2px solid var(--dx-accent, #ff5722);
  outline-offset: -2px;
  border-radius: 999px;
}
@media (prefers-reduced-motion: reduce) {
  .dx-carousel__track {
    scroll-behavior: auto;
  }
  .dx-carousel__dot::after {
    transition: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-carousel { corner-shape: squircle; border-radius: calc(var(--dx-radius-md, 8px) * 1.75); }
  .dx-carousel__dot::after { corner-shape: round; border-radius: 999px; }
  .dx-carousel__dot:focus-visible { corner-shape: round; border-radius: 999px; }
}
/* squircle:end */
</style>
