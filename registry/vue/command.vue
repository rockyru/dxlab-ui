<script setup lang="ts">
import { computed, defineComponent, h, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from "vue";
import { DialogContent, DialogOverlay, DialogPortal, DialogRoot, DialogTitle, VisuallyHidden } from "reka-ui";

export interface DxCommandItem {
  label: string;
  /** Your own id for the item, passed back in select. Not shown or searched. */
  value?: string;
  /** Muted text after the label, e.g. a path or a type. */
  hint?: string;
  shortcut?: string;
  /** Extra words that match the search. */
  keywords?: string[];
  disabled?: boolean;
}
export interface DxCommandGroup {
  heading?: string;
  items: DxCommandItem[];
}

const props = withDefaults(
  defineProps<{
    groups: DxCommandGroup[];
    placeholder?: string;
    emptyText?: string;
    /** Accessible name of the search box, list and (in dialog mode) dialog. */
    label?: string;
    /** Render as a modal palette, opened with v-model:open or the hotkey. */
    dialog?: boolean;
    /** In dialog mode, ⌘/Ctrl + this key toggles the palette. false turns it off. */
    hotkey?: string | false;
  }>(),
  { placeholder: "Type a command or search…", emptyText: "No results.", label: "Command palette", hotkey: "k" },
);

// class, style and other attributes go on the palette element, not the dialog wrapper.
defineOptions({ inheritAttrs: false });

const emit = defineEmits<{ select: [item: DxCommandItem] }>();

const open = defineModel<boolean>("open", { default: false });
const query = ref("");
const active = ref(0);
const listEl = ref<HTMLElement | null>(null);
const id = useId();
const listId = `${id}-list`;

function matches(item: DxCommandItem, terms: string[]) {
  const text = [item.label, ...(item.keywords ?? [])].join(" ").toLowerCase();
  return terms.every((t) => text.includes(t));
}

const filtered = computed(() => {
  const terms = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let index = 0;
  return props.groups
    .map((g, gi) => ({
      ...g,
      key: `${id}-g${gi}`,
      entries: g.items.filter((it) => matches(it, terms)).map((item) => ({ item, index: index++ })),
    }))
    .filter((g) => g.entries.length > 0);
});
const flat = computed(() => filtered.value.flatMap((g) => g.entries));
const enabled = computed(() => flat.value.filter((e) => !e.item.disabled).map((e) => e.index));
const optionId = (index: number) => `${listId}-${index}`;
const activeId = computed(() => (enabled.value.includes(active.value) ? optionId(active.value) : undefined));

// Reset the highlight when the query or the set of results changes, not when the
// caller merely passes a new (but equal) groups array on re-render.
watch(
  () => `${query.value}\u0000${flat.value.map((e) => `${e.item.label}\u0001${e.item.value ?? ""}\u0001${e.item.disabled ? 1 : 0}`).join("\u0000")}`,
  () => {
    active.value = enabled.value[0] ?? -1;
  },
  { immediate: true },
);
watch(active, async () => {
  await nextTick();
  // Scroll only the list (scrollIntoView would also scroll the page).
  const list = listEl.value;
  const el = activeId.value ? list?.querySelector<HTMLElement>(`#${CSS.escape(activeId.value)}`) : null;
  if (!list || !el) return;
  const pad = 5;
  if (el.offsetTop - pad < list.scrollTop) list.scrollTop = el.offsetTop - pad;
  else if (el.offsetTop + el.offsetHeight + pad > list.scrollTop + list.clientHeight)
    list.scrollTop = el.offsetTop + el.offsetHeight + pad - list.clientHeight;
});
watch(open, (v) => {
  if (!v) query.value = "";
});

function move(step: 1 | -1) {
  const list = enabled.value;
  if (!list.length) return;
  const pos = list.indexOf(active.value);
  active.value = list[pos < 0 ? (step === 1 ? 0 : list.length - 1) : (pos + step + list.length) % list.length]!;
}

function choose(item: DxCommandItem) {
  if (item.disabled) return;
  emit("select", item);
  if (props.dialog) open.value = false;
}

function onKeydown(e: KeyboardEvent) {
  if (e.isComposing || e.keyCode === 229) return;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    move(e.key === "ArrowDown" ? 1 : -1);
  } else if (e.key === "Enter") {
    const entry = flat.value.find((it) => it.index === active.value);
    if (entry) {
      e.preventDefault();
      choose(entry.item);
    }
  }
}

