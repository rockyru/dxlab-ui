<script setup lang="ts">
import { computed, ref } from "vue";
import DxSidebar from "~~/registry/vue/sidebar.vue";
import DxSegmented from "~~/registry/vue/segmented.vue";
import DxBadge from "~~/registry/vue/badge.vue";
import DxAvatar from "~~/registry/vue/avatar.vue";
import DxDrawer from "~~/registry/vue/drawer.vue";
import DxDatePicker from "~~/registry/vue/date-picker.vue";
import DxSelect from "~~/registry/vue/select.vue";
import DxButton from "~~/registry/vue/button.vue";
import DxInput from "~~/registry/vue/input.vue";
import DxTextarea from "~~/registry/vue/textarea.vue";

type Status = "backlog" | "progress" | "review" | "done";
type Priority = "low" | "medium" | "high" | "urgent";
interface Task {
  id: number;
  title: string;
  project: string;
  status: Status;
  priority: Priority;
  tag: string;
  due: string | null;
  assignee: string;
  description: string;
}

const projects = [
  { id: "all", name: "All projects" },
  { id: "registry", name: "Registry v2" },
  { id: "docs", name: "Docs site" },
  { id: "marketing", name: "Marketing" },
];
const people = [
  { value: "mara", label: "Mara Santos" },
  { value: "joel", label: "Joel Reyes" },
  { value: "ines", label: "Ines Cruz" },
  { value: "kai", label: "Kai Tan" },
  { value: "none", label: "Unassigned" },
];
const personName = (id: string) => people.find((p) => p.value === id)?.label ?? "Unassigned";

const columns: { id: Status; label: string }[] = [
  { id: "backlog", label: "Backlog" },
  { id: "progress", label: "In progress" },
  { id: "review", label: "In review" },
  { id: "done", label: "Done" },
];
const statusOptions = columns.map((c) => ({ value: c.id, label: c.label }));
const priorityOptions = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "urgent", label: "Urgent" },
];
const projectOptions = projects.filter((p) => p.id !== "all").map((p) => ({ value: p.id, label: p.name }));
const priorityTone: Record<Priority, "neutral" | "warning" | "danger" | "accent"> = {
  low: "neutral",
  medium: "accent",
  high: "warning",
  urgent: "danger",
};

const tasks = ref<Task[]>([
  { id: 1, title: "Publish shadcn-vue registry index", project: "registry", status: "progress", priority: "high", tag: "Release", due: "2026-12-14", assignee: "mara", description: "Generate registry.json and verify every item installs with the CLI." },
  { id: 2, title: "Audit focus rings in dark surface", project: "registry", status: "review", priority: "medium", tag: "A11y", due: "2026-12-12", assignee: "ines", description: "Check every interactive component against the contrast tokens." },
  { id: 3, title: "Add date-range-picker presets", project: "registry", status: "backlog", priority: "low", tag: "Feature", due: "2026-12-22", assignee: "joel", description: "Last 7 days, last 30 days, this quarter." },
  { id: 4, title: "Fix drawer scroll lock on iOS", project: "registry", status: "progress", priority: "urgent", tag: "Bug", due: "2026-12-11", assignee: "kai", description: "Body scrolls behind the drawer on Safari 17." },
  { id: 5, title: "Ship token-input keyboard support", project: "registry", status: "done", priority: "medium", tag: "Feature", due: "2026-12-05", assignee: "mara", description: "Backspace removes the last token; arrows move between tokens." },
  { id: 6, title: "Write getting-started guide", project: "docs", status: "review", priority: "high", tag: "Content", due: "2026-12-13", assignee: "ines", description: "Install, theme, first component in five minutes." },
  { id: 7, title: "Add llms.txt and component index", project: "docs", status: "done", priority: "low", tag: "SEO", due: "2026-12-03", assignee: "joel", description: "Machine-readable listing of every component page." },
  { id: 8, title: "Live code editor for examples", project: "docs", status: "backlog", priority: "medium", tag: "Feature", due: "2027-01-08", assignee: "kai", description: "Editable previews with instant reload." },
  { id: 9, title: "Migrate search to local index", project: "docs", status: "progress", priority: "medium", tag: "Perf", due: "2026-12-18", assignee: "mara", description: "Replace the hosted search with a prebuilt client index." },
  { id: 10, title: "Launch announcement post", project: "marketing", status: "progress", priority: "high", tag: "Content", due: "2026-12-15", assignee: "ines", description: "Draft, screenshots, and social cards." },
  { id: 11, title: "Design Open Graph images", project: "marketing", status: "review", priority: "low", tag: "Design", due: "2026-12-16", assignee: "joel", description: "One template, generated per component page." },
  { id: 12, title: "Collect early adopter quotes", project: "marketing", status: "backlog", priority: "medium", tag: "Outreach", due: null, assignee: "none", description: "Ask five teams already using the registry." },
  { id: 13, title: "Newsletter: December update", project: "marketing", status: "done", priority: "low", tag: "Content", due: "2026-12-08", assignee: "kai", description: "Changelog highlights and roadmap." },
  { id: 14, title: "Version component changelog", project: "registry", status: "backlog", priority: "medium", tag: "Docs", due: "2026-12-30", assignee: "none", description: "Per-component history with breaking-change flags." },
]);

