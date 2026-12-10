<script setup lang="ts">
import { ref, useId } from "vue";

const props = withDefaults(
  defineProps<{
    label?: string;
    description?: string;
    placeholder?: string;
    name?: string;
    disabled?: boolean;
    ariaLabel?: string;
    /** Characters that commit the draft as a token, besides Enter. */
    delimiters?: string[];
    allowDuplicates?: boolean;
    max?: number;
  }>(),
  { placeholder: "Add tag...", delimiters: () => [","], allowDuplicates: false },
);

const model = defineModel<string[]>({ default: () => [] });
const id = useId();
const draft = ref("");
const status = ref("");
const inputEl = ref<HTMLInputElement | null>(null);

function commit(raw: string) {
  const value = raw.trim();
  draft.value = "";
  if (!value) return;
  if (!props.allowDuplicates && model.value.includes(value)) return;
  if (props.max !== undefined && model.value.length >= props.max) return;
  model.value = [...model.value, value];
  status.value = `Added ${value}`;
}

function remove(index: number) {
  const value = model.value[index];
  model.value = model.value.filter((_, i) => i !== index);
  status.value = `Removed ${value}`;
  inputEl.value?.focus();
}

function onKeydown(e: KeyboardEvent) {
  if (e.isComposing) return;
  if (e.key === "Enter" || props.delimiters.includes(e.key)) {
    if (draft.value.trim() || e.key === "Enter") e.preventDefault();
    commit(draft.value);
  } else if (e.key === "Backspace" && draft.value === "" && model.value.length) {
    e.preventDefault();
    remove(model.value.length - 1);
  }
}

function onPaste(e: ClipboardEvent) {
  const text = e.clipboardData?.getData("text") ?? "";
  if (!/[\n,]/.test(text)) return;
  e.preventDefault();
  for (const part of text.split(/[\n,]/)) commit(part);
}
</script>

<template>
  <div class="dx-token-input" :data-disabled="props.disabled ? '' : undefined">
    <label v-if="props.label" :for="`${id}-input`" class="dx-token-input__label">{{ props.label }}</label>
    <div class="dx-token-input__box" role="group" :aria-label="props.label ? undefined : props.ariaLabel" @click="inputEl?.focus()">
      <ul v-if="model.length" class="dx-token-input__list" :aria-label="props.label ? `${props.label} tokens` : 'Tokens'">
        <li v-for="(tok, i) in model" :key="`${tok}-${i}`" class="dx-token-input__token">
          <span class="dx-token-input__text">{{ tok }}</span>
          <button
            type="button"
            class="dx-token-input__remove"
            :aria-label="`Remove ${tok}`"
            :disabled="props.disabled"
            @click.stop="remove(i)"
          >
            <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
              <path d="M3 3l6 6M9 3 3 9" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
            </svg>
          </button>
          <input v-if="props.name" type="hidden" :name="props.name" :value="tok">
        </li>
      </ul>
      <input
        :id="`${id}-input`"
        ref="inputEl"
        v-model="draft"
        class="dx-token-input__field"
        type="text"
        autocomplete="off"
        :placeholder="props.placeholder"
        :disabled="props.disabled"
        :aria-label="props.label ? undefined : props.ariaLabel"
        :aria-describedby="props.description ? `${id}-desc` : undefined"
        @keydown="onKeydown"
        @paste="onPaste"
        @blur="commit(draft)"
      >
    </div>
    <span v-if="props.description" :id="`${id}-desc`" class="dx-token-input__desc">{{ props.description }}</span>
    <span class="dx-token-input__status" role="status" aria-live="polite">{{ status }}</span>
  </div>
</template>

<style>
.dx-token-input {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}
.dx-token-input[data-disabled] {
  opacity: 0.55;
}
.dx-token-input__label {
  color: var(--dx-ink, #211c19);
  font-size: 13px;
  font-weight: 600;
}
.dx-token-input__desc {
  color: var(--dx-muted, #665b54);
  font-size: 12px;
}
.dx-token-input__box {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  border: 1px solid var(--dx-border-strong, #d9ccc3);
  border-radius: var(--dx-radius-sm, 5px);
  background: var(--dx-paper, #ffffff);
  cursor: text;
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}
.dx-token-input__box:hover {
  border-color: var(--dx-accent-secondary, #ff9254);
}
.dx-token-input__box:focus-within {
  border-color: var(--dx-accent, #ff5722);
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
.dx-token-input__list {
  display: contents;
  margin: 0;
  padding: 0;
  list-style: none;
}
.dx-token-input__token {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 4px 2px 9px;
  border: 1px solid var(--dx-line, #ede4dd);
  border-radius: 999px;
  background: var(--dx-surface-subtle, #faf8f6);
  color: var(--dx-ink, #211c19);
  font-family: var(--dx-mono, ui-monospace, monospace);
  font-size: 12px;
}
.dx-token-input__remove {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--dx-muted, #665b54);
  cursor: pointer;
}
.dx-token-input__remove:hover {
  background: var(--dx-accent-soft, #ffe2d2);
  color: var(--dx-accent-ink, #bd380f);
}
.dx-token-input__remove:focus-visible {
  outline: 2px solid var(--dx-accent, #ff5722);
  outline-offset: 1px;
}
.dx-token-input__field {
  flex: 1;
  min-width: 90px;
  padding: 3px 2px;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--dx-ink, #211c19);
  font: inherit;
  font-size: 13px;
}
.dx-token-input__field::placeholder {
  color: var(--dx-muted, #665b54);
  opacity: 0.8;
}
.dx-token-input__status {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
@media (prefers-reduced-motion: reduce) {
  .dx-token-input__box {
    transition: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-token-input__box { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
  .dx-token-input__token { corner-shape: round; border-radius: 999px; }
  .dx-token-input__remove { corner-shape: round; border-radius: 999px; }
}
/* squircle:end */
</style>
