<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    code: string;
    language?: string;
    filename?: string;
    copyable?: boolean;
  }>(),
  {
    language: "vue",
    filename: "",
    copyable: true,
  },
);

const copied = ref(false);

async function copyCode() {
  try {
    await navigator.clipboard.writeText(props.code);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 1600);
  } catch {
    copied.value = false;
  }
}
</script>

<template>
  <div class="dx-codeblock">
    <div :class="['dx-codeblock-head', { 'has-tabs': $slots.tabs }]">
      <slot name="tabs" />
      <div class="dx-codeblock-meta">
        <span v-if="props.language" class="dx-codeblock-lang">
          {{ props.language }}
        </span>
        <span v-if="props.filename">{{ props.filename }}</span>
      </div>
      <button
        v-if="props.copyable"
        type="button"
        class="dx-codeblock-copy"
        @click="copyCode"
      >
        <UiIcon :name="copied ? 'check' : 'copy'" :size="12" />
        <span>{{ copied ? "Copied" : "Copy" }}</span>
      </button>
    </div>
    <pre class="dx-codeblock-pre" tabindex="0"><code>{{ props.code }}</code></pre>
  </div>
</template>
