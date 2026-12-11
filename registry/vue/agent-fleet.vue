<script setup lang="ts">
import { computed, useId } from "vue";

export interface DxFleetAgent {
  id: string;
  name: string;
  model?: string;
  status: "idle" | "running" | "waiting" | "blocked" | "failed" | "done";
  /** What the agent is doing now. */
  task?: string;
  /** 0 to 1, when the task reports progress. */
  progress?: number;
  /** Last heartbeat, already formatted (e.g. "12s ago"). */
  lastSeen?: string;
}

const props = withDefaults(
  defineProps<{
    agents: DxFleetAgent[];
    title?: string;
    /** Highlights one agent, e.g. the one open in a detail panel. */
    selectedId?: string;
  }>(),
  { title: "Agent fleet", selectedId: undefined },
);
const emit = defineEmits<{ select: [id: string] }>();

const titleId = useId();
type Status = DxFleetAgent["status"];
const ORDER: Status[] = ["running", "waiting", "blocked", "failed", "idle", "done"];
const LABEL: Record<Status, string> = {
  idle: "Idle",
  running: "Running",
  waiting: "Waiting",
  blocked: "Blocked",
  failed: "Failed",
  done: "Done",
};
const counts = computed(() =>
  ORDER.map((status) => ({ status, n: props.agents.filter((a) => a.status === status).length })).filter((c) => c.n > 0),
);
</script>

<template>
  <section class="dx-fleet" :aria-labelledby="titleId">
    <header class="dx-fleet__head">
      <h3 :id="titleId" class="dx-fleet__title">{{ props.title }}</h3>
      <ul class="dx-fleet__counts" aria-label="Agents by status">
        <li v-for="c in counts" :key="c.status" :data-status="c.status">
          <span class="dx-fleet__dot" aria-hidden="true" />{{ c.n }} {{ LABEL[c.status].toLowerCase() }}
        </li>
      </ul>
    </header>
    <ul class="dx-fleet__list">
      <li v-for="a in props.agents" :key="a.id">
        <button
          type="button"
          class="dx-fleet__row"
          :data-status="a.status"
          :aria-current="a.id === props.selectedId ? 'true' : undefined"
          @click="emit('select', a.id)"
        >
          <span class="dx-fleet__who">
            <span class="dx-fleet__name">{{ a.name }}</span>
            <span v-if="a.model" class="dx-fleet__model">{{ a.model }}</span>
          </span>
          <span class="dx-fleet__status"><span class="dx-fleet__dot" aria-hidden="true" />{{ LABEL[a.status] }}</span>
          <span v-if="a.task" class="dx-fleet__task">{{ a.task }}</span>
          <span v-if="a.progress !== undefined" class="dx-fleet__progress" aria-hidden="true">
            <span :style="{ width: `${Math.round(Math.max(0, Math.min(1, a.progress)) * 100)}%` }" />
          </span>
          <span v-if="a.progress !== undefined" class="dx-fleet__sr">, {{ Math.round(a.progress * 100) }}% done</span>
          <span v-if="a.lastSeen" class="dx-fleet__seen">{{ a.lastSeen }}</span>
        </button>
      </li>
    </ul>
  </section>
</template>

<style>
.dx-fleet {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 15px;
  border: 1px solid var(--dx-line);
  border-radius: var(--dx-radius-lg);
  background: var(--dx-paper);
  color: var(--dx-ink);
}
.dx-fleet__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 14px;
}
.dx-fleet__title {
  margin: 0;
  font-size: 13.5px;
  font-weight: 640;
}
.dx-fleet__counts {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 11.5px;
  color: var(--dx-muted);
}
.dx-fleet__counts li,
.dx-fleet__status {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.dx-fleet__dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--dx-border-strong);
}
.dx-fleet [data-status="running"] > .dx-fleet__dot,
.dx-fleet [data-status="running"] .dx-fleet__status .dx-fleet__dot {
  background: var(--dx-accent);
}
.dx-fleet [data-status="waiting"] > .dx-fleet__dot,
.dx-fleet [data-status="waiting"] .dx-fleet__status .dx-fleet__dot,
.dx-fleet [data-status="blocked"] > .dx-fleet__dot,
.dx-fleet [data-status="blocked"] .dx-fleet__status .dx-fleet__dot {
  background: var(--dx-warning-solid);
}
.dx-fleet [data-status="failed"] > .dx-fleet__dot,
.dx-fleet [data-status="failed"] .dx-fleet__status .dx-fleet__dot {
  background: var(--dx-danger-solid);
}
.dx-fleet [data-status="done"] > .dx-fleet__dot,
.dx-fleet [data-status="done"] .dx-fleet__status .dx-fleet__dot {
  background: var(--dx-success-solid);
}
.dx-fleet__list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.dx-fleet__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 3px 12px;
  width: 100%;
  padding: 8px 10px;
  border: 1px solid transparent;
  border-radius: var(--dx-radius-md);
  background: none;
  font: inherit;
  text-align: left;
  color: inherit;
  cursor: pointer;
}
.dx-fleet__row:hover {
  background: var(--dx-wash);
}
.dx-fleet__row:focus-visible {
  outline: 2px solid var(--dx-accent);
  outline-offset: 1px;
}
.dx-fleet__row[aria-current="true"] {
  border-color: var(--dx-accent);
  background: var(--dx-wash);
}
.dx-fleet__who {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}
.dx-fleet__name {
  font-size: 13px;
  font-weight: 600;
}
.dx-fleet__model {
  font-family: var(--dx-mono);
  font-size: 10.5px;
  color: var(--dx-muted);
}
.dx-fleet__status {
  font-size: 11.5px;
  font-weight: 560;
}
.dx-fleet [data-status="failed"] .dx-fleet__status {
  color: var(--dx-danger);
}
.dx-fleet__task {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  color: var(--dx-muted);
}
.dx-fleet__seen {
  grid-column: 2;
  grid-row: 2;
  font-family: var(--dx-mono);
  font-size: 10.5px;
  color: var(--dx-muted);
  text-align: right;
}
.dx-fleet__progress {
  grid-column: 1 / -1;
  height: 4px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--dx-surface-subtle);
}
.dx-fleet__progress span {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--dx-accent);
}
.dx-fleet__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-fleet { corner-shape: squircle; border-radius: calc(var(--dx-radius-lg) * 1.75); }
  .dx-fleet__dot { corner-shape: round; border-radius: 999px; }
  .dx-fleet__row { corner-shape: squircle; border-radius: calc(var(--dx-radius-md) * 1.75); }
  .dx-fleet__progress { corner-shape: round; border-radius: 999px; }
  .dx-fleet__progress span { corner-shape: round; border-radius: 999px; }
}
/* squircle:end */
</style>
