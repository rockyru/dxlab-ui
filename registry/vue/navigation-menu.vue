<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import {
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuRoot,
  NavigationMenuTrigger,
} from "reka-ui";

export interface DxNavigationMenuLink {
  label: string;
  href: string;
  description?: string;
  /** Marks the current page (aria-current="page"). */
  active?: boolean;
}
/** A top-level item is either a plain link (href) or a trigger for a panel of links (children). */
/** value identifies the item (and is the open-state value); it defaults to the label, so give it when labels repeat. */
export type DxNavigationMenuItem =
  | { label: string; value?: string; href: string; active?: boolean; children?: undefined }
  | { label: string; value?: string; children: DxNavigationMenuLink[]; href?: undefined; active?: undefined };

const props = withDefaults(
  defineProps<{
    items: DxNavigationMenuItem[];
    /** Accessible name of the <nav> landmark. */
    ariaLabel?: string;
  }>(),
  { ariaLabel: "Main" },
);

// Skip items that would render as a dead link: no href and no child links.
const visibleItems = computed(() => props.items.filter((item) => item.href || item.children?.length));

const emit = defineEmits<{
  /** Runs on a link click, before the browser follows it. Call event.preventDefault() to route it yourself. */
  navigate: [link: DxNavigationMenuLink | DxNavigationMenuItem, event: MouseEvent];
}>();

/** value (or label) of the open item, or "" when all are closed. */
const open = defineModel<string>("open", { default: "" });

// Panels hang from their trigger; shift one left if it would run past the viewport's right edge.
const root = ref<{ $el: HTMLElement } | null>(null);
function placePanel() {
  const panel = root.value?.$el.querySelector<HTMLElement>(".dx-nav-menu__content[data-state='open']");
  if (!panel) return;
  panel.style.left = "0px";
  const rect = panel.getBoundingClientRect();
  const overflow = rect.right - (document.documentElement.clientWidth - 8);
  if (overflow > 0) panel.style.left = `${-Math.min(overflow, rect.left - 8)}px`;
}
async function onOpenChange(value: string) {
  window.removeEventListener("resize", placePanel);
  if (!value) return;
  await nextTick();
  await new Promise(requestAnimationFrame);
  if (open.value !== value) return;
  placePanel();
  window.addEventListener("resize", placePanel);
}
watch(open, onOpenChange);
// Also fit a panel that starts open (runs in the browser only, never during SSR).
onMounted(() => onOpenChange(open.value));
onBeforeUnmount(() => window.removeEventListener("resize", placePanel));
</script>

<template>
  <NavigationMenuRoot ref="root" v-model="open" class="dx-nav-menu" :aria-label="props.ariaLabel">
    <NavigationMenuList class="dx-nav-menu__list">
      <NavigationMenuItem v-for="item in visibleItems" :key="item.value ?? item.label" :value="item.value ?? item.label" class="dx-nav-menu__item">
        <template v-if="item.children?.length">
          <NavigationMenuTrigger class="dx-nav-menu__trigger">
            {{ item.label }}
            <svg
              class="dx-nav-menu__chevron"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </NavigationMenuTrigger>
          <NavigationMenuContent class="dx-nav-menu__content">
            <ul class="dx-nav-menu__grid" :data-wide="item.children.length > 3 ? '' : undefined">
              <li v-for="(link, i) in item.children" :key="i">
                <NavigationMenuLink as-child :active="link.active">
                  <a :href="link.href" class="dx-nav-menu__card" @click="(event: MouseEvent) => emit('navigate', link, event)">
                    <span class="dx-nav-menu__card-title">{{ link.label }}</span>
                    <span v-if="link.description" class="dx-nav-menu__card-desc">{{ link.description }}</span>
                  </a>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </template>
        <NavigationMenuLink v-else as-child :active="item.active">
          <a :href="item.href" class="dx-nav-menu__trigger" @click="(event: MouseEvent) => emit('navigate', item, event)">
            {{ item.label }}
          </a>
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenuRoot>
</template>

<style>
.dx-nav-menu {
  position: relative;
}
.dx-nav-menu__list {
  display: flex;
  align-items: center;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.dx-nav-menu__item {
  position: relative;
}
.dx-nav-menu__trigger {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 11px;
  border: 0;
  border-radius: var(--dx-radius-sm, 5px);
  background: transparent;
  color: var(--dx-ink, #211c19);
  font: inherit;
  font-size: 13px;
  font-weight: 580;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s;
}
.dx-nav-menu__trigger:hover,
.dx-nav-menu__trigger[data-state="open"] {
  background: var(--dx-wash, #fff9f5);
  color: var(--dx-accent-ink, #bd380f);
}
.dx-nav-menu__trigger[data-active] {
  color: var(--dx-accent-ink, #bd380f);
}
.dx-nav-menu__trigger:focus-visible,
.dx-nav-menu__card:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
.dx-nav-menu__chevron {
  color: var(--dx-muted, #665b54);
  transition: transform 0.2s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-nav-menu__trigger[data-state="open"] .dx-nav-menu__chevron {
  transform: rotate(180deg);
}
.dx-nav-menu__content {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 50;
  padding: 6px;
  border: 1px solid var(--dx-border-strong, #d9ccc3);
  border-radius: var(--dx-radius-md, 8px);
  background: var(--dx-paper, #ffffff);
  color: var(--dx-ink, #211c19);
  box-shadow: 0 12px 28px rgba(33, 28, 25, 0.14);
}
.dx-nav-menu__content[data-state="open"] {
  animation: dx-nav-menu-in 0.16s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
.dx-nav-menu__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2px;
  width: min(280px, calc(100vw - 32px));
  margin: 0;
  padding: 0;
  list-style: none;
}
.dx-nav-menu__grid[data-wide] {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: min(460px, calc(100vw - 32px));
}
.dx-nav-menu__card {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 9px 10px;
  border-radius: var(--dx-radius-sm, 5px);
  color: var(--dx-ink, #211c19);
  text-decoration: none;
  transition: background-color 0.15s;
}
.dx-nav-menu__card:hover {
  background: var(--dx-wash, #fff9f5);
}
.dx-nav-menu__card[data-active] .dx-nav-menu__card-title {
  color: var(--dx-accent-ink, #bd380f);
}
.dx-nav-menu__card-title {
  font-size: 13px;
  font-weight: 620;
}
.dx-nav-menu__card-desc {
  color: var(--dx-muted, #665b54);
  font-size: 12px;
  line-height: 1.45;
}
@keyframes dx-nav-menu-in {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dx-nav-menu__content[data-state],
  .dx-nav-menu__chevron,
  .dx-nav-menu__trigger,
  .dx-nav-menu__card {
    animation: none;
    transition: none;
  }
}
@media (max-width: 520px) {
  .dx-nav-menu__grid[data-wide] {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-nav-menu__trigger { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
  .dx-nav-menu__content { corner-shape: squircle; border-radius: calc(var(--dx-radius-md, 8px) * 1.75); }
  .dx-nav-menu__card { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
}
/* squircle:end */
</style>
