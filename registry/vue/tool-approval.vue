<script setup lang="ts">
import { computed, useId } from "vue";
import DxBadge from "./badge.vue";
import DxButton from "./button.vue";

/** The shape of a Vercel AI SDK tool part, so `part` can be passed straight in. */
export interface DxToolCall {
  toolCallId: string;
  toolName: string;
  state:
    | "input-streaming"
    | "input-available"
    | "approval-requested"
    | "approval-responded"
    | "output-available"
    | "output-error"
    | "output-denied";
  input?: unknown;
  output?: unknown;
  errorText?: string;
  /** The AI SDK's record of the person's answer, once there is one. */
  approval?: { approved?: boolean };
}

const props = withDefaults(
  defineProps<{
    toolCall: DxToolCall;
    title?: string;
    /** Why the agent wants to run this tool, or what it will change. */
    description?: string;
    approveLabel?: string;
    denyLabel?: string;
    /**
     * Also ask in the `input-available` state, for AI SDK v5-style tools that
     * wait for your app to supply the result. Off by default, because tools
     * that run on their own pass through that state too.
     */
    approveOnInput?: boolean;
  }>(),
  { title: "Approval needed", description: "", approveLabel: "Approve", denyLabel: "Deny", approveOnInput: false },
);

const emit = defineEmits<{ respond: [response: { toolCallId: string; approved: boolean }] }>();

const titleId = useId();
const pending = computed(
  () => props.toolCall.state === "approval-requested" || (props.approveOnInput && props.toolCall.state === "input-available"),
);
const verdict = computed(() => {
  const { state, approval } = props.toolCall;
  switch (state) {
    case "input-streaming":
      return { tone: "neutral" as const, label: "Preparing" };
    case "input-available":
      return pending.value ? { tone: "warning" as const, label: "Waiting for you" } : { tone: "neutral" as const, label: "Running" };
    case "approval-requested":
      return { tone: "warning" as const, label: "Waiting for you" };
    case "approval-responded":
      if (approval?.approved === true) return { tone: "success" as const, label: "Approved" };
      if (approval?.approved === false) return { tone: "danger" as const, label: "Denied" };
      return { tone: "neutral" as const, label: "Responded" };
    case "output-available":
      return approval?.approved
        ? { tone: "success" as const, label: "Approved" }
        : { tone: "success" as const, label: "Completed" };
    case "output-denied":
      return { tone: "danger" as const, label: "Denied" };
    case "output-error":
      return { tone: "danger" as const, label: "Failed" };
    default:
      return { tone: "neutral" as const, label: state };
  }
});
const inputText = computed(() =>
  props.toolCall.input === undefined ? "" : JSON.stringify(props.toolCall.input, null, 2),
);

function respond(approved: boolean) {
  emit("respond", { toolCallId: props.toolCall.toolCallId, approved });
}
</script>

<template>
  <section class="dx-approval" :aria-labelledby="titleId" :data-state="props.toolCall.state" :data-pending="pending ? '' : undefined">
    <header class="dx-approval__head">
      <h3 :id="titleId" class="dx-approval__title">{{ props.title }}</h3>
      <DxBadge :tone="verdict.tone" dot>{{ verdict.label }}</DxBadge>
    </header>
    <p v-if="props.description" class="dx-approval__desc">{{ props.description }}</p>
    <div class="dx-approval__tool">
      <span class="dx-approval__label">Tool</span>
      <code class="dx-approval__name">{{ props.toolCall.toolName }}</code>
    </div>
    <pre v-if="inputText" class="dx-approval__input" tabindex="0" aria-label="Tool input"><code>{{ inputText }}</code></pre>
    <p v-if="props.toolCall.errorText" class="dx-approval__error">{{ props.toolCall.errorText }}</p>
    <footer v-if="pending" class="dx-approval__actions">
      <DxButton variant="secondary" size="sm" @click="respond(false)">{{ props.denyLabel }}</DxButton>
      <DxButton variant="primary" size="sm" @click="respond(true)">{{ props.approveLabel }}</DxButton>
    </footer>
  </section>
</template>

<style>
.dx-approval {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 15px;
  border: 1px solid var(--dx-warning-border);
  border-radius: var(--dx-radius-lg);
  background: var(--dx-paper);
  color: var(--dx-ink);
}
.dx-approval:not([data-pending]) {
  border-color: var(--dx-line);
}
.dx-approval__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.dx-approval__title {
  margin: 0;
  font-size: 13.5px;
  font-weight: 640;
}
.dx-approval__desc {
  margin: 0;
  font-size: 12.8px;
  color: var(--dx-muted);
}
.dx-approval__tool {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}
.dx-approval__label {
  color: var(--dx-muted);
}
.dx-approval__name {
  font-family: var(--dx-mono);
  font-size: 12px;
  font-weight: 600;
  padding: 2px 7px;
  border: 1px solid var(--dx-line);
  border-radius: var(--dx-radius-sm);
  background: var(--dx-surface-subtle);
}
.dx-approval__input {
  margin: 0;
  max-height: 180px;
  overflow: auto;
  padding: 10px 12px;
  border-radius: var(--dx-radius-md);
  background: var(--dx-recess);
  font-family: var(--dx-mono);
  font-size: 11.5px;
  line-height: 1.55;
  color: var(--dx-ink);
}
.dx-approval__input:focus-visible {
  outline: 2px solid var(--dx-accent);
  outline-offset: 2px;
}
.dx-approval__error {
  margin: 0;
  font-size: 12px;
  color: var(--dx-danger);
}
.dx-approval__actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-approval { corner-shape: squircle; border-radius: calc(var(--dx-radius-lg) * 1.75); }
  .dx-approval__name { corner-shape: squircle; border-radius: calc(var(--dx-radius-sm) * 1.75); }
  .dx-approval__input { corner-shape: squircle; border-radius: calc(var(--dx-radius-md) * 1.75); }
}
/* squircle:end */
</style>
