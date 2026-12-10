<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue: string;
    placeholder?: string;
    modelName?: string;
    contextChips?: string[];
    loading?: boolean;
  }>(),
  {
    placeholder: "Ask the agent to inspect routes, generate SQL, or refactor UI...",
    modelName: "Claude 4.6 Sonnet",
    contextChips: () => ["AGENTS.md", "app/pages/ui"],
    loading: false,
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
  submit: [prompt: string];
}>();

function send() {
  const clean = props.modelValue.trim();
  if (!clean || props.loading) return;
  emit("submit", clean);
}

function onKeydown(event: KeyboardEvent) {
  if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
    event.preventDefault();
    send();
  }
}
</script>

<template>
  <div class="dx-composer">
    <div v-if="props.contextChips.length" class="dx-composer-chips">
      <span
        v-for="chip in props.contextChips"
        :key="chip"
        class="dx-composer-chip"
      >
        <UiIcon name="code" :size="11" />
        <span>{{ chip }}</span>
      </span>
    </div>

    <textarea
      rows="2"
      class="dx-composer-input"
      :value="props.modelValue"
      :placeholder="props.placeholder"
      aria-label="Agent prompt"
      @input="
        emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)
      "
      @keydown="onKeydown"
    />

    <div class="dx-composer-bar">
      <div class="dx-composer-tools">
        <span class="dx-composer-model">{{ props.modelName }}</span>
        <DxKbd :keys="['⌘', 'Enter']" />
      </div>
      <DxButton
        variant="primary"
        size="sm"
        :loading="props.loading"
        :disabled="!props.modelValue.trim()"
        @click="send"
      >
        <span>Run prompt</span>
        <template #trailing>
          <UiIcon name="arrow-right" :size="13" />
        </template>
      </DxButton>
    </div>
  </div>
</template>
