<script setup lang="ts">
import { computed, ref, useId } from "vue";

const props = withDefaults(
  defineProps<{
    label?: string;
    description?: string;
    /** Same syntax as input[accept]: extensions, MIME types, or `image/*`. */
    accept?: string;
    /** Per-file size ceiling in MB. Larger files are rejected, not selected. */
    maxSizeMb?: number;
    multiple?: boolean;
    name?: string;
    disabled?: boolean;
    ariaLabel?: string;
  }>(),
  { maxSizeMb: 10 },
);

const model = defineModel<File[]>({ default: () => [] });
const emit = defineEmits<{ reject: [files: { file: File; reason: "type" | "size" }[]] }>();

const id = useId();
const dragging = ref(false);
const problems = ref<string[]>([]);
const inputEl = ref<HTMLInputElement | null>(null);

const hint = computed(() => {
  const types = props.accept ? props.accept.split(",").map((s) => s.trim()).join(", ") : "Any file type";
  return `${types} · up to ${props.maxSizeMb} MB`;
});

function matchesAccept(file: File) {
  if (!props.accept) return true;
  const name = file.name.toLowerCase();
  return props.accept
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
    .some((rule) => {
      if (rule.startsWith(".")) return name.endsWith(rule);
      if (rule.endsWith("/*")) return file.type.toLowerCase().startsWith(rule.slice(0, -1));
      return file.type.toLowerCase() === rule;
    });
}

