<script setup lang="ts">
import { Separator } from "reka-ui";

const props = withDefaults(
  defineProps<{
    orientation?: "horizontal" | "vertical";
    /** Visual only (the default). Set false when the line separates real content groups. */
    decorative?: boolean;
    /** Text in the middle of a horizontal line, e.g. "or". */
    label?: string;
  }>(),
  { orientation: "horizontal", decorative: true, label: undefined },
);
// With a label the lines are always decorative; with decorative=false the whole row
// is the separator, named by its label.
</script>

<template>
  <div
    v-if="props.label && props.orientation === 'horizontal'"
    class="dx-separator-labelled"
    :role="props.decorative ? undefined : 'separator'"
    :aria-orientation="props.decorative ? undefined : 'horizontal'"
    :aria-label="props.decorative ? undefined : props.label"
  >
    <Separator decorative class="dx-separator" />
    <span class="dx-separator__label" :aria-hidden="props.decorative ? undefined : 'true'">{{ props.label }}</span>
    <Separator decorative class="dx-separator" />
  </div>
  <Separator
    v-else
    :orientation="props.orientation"
    :decorative="props.decorative"
    :class="['dx-separator', `dx-separator--${props.orientation}`]"
  />
</template>

<style>
.dx-separator {
  flex: none;
  background: var(--dx-line, #ede4dd);
}
.dx-separator--horizontal,
.dx-separator-labelled .dx-separator {
  height: 1px;
  width: 100%;
}
.dx-separator--vertical {
  width: 1px;
  align-self: stretch;
  min-height: 1em;
}
.dx-separator-labelled {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
}
.dx-separator-labelled .dx-separator {
  flex: 1;
}
.dx-separator__label {
  flex: none;
  color: var(--dx-muted, #665b54);
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
</style>