const project = ref("registry");
const view = ref("board");
const query = ref("");

const projectCount = (id: string) =>
  id === "all" ? tasks.value.length : tasks.value.filter((t) => t.project === id).length;

const sidebarGroups = computed(() => [
  {
    title: "Projects",
    items: projects.map((p) => ({
      key: p.id,
      label: `${p.name} · ${projectCount(p.id)}`,
      active: project.value === p.id,
    })),
  },
]);

const projectTitle = computed(() => projects.find((p) => p.id === project.value)?.name ?? "Tasks");

const visible = computed(() => {
  const q = query.value.trim().toLowerCase();
  return tasks.value.filter(
    (t) =>
      (project.value === "all" || t.project === project.value) &&
      (!q || t.title.toLowerCase().includes(q) || t.tag.toLowerCase().includes(q)),
  );
});
const byStatus = (s: Status) => visible.value.filter((t) => t.status === s);

const today = "2026-12-11";
const dueFmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
function dueLabel(d: string | null) {
  return d ? dueFmt.format(new Date(`${d}T00:00:00Z`)) : "No date";
}
const isOverdue = (t: Task) => !!t.due && t.due < today && t.status !== "done";

/* Drawer */
const drawerOpen = ref(false);
const editingId = ref<number | null>(null);
const draft = ref<Task>(blank());
let nextId = 100;

function blank(): Task {
  return {
    id: 0,
    title: "",
    project: project.value === "all" ? "registry" : project.value,
    status: "backlog",
    priority: "medium",
    tag: "Task",
    due: null,
    assignee: "none",
    description: "",
  };
}
function openTask(t: Task) {
  editingId.value = t.id;
  drawerOpen.value = true;
}
function newTask() {
  editingId.value = null;
  draft.value = blank();
  drawerOpen.value = true;
}
// Editing an existing task mutates it directly so the board updates live;
// a new task edits a draft until "Create task".
const current = computed<Task>(() => tasks.value.find((t) => t.id === editingId.value) ?? draft.value);
const isNew = computed(() => editingId.value === null);
const drawerTitle = computed(() => (isNew.value ? "New task" : `Task #${editingId.value}`));
const canCreate = computed(() => draft.value.title.trim().length > 0);

function setField<K extends keyof Task>(key: K, value: Task[K]) {
  current.value[key] = value;
}
function createTask() {
  if (!canCreate.value) return;
  tasks.value.unshift({ ...draft.value, title: draft.value.title.trim(), id: nextId++ });
  drawerOpen.value = false;
}
function deleteTask() {
  tasks.value = tasks.value.filter((t) => t.id !== editingId.value);
  drawerOpen.value = false;
}

/* Moving cards */
function move(t: Task, dir: -1 | 1) {
  const i = columns.findIndex((c) => c.id === t.status);
  const next = columns[i + dir];
  if (next) t.status = next.id;
}
const dragId = ref<number | null>(null);
const dragOver = ref<Status | null>(null);
function onDrop(s: Status) {
  const t = tasks.value.find((x) => x.id === dragId.value);
  if (t) t.status = s;
  dragId.value = null;
  dragOver.value = null;
}
const statusLabel = (s: Status) => columns.find((c) => c.id === s)?.label ?? s;
</script>