function onHotkey(e: KeyboardEvent) {
  if (!props.dialog || !props.hotkey) return;
  if (e.repeat || e.shiftKey || e.altKey || e.metaKey === e.ctrlKey) return;
  if (e.key.toLowerCase() === props.hotkey.toLowerCase()) {
    e.preventDefault();
    open.value = !open.value;
  }
}
onMounted(() => window.addEventListener("keydown", onHotkey));
onBeforeUnmount(() => window.removeEventListener("keydown", onHotkey));

// Wraps the palette in a modal dialog in dialog mode; renders it as-is otherwise.
const DialogShell = defineComponent({
  props: { open: Boolean, label: String },
  emits: ["update:open"],
  setup(p, { slots, emit: shellEmit }) {
    return () =>
      h(DialogRoot, { open: p.open, "onUpdate:open": (v: boolean) => shellEmit("update:open", v) }, () =>
        h(DialogPortal, null, () => [
          h(DialogOverlay, { class: "dx-command__overlay" }),
          h(
            DialogContent,
            { class: "dx-command-dialog", "aria-describedby": undefined },
            () => [h(VisuallyHidden, { asChild: true }, () => h(DialogTitle, null, () => p.label)), slots.default?.()],
          ),
        ]),
      );
  },
});
const Inline = defineComponent({
  inheritAttrs: false,
  props: { open: Boolean, label: String },
  setup(_, { slots }) {
    return () => slots.default?.();
  },
});
</script>

<template>
  <component :is="props.dialog ? DialogShell : Inline" v-model:open="open" :label="props.label">
    <div v-bind="$attrs" class="dx-command" :data-dialog="props.dialog ? '' : undefined">
      <div class="dx-command__search">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          v-model="query"
          class="dx-command__input"
          role="combobox"
          aria-autocomplete="list"
          :aria-expanded="flat.length > 0"
          :aria-controls="flat.length ? listId : undefined"
          :aria-activedescendant="activeId"
          :aria-label="props.label"
          :placeholder="props.placeholder"
          autocomplete="off"
          spellcheck="false"
          @keydown="onKeydown"
        />
      </div>
      <div v-if="flat.length" :id="listId" ref="listEl" role="listbox" :aria-label="props.label" class="dx-command__list">
        <div
          v-for="group in filtered"
          :key="group.key"
          role="group"
          :aria-labelledby="group.heading ? group.key : undefined"
          class="dx-command__group"
        >
          <div v-if="group.heading" :id="group.key" class="dx-command__heading" aria-hidden="true">{{ group.heading }}</div>
          <div
            v-for="{ item, index } in group.entries"
            :id="optionId(index)"
            :key="index"
            role="option"
            :aria-selected="index === active"
            :aria-disabled="item.disabled || undefined"
            :data-highlighted="index === active ? '' : undefined"
            class="dx-command__item"
            @pointermove="!item.disabled && (active = index)"
            @mousedown.prevent
            @click="choose(item)"
          >
            <span class="dx-command__label">{{ item.label }}</span>
            <span v-if="item.hint" class="dx-command__hint">{{ item.hint }}</span>
            <kbd v-if="item.shortcut" class="dx-command__shortcut">{{ item.shortcut }}</kbd>
          </div>
        </div>
      </div>
      <p v-else class="dx-command__empty" aria-hidden="true">{{ props.emptyText }}</p>
      <!-- Always present, so screen readers announce the text when it changes. -->
      <span role="status" class="dx-command__sr">{{ flat.length ? "" : props.emptyText }}</span>
    </div>
  </component>
</template>

