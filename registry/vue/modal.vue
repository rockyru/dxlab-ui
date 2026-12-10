<script setup lang="ts">
// Ready-made dialog: title, body and footer from props and slots. For any
// other layout, compose the parts from ./dialog.vue (DxDialog, DxDialogContent…).
import DxDialog, {
  DxDialogBody,
  DxDialogContent,
  DxDialogDescription,
  DxDialogFooter,
  DxDialogHeader,
  DxDialogTitle,
  DxDialogTrigger,
} from "./dialog.vue";

const props = withDefaults(
  defineProps<{
    title: string;
    description?: string;
    /** Close when the backdrop is clicked or Escape is pressed. */
    dismissible?: boolean;
    closeLabel?: string;
  }>(),
  { description: "", dismissible: true, closeLabel: "Close dialog" },
);

const open = defineModel<boolean>("open", { default: false });

function close() {
  open.value = false;
}
</script>

<template>
  <DxDialog v-model:open="open">
    <DxDialogTrigger v-if="$slots.trigger" as-child>
      <slot name="trigger" />
    </DxDialogTrigger>
    <DxDialogContent
      v-bind="props.description ? {} : { 'aria-describedby': undefined }"
      :dismissible="props.dismissible"
      :close-label="props.closeLabel"
    >
      <DxDialogHeader>
        <DxDialogTitle>{{ props.title }}</DxDialogTitle>
        <DxDialogDescription v-if="props.description">{{ props.description }}</DxDialogDescription>
      </DxDialogHeader>
      <DxDialogBody>
        <slot :close="close" />
      </DxDialogBody>
      <DxDialogFooter v-if="$slots.footer">
        <slot name="footer" :close="close" />
      </DxDialogFooter>
    </DxDialogContent>
  </DxDialog>
</template>
