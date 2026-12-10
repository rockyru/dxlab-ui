<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue: string;
    label?: string;
    placeholder?: string;
    hint?: string;
    error?: string;
    prefix?: string;
    suffix?: string;
    type?: string;
    optional?: boolean;
    clearable?: boolean;
    mono?: boolean;
    disabled?: boolean;
  }>(),
  {
    label: "",
    placeholder: "",
    hint: "",
    error: "",
    prefix: "",
    suffix: "",
    type: "text",
    optional: false,
    clearable: false,
    mono: false,
    disabled: false,
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const inputId = useId();

function onInput(event: Event) {
  emit("update:modelValue", (event.target as HTMLInputElement).value);
}
</script>

<template>
  <div class="dx-field">
    <div v-if="props.label || props.optional" class="dx-field-top">
      <label v-if="props.label" :for="inputId" class="dx-field-label">
        {{ props.label }}
      </label>
      <span v-if="props.optional" class="dx-field-optional">Optional</span>
    </div>

    <div
      :class="[
        'dx-input-shell',
        { 'has-error': Boolean(props.error), 'is-disabled': props.disabled },
      ]"
    >
      <span v-if="props.prefix" class="dx-input-affix">{{ props.prefix }}</span>
      <input
        :id="inputId"
        :type="props.type"
        :value="props.modelValue"
        :placeholder="props.placeholder"
        :disabled="props.disabled"
        :aria-invalid="Boolean(props.error) || undefined"
        :class="['dx-input-el', { 'is-mono': props.mono }]"
        @input="onInput"
      >
      <button
        v-if="props.clearable && props.modelValue && !props.disabled"
        type="button"
        class="dx-input-clear"
        aria-label="Clear input"
        @click="emit('update:modelValue', '')"
      >
        <UiIcon name="close" :size="12" />
      </button>
      <span v-if="props.suffix" class="dx-input-affix dx-input-affix-end">
        {{ props.suffix }}
      </span>
    </div>

    <p v-if="props.error" class="dx-field-error" role="alert">
      {{ props.error }}
    </p>
    <p v-else-if="props.hint" class="dx-field-hint">
      {{ props.hint }}
    </p>
  </div>
</template>