<style>
.dx-command {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow: hidden;
  border: 1px solid var(--dx-border-strong, #d9ccc3);
  border-radius: var(--dx-radius-md, 8px);
  background: var(--dx-paper, #ffffff);
  color: var(--dx-ink, #211c19);
}
.dx-command[data-dialog] {
  border: 0;
  border-radius: 0;
}
.dx-command__search {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  border-bottom: 1px solid var(--dx-line, #ede4dd);
  color: var(--dx-muted, #665b54);
}
.dx-command__input {
  flex: 1;
  min-width: 0;
  padding: 11px 0;
  border: 0;
  background: transparent;
  color: var(--dx-ink, #211c19);
  font: inherit;
  font-size: 13.5px;
  outline: none;
}
.dx-command__input::placeholder {
  color: var(--dx-muted, #665b54);
  opacity: 0.8;
}
.dx-command__list {
  position: relative;
  max-height: 300px;
  overflow-y: auto;
  padding: 5px;
  scroll-padding: 5px;
}
.dx-command__group + .dx-command__group {
  margin-top: 4px;
  padding-top: 4px;
  border-top: 1px solid var(--dx-line, #ede4dd);
}
.dx-command__heading {
  padding: 6px 9px 4px;
  color: var(--dx-muted, #665b54);
  font-size: 10.5px;
  font-weight: 640;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.dx-command__item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 9px;
  border-radius: var(--dx-radius-sm, 5px);
  font-size: 13px;
  cursor: pointer;
  user-select: none;
}
.dx-command__item[data-highlighted] {
  background: var(--dx-wash, #fff9f5);
  color: var(--dx-accent-ink, #bd380f);
}
.dx-command__item[aria-disabled] {
  cursor: not-allowed;
  opacity: 0.5;
}
.dx-command__label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dx-command__hint {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  color: var(--dx-muted, #665b54);
  font-size: 12px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dx-command__shortcut {
  margin-left: auto;
  color: var(--dx-muted, #665b54);
  font-family: var(--dx-mono, ui-monospace, monospace);
  font-size: 11px;
}
.dx-command__empty {
  margin: 0;
  padding: 22px 12px;
  color: var(--dx-muted, #665b54);
  font-size: 12.5px;
  text-align: center;
}
.dx-command__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.dx-command__overlay {
  position: fixed;
  inset: 0;
  z-index: 70;
  background: rgba(24, 20, 18, 0.48);
  backdrop-filter: blur(4px);
}
.dx-command__overlay[data-state="open"] {
  animation: dx-command-fade 0.16s ease-out;
}
.dx-command-dialog {
  position: fixed;
  top: min(18vh, 140px);
  left: 50%;
  z-index: 71;
  width: min(560px, calc(100vw - 32px));
  overflow: hidden;
  border: 1px solid var(--dx-line, #ede4dd);
  border-radius: var(--dx-radius-lg, 10px);
  background: var(--dx-paper, #ffffff);
  box-shadow: 0 24px 64px rgba(24, 20, 18, 0.24);
  transform: translateX(-50%);
}
.dx-command-dialog:focus {
  outline: none;
}
.dx-command-dialog[data-state="open"] {
  animation: dx-command-in 0.18s var(--dx-ease, cubic-bezier(0.16, 1, 0.3, 1));
}
@keyframes dx-command-fade {
  from {
    opacity: 0;
  }
}
@keyframes dx-command-in {
  from {
    opacity: 0;
    transform: translateX(-50%) scale(0.98);
  }
}
@media (prefers-reduced-motion: reduce) {
  .dx-command__overlay[data-state],
  .dx-command-dialog[data-state] {
    animation: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-command { corner-shape: squircle; border-radius: calc(var(--dx-radius-md, 8px) * 1.75); }
  .dx-command[data-dialog] { corner-shape: squircle; border-radius: 0; }
  .dx-command__item { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
  .dx-command-dialog { corner-shape: squircle; border-radius: calc(var(--dx-radius-lg, 10px) * 1.75); }
}
/* squircle:end */
</style>