<template>
  <div class="pm">
    <aside class="pm__side">
      <div class="pm__brand">
        <span class="pm__mark" aria-hidden="true" />
        <span>Workspace</span>
      </div>
      <DxSidebar :groups="sidebarGroups" label="Projects" @select="project = $event" />
      <div class="pm__me">
        <DxAvatar name="Mara Santos" size="sm" />
        <span>Mara Santos</span>
      </div>
    </aside>

    <section class="pm__main">
      <header class="pm__top">
        <div class="pm__titlebox">
          <h2 class="pm__title">{{ projectTitle }}</h2>
          <span class="pm__sub">{{ visible.length }} tasks</span>
        </div>
        <DxSegmented
          v-model="view"
          size="sm"
          aria-label="Task view"
          :items="[
            { value: 'board', label: 'Board' },
            { value: 'list', label: 'List' },
          ]"
        />
        <div class="pm__search">
          <DxInput v-model="query" aria-label="Search tasks" placeholder="Search tasks" clearable />
        </div>
        <DxButton variant="primary" size="sm" @click="newTask">
          <template #leading>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            </svg>
          </template>
          New task
        </DxButton>
      </header>

      <div class="pm__projects" role="group" aria-label="Project filter">
        <button
          v-for="p in projects"
          :key="p.id"
          type="button"
          class="pm__chip"
          :aria-pressed="project === p.id"
          @click="project = p.id"
        >
          {{ p.name }}
        </button>
      </div>

      <!-- Board -->
      <div v-if="view === 'board'" class="pm__board">
        <section
          v-for="col in columns"
          :key="col.id"
          class="pm__col"
          :class="{ 'is-over': dragOver === col.id }"
          :aria-label="col.label"
          @dragover.prevent="dragOver = col.id"
          @dragleave="dragOver = null"
          @drop.prevent="onDrop(col.id)"
        >
          <h3 class="pm__colhead">
            <span>{{ col.label }}</span>
            <small>{{ byStatus(col.id).length }}</small>
          </h3>
          <ul class="pm__cards">
            <li
              v-for="t in byStatus(col.id)"
              :key="t.id"
              class="pm__card"
              :class="{ 'is-dragging': dragId === t.id }"
              draggable="true"
              @dragstart="dragId = t.id"
              @dragend="
                dragId = null;
                dragOver = null;
              "
            >
              <button type="button" class="pm__open" @click="openTask(t)">
                <span class="pm__cardtitle">{{ t.title }}</span>
              </button>
              <div class="pm__meta">
                <DxBadge tone="neutral">{{ t.tag }}</DxBadge>
                <DxBadge :tone="priorityTone[t.priority]" dot>{{ t.priority }}</DxBadge>
              </div>
              <div class="pm__foot">
                <span class="pm__due" :class="{ 'is-late': isOverdue(t) }">
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <rect x="2" y="3" width="12" height="11" rx="2" stroke="currentColor" stroke-width="1.4" />
                    <path d="M2 7h12M5.5 1.5v3M10.5 1.5v3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
                  </svg>
                  {{ dueLabel(t.due) }}
                </span>
                <span class="pm__move">
                  <button
                    type="button"
                    class="pm__mv"
                    :aria-label="`Move ${t.title} to previous column`"
                    :disabled="t.status === 'backlog'"
                    @click="move(t, -1)"
                  >
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3L5 8l5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
                  </button>
                  <button
                    type="button"
                    class="pm__mv"
                    :aria-label="`Move ${t.title} to next column`"
                    :disabled="t.status === 'done'"
                    @click="move(t, 1)"
                  >
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3l5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
                  </button>
                </span>
                <DxAvatar v-if="t.assignee !== 'none'" :name="personName(t.assignee)" size="sm" />
                <span v-else class="pm__noone" role="img" aria-label="Unassigned" />
              </div>
            </li>
            <li v-if="!byStatus(col.id).length" class="pm__empty">No tasks</li>
          </ul>
        </section>
      </div>

      <!-- List -->
      <div v-else class="pm__list">
        <table class="pm__table">
          <thead>
            <tr>
              <th scope="col">Task</th>
              <th scope="col" class="pm__hide-sm">Status</th>
              <th scope="col" class="pm__hide-sm">Priority</th>
              <th scope="col">Assignee</th>
              <th scope="col">Due</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="t in visible" :key="t.id">
              <td>
                <div class="pm__tcell">
                  <button type="button" class="pm__rowbtn" @click="openTask(t)">{{ t.title }}</button>
                  <DxBadge tone="neutral">{{ t.tag }}</DxBadge>
                </div>
              </td>
              <td class="pm__hide-sm">
                <DxBadge :tone="t.status === 'done' ? 'success' : t.status === 'review' ? 'accent' : 'neutral'" dot>
                  {{ statusLabel(t.status) }}
                </DxBadge>
              </td>
              <td class="pm__hide-sm">
                <DxBadge :tone="priorityTone[t.priority]">{{ t.priority }}</DxBadge>
              </td>
              <td>
                <span class="pm__who">
                  <DxAvatar v-if="t.assignee !== 'none'" :name="personName(t.assignee)" size="sm" />
                  <span class="pm__whoname">{{ personName(t.assignee) }}</span>
                </span>
              </td>
              <td :class="{ 'pm__late': isOverdue(t) }">{{ dueLabel(t.due) }}</td>
            </tr>
            <tr v-if="!visible.length">
              <td colspan="5" class="pm__empty">No tasks match.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <DxDrawer v-model:open="drawerOpen" :title="drawerTitle" description="Changes save as you type." side="right">
      <div class="pm__form">
        <DxInput
          :model-value="current.title"
          label="Title"
          placeholder="What needs doing?"
          @update:model-value="setField('title', $event)"
        />
        <div class="pm__row2">
          <DxSelect
            :model-value="current.status"
            label="Status"
            :options="statusOptions"
            @update:model-value="setField('status', $event as Status)"
          />
          <DxSelect
            :model-value="current.priority"
            label="Priority"
            :options="priorityOptions"
            @update:model-value="setField('priority', $event as Priority)"
          />
        </div>
        <div class="pm__row2">
          <DxSelect
            :model-value="current.assignee"
            label="Assignee"
            :options="people"
            @update:model-value="setField('assignee', $event ?? '')"
          />
          <DxSelect
            :model-value="current.project"
            label="Project"
            :options="projectOptions"
            @update:model-value="setField('project', $event ?? '')"
          />
        </div>
        <DxDatePicker
          :model-value="current.due"
          label="Due date"
          placeholder="No due date"
          @update:model-value="setField('due', $event)"
        />
        <DxTextarea
          :model-value="current.description"
          label="Description"
          placeholder="Add context, links, acceptance criteria"
          @update:model-value="setField('description', $event)"
        />
      </div>
      <template #footer="{ close }">
        <DxButton v-if="!isNew" variant="danger" size="sm" @click="deleteTask">Delete</DxButton>
        <span class="pm__spacer" />
        <DxButton variant="ghost" size="sm" @click="close">{{ isNew ? "Cancel" : "Close" }}</DxButton>
        <DxButton v-if="isNew" variant="primary" size="sm" :disabled="!canCreate" @click="createTask">
          Create task
        </DxButton>
      </template>
    </DxDrawer>
  </div>