function formatSize(bytes: number) {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function take(list: FileList | File[] | null | undefined) {
  if (!list || props.disabled) return;
  const accepted: File[] = [];
  const rejected: { file: File; reason: "type" | "size" }[] = [];
  for (const file of Array.from(list)) {
    if (!matchesAccept(file)) rejected.push({ file, reason: "type" });
    else if (file.size > props.maxSizeMb * 1024 * 1024) rejected.push({ file, reason: "size" });
    else accepted.push(file);
  }
  problems.value = rejected.map((r) =>
    r.reason === "type" ? `${r.file.name}: file type not accepted` : `${r.file.name}: larger than ${props.maxSizeMb} MB`,
  );
  if (rejected.length) emit("reject", rejected);
  if (accepted.length) model.value = props.multiple ? [...model.value, ...accepted] : [accepted[0]!];
}

function onChange(e: Event) {
  const el = e.target as HTMLInputElement;
  take(el.files);
  el.value = "";
}

function onDrop(e: DragEvent) {
  dragging.value = false;
  take(e.dataTransfer?.files);
}

function removeAt(index: number) {
  model.value = model.value.filter((_, i) => i !== index);
  inputEl.value?.focus();
}
</script>

<template>
  <div class="dx-file-upload" :data-disabled="props.disabled ? '' : undefined">
    <span v-if="props.label" :id="`${id}-label`" class="dx-file-upload__label">{{ props.label }}</span>
    <label
      class="dx-file-upload__zone"
      :data-dragging="dragging ? '' : undefined"
      @dragover.prevent="dragging = !props.disabled"
      @dragleave="dragging = false"
      @drop.prevent="onDrop"
    >
      <input
        :id="id"
        ref="inputEl"
        type="file"
        class="dx-file-upload__input"
        :accept="props.accept"
        :multiple="props.multiple"
        :name="props.name"
        :disabled="props.disabled"
        :aria-label="props.label ? undefined : (props.ariaLabel ?? 'Choose files')"
        :aria-labelledby="props.label ? `${id}-label` : undefined"
        :aria-describedby="`${id}-hint${props.description ? ` ${id}-desc` : ''}`"
        @change="onChange"
      >
      <svg class="dx-file-upload__icon" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
        <path d="M10 13V4m0 0L6.5 7.5M10 4l3.5 3.5M4 13v2.5A1.5 1.5 0 0 0 5.5 17h9a1.5 1.5 0 0 0 1.5-1.5V13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <strong class="dx-file-upload__title">Drop files here or click to browse</strong>
      <small :id="`${id}-hint`" class="dx-file-upload__hint">{{ hint }}</small>
    </label>
    <span v-if="props.description" :id="`${id}-desc`" class="dx-file-upload__desc">{{ props.description }}</span>
    <ul v-if="model.length" class="dx-file-upload__list" aria-label="Selected files">
      <li v-for="(file, i) in model" :key="`${file.name}-${file.size}-${i}`" class="dx-file-upload__file">
        <span class="dx-file-upload__name">{{ file.name }}</span>
        <span class="dx-file-upload__size">{{ formatSize(file.size) }}</span>
        <button type="button" class="dx-file-upload__remove" :aria-label="`Remove ${file.name}`" @click="removeAt(i)">
          <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
            <path d="M3 3l6 6M9 3 3 9" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
          </svg>
        </button>
      </li>
    </ul>
    <div class="dx-file-upload__problems" role="alert">
      <span v-for="p in problems" :key="p" class="dx-file-upload__problem">{{ p }}</span>
    </div>
  </div>
</template>

<style>
.dx-file-upload {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}
.dx-file-upload[data-disabled] {
  opacity: 0.55;
}
.dx-file-upload__label {
  color: var(--dx-ink, #211c19);
  font-size: 13px;
  font-weight: 600;
}
.dx-file-upload__desc {
  color: var(--dx-muted, #665b54);
  font-size: 12px;
}
.dx-file-upload__zone {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 18px 14px;
  border: 1px dashed var(--dx-border-strong, #d9ccc3);
  border-radius: var(--dx-radius-md, 8px);
  background: var(--dx-surface-subtle, #faf8f6);
  text-align: center;
  cursor: pointer;
  transition: border-color 0.16s ease, background-color 0.16s ease, box-shadow 0.16s ease;
}
.dx-file-upload__zone:hover,
.dx-file-upload__zone[data-dragging] {
  border-color: var(--dx-accent, #ff5722);
  background: var(--dx-wash, #fff9f5);
}
.dx-file-upload__zone:focus-within {
  border-color: var(--dx-accent, #ff5722);
  box-shadow: 0 0 0 3px var(--dx-accent-soft, #ffe2d2);
}
.dx-file-upload[data-disabled] .dx-file-upload__zone {
  cursor: not-allowed;
}
.dx-file-upload__input {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  opacity: 0;
}
.dx-file-upload__icon {
  color: var(--dx-muted, #665b54);
}
.dx-file-upload__title {
  color: var(--dx-ink, #211c19);
  font-size: 13px;
  font-weight: 600;
}
.dx-file-upload__hint {
  color: var(--dx-muted, #665b54);
  font-size: 11.5px;
}
.dx-file-upload__list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.dx-file-upload__file {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px 6px 10px;
  border: 1px solid var(--dx-line, #ede4dd);
  border-radius: var(--dx-radius-sm, 5px);
  background: var(--dx-paper, #ffffff);
  font-size: 12.5px;
}
.dx-file-upload__name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  color: var(--dx-ink, #211c19);
  font-family: var(--dx-mono, ui-monospace, monospace);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dx-file-upload__size {
  color: var(--dx-muted, #665b54);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
}
.dx-file-upload__remove {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--dx-muted, #665b54);
  cursor: pointer;
}
.dx-file-upload__remove:hover {
  background: var(--dx-accent-soft, #ffe2d2);
  color: var(--dx-accent-ink, #bd380f);
}
.dx-file-upload__remove:focus-visible {
  outline: 2px solid var(--dx-accent, #ff5722);
  outline-offset: 1px;
}
.dx-file-upload__problems {
  display: flex;
  flex-direction: column;
}
.dx-file-upload__problem {
  color: var(--dx-danger, #c2271a);
  font-size: 12px;
}
@media (prefers-reduced-motion: reduce) {
  .dx-file-upload__zone {
    transition: none;
  }
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-file-upload__zone { corner-shape: squircle; border-radius: calc(var(--dx-radius-md, 8px) * 1.75); }
  .dx-file-upload__file { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm, 5px) * 1.75); }
  .dx-file-upload__remove { corner-shape: round; border-radius: 999px; }
}
/* squircle:end */
</style>