</template>

<style scoped>
.pm {
  height: 100%;
  min-height: 0;
  overflow: hidden;
  display: grid;
  grid-template-columns: 210px minmax(0, 1fr);
  background: var(--dx-paper);
  color: var(--dx-ink);
  font-size: 13px;
}
.pm__side {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 0;
  overflow-y: auto;
  padding: 14px 10px;
  background: var(--dx-surface-subtle);
  border-right: 1px solid var(--dx-line);
}
.pm__brand {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 2px 6px;
  font-weight: 600;
}
.pm__mark {
  width: 16px;
  height: 16px;
  border-radius: var(--dx-radius-sm);
  background: var(--dx-accent);
}
.pm__me {
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 6px 0;
  border-top: 1px solid var(--dx-line);
  color: var(--dx-muted);
}
.pm__main {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}
.pm__top {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--dx-line);
  flex-wrap: wrap;
}
.pm__titlebox {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-right: auto;
  min-width: 0;
}
.pm__title {
  margin: 0;
  font-size: 16px;
  font-weight: 650;
  letter-spacing: -0.01em;
  white-space: nowrap;
}
.pm__sub {
  color: var(--dx-muted);
  font-size: 12px;
  white-space: nowrap;
}
.pm__search {
  width: 200px;
}
.pm__projects {
  display: none;
  gap: 6px;
  padding: 10px 16px 0;
  overflow-x: auto;
  flex-shrink: 0;
}
.pm__chip {
  flex-shrink: 0;
  padding: 4px 10px;
  border: 1px solid var(--dx-line);
  border-radius: 999px;
  background: var(--dx-paper);
  color: var(--dx-muted);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.pm__chip[aria-pressed="true"] {
  background: var(--dx-ink);
  border-color: var(--dx-ink);
  color: var(--dx-paper);
}
.pm__chip:focus-visible,
.pm__open:focus-visible,
.pm__rowbtn:focus-visible,
.pm__mv:focus-visible {
  outline: 2px solid var(--dx-accent);
  outline-offset: 2px;
}

/* Board */
.pm__board {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(210px, 1fr));
  gap: 12px;
  padding: 14px 16px 16px;
  overflow: auto;
}
.pm__col {
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  padding: 8px;
  border-radius: var(--dx-radius-lg);
  background: var(--dx-surface-subtle);
  border: 1px solid transparent;
}
.pm__col.is-over {
  border-color: var(--dx-accent);
}
.pm__colhead {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 2px 4px 8px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--dx-muted);
}
.pm__colhead small {
  font-size: 11px;
  padding: 0 6px;
  border-radius: 999px;
  background: var(--dx-line);
  color: var(--dx-ink);
}
.pm__cards {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow-y: auto;
  min-height: 0;
}
.pm__card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  background: var(--dx-paper);
  border: 1px solid var(--dx-line);
  border-radius: var(--dx-radius-md);
  cursor: grab;
}
.pm__card:hover {
  border-color: var(--dx-border-strong);
}
.pm__card.is-dragging {
  opacity: 0.45;
}
.pm__open {
  all: unset;
  display: block;
  cursor: pointer;
  border-radius: var(--dx-radius-sm);
}
.pm__cardtitle {
  font-weight: 550;
  line-height: 1.35;
}
.pm__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.pm__foot {
  display: flex;
  align-items: center;
  gap: 8px;
}
.pm__due {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-right: auto;
  font-size: 12px;
  color: var(--dx-muted);
}
.pm__due.is-late,
.pm__late {
  color: var(--dx-danger);
}
.pm__move {
  display: inline-flex;
  gap: 2px;
}
.pm__mv {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: 1px solid var(--dx-line);
  border-radius: var(--dx-radius-sm);
  background: var(--dx-paper);
  color: var(--dx-muted);
  cursor: pointer;
}
.pm__mv:hover:not(:disabled) {
  color: var(--dx-ink);
  border-color: var(--dx-border-strong);
}
.pm__mv:disabled {
  opacity: 0.35;
  cursor: default;
}
.pm__noone {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px dashed var(--dx-border-strong);
}
.pm__empty {
  padding: 14px 8px;
  text-align: center;
  color: var(--dx-muted);
  font-size: 12px;
}

/* List */
.pm__list {
  flex: 1;
  min-height: 0;
  overflow: auto;
}
.pm__table {
  width: 100%;
  border-collapse: collapse;
}
.pm__table th {
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 8px 16px;
  text-align: left;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--dx-muted);
  background: var(--dx-surface-subtle);
  border-bottom: 1px solid var(--dx-line);
}
.pm__table td {
  padding: 9px 16px;
  border-bottom: 1px solid var(--dx-line);
  white-space: nowrap;
}
.pm__table tbody tr:hover {
  background: var(--dx-surface-subtle);
}
.pm__tcell {
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: normal;
}
.pm__table td:first-child {
  white-space: normal;
}
.pm__rowbtn {
  all: unset;
  cursor: pointer;
  font-weight: 550;
  border-radius: var(--dx-radius-sm);
}
.pm__rowbtn:hover {
  color: var(--dx-accent-ink);
}
.pm__who {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

/* Drawer content (rendered in a portal; :deep not needed since classes are on our own elements) */
.pm__form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.pm__row2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.pm__spacer {
  margin-right: auto;
}

@container (max-width: 960px) {
  .pm__search {
    width: 150px;
  }
}
@container (max-width: 720px) {
  .pm {
    grid-template-columns: minmax(0, 1fr);
  }
  .pm__side {
    display: none;
  }
  .pm__projects {
    display: flex;
  }
  .pm__top {
    padding: 10px 12px;
    gap: 8px;
  }
  .pm__sub {
    display: none;
  }
  .pm__title {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .pm__search {
    order: 5;
    width: 100%;
  }
  .pm__board {
    display: flex;
    padding: 12px;
  }
  .pm__col {
    flex: 0 0 240px;
  }
  .pm__hide-sm {
    display: none;
  }
  .pm__table th,
  .pm__table td {
    padding: 8px 12px;
  }
  .pm__whoname {
    display: none;
  }
}
@media (max-width: 480px) {
  .pm__row2 {
    grid-template-columns: 1fr;
  }
}
</style>

