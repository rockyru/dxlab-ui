<script setup lang="ts">
import { computed, useId } from "vue";
import DxButton from "./button.vue";

type Row = { kind: "hunk" | "add" | "del" | "ctx" | "meta"; text: string; old?: number; new?: number };

const props = withDefaults(
  defineProps<{
    /** One file's unified diff, as git diff or an agent's patch prints it. */
    patch: string;
    /** Overrides the name read from the patch's +++ line. */
    fileName?: string;
    /** Height of the scrolling area, in px. */
    maxHeight?: number;
    /** Shows Accept and Reject, for a patch that waits on a person. */
    reviewable?: boolean;
    acceptLabel?: string;
    rejectLabel?: string;
  }>(),
  { fileName: "", maxHeight: 360, reviewable: false, acceptLabel: "Accept", rejectLabel: "Reject" },
);
const emit = defineEmits<{ accept: []; reject: [] }>();

const titleId = useId();

const parsed = computed(() => {
  const rows: Row[] = [];
  let file = "";
  let oldNo = 0;
  let newNo = 0;
  let inHunk = false;
  // Drop the empty piece after a trailing newline; any other blank line is context whose leading space was stripped.
  const lines = props.patch.replace(/\r\n/g, "\n").split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  for (const line of lines) {
    const h = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(line);
    if (h) {
      oldNo = Number(h[1]);
      newNo = Number(h[2]);
      inHunk = true;
      rows.push({ kind: "hunk", text: line });
    } else if (!inHunk) {
      const m = /^(\+\+\+|---) (?:[ab]\/)?(.+)$/.exec(line);
      const target = m?.[2];
      if (target && target !== "/dev/null" && (m?.[1] === "+++" || !file)) file = target;
    } else if (line.startsWith("diff --git")) {
      break; // one file per view
    } else if (line.startsWith("+")) {
      rows.push({ kind: "add", text: line.slice(1), new: newNo++ });
    } else if (line.startsWith("-")) {
      rows.push({ kind: "del", text: line.slice(1), old: oldNo++ });
    } else if (line.startsWith("\\")) {
      rows.push({ kind: "meta", text: line.slice(2) });
    } else if (line.startsWith(" ") || line === "") {
      rows.push({ kind: "ctx", text: line.slice(1), old: oldNo++, new: newNo++ });
    }
  }
  return { rows, file };
});
const name = computed(() => props.fileName || parsed.value.file || "Changes");
const added = computed(() => parsed.value.rows.filter((r) => r.kind === "add").length);
const removed = computed(() => parsed.value.rows.filter((r) => r.kind === "del").length);
const SIGN = { add: "+", del: "-", ctx: " " } as const;
const SR = { add: "Added: ", del: "Removed: ", ctx: "" } as const;
</script>

<template>
  <section class="dx-diff" :aria-labelledby="titleId">
    <header class="dx-diff__head">
      <h3 :id="titleId" class="dx-diff__title">{{ name }}</h3>
      <span class="dx-diff__stat">
        <span class="dx-diff__plus" aria-hidden="true">+{{ added }}</span>
        <span class="dx-diff__minus" aria-hidden="true">−{{ removed }}</span>
        <span class="dx-diff__sr">{{ added }} lines added, {{ removed }} removed</span>
      </span>
    </header>
    <div
      class="dx-diff__scroll"
      role="region"
      :aria-labelledby="titleId"
      tabindex="0"
      :style="{ maxHeight: `${props.maxHeight}px` }"
    >
      <table class="dx-diff__table">
        <tbody>
          <tr v-for="(r, i) in parsed.rows" :key="i" class="dx-diff__row" :data-kind="r.kind">
            <template v-if="r.kind === 'hunk' || r.kind === 'meta'">
              <td class="dx-diff__info" colspan="3">{{ r.text }}</td>
            </template>
            <template v-else>
              <td class="dx-diff__num" aria-hidden="true">{{ r.old ?? "" }}</td>
              <td class="dx-diff__num" aria-hidden="true">{{ r.new ?? "" }}</td>
              <td class="dx-diff__code">
                <span class="dx-diff__sign" aria-hidden="true">{{ SIGN[r.kind] }}</span>
                <span v-if="SR[r.kind]" class="dx-diff__sr">{{ SR[r.kind] }}</span>{{ r.text }}
              </td>
            </template>
          </tr>
        </tbody>
      </table>
    </div>
    <footer v-if="props.reviewable" class="dx-diff__foot">
      <DxButton variant="ghost" size="sm" @click="emit('reject')">{{ props.rejectLabel }}</DxButton>
      <DxButton variant="primary" size="sm" @click="emit('accept')">{{ props.acceptLabel }}</DxButton>
    </footer>
  </section>
</template>

<style>
.dx-diff {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 15px;
  border: 1px solid var(--dx-line);
  border-radius: var(--dx-radius-lg);
  background: var(--dx-paper);
  color: var(--dx-ink);
}
.dx-diff__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.dx-diff__title {
  min-width: 0;
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: var(--dx-mono);
  font-size: 12.5px;
  font-weight: 600;
}
.dx-diff__stat {
  display: flex;
  flex: none;
  gap: 8px;
  font-family: var(--dx-mono);
  font-size: 12px;
  font-weight: 600;
}
.dx-diff__plus {
  color: var(--dx-success);
}
.dx-diff__minus {
  color: var(--dx-danger);
}
.dx-diff__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.dx-diff__scroll {
  overflow: auto;
  border: 1px solid var(--dx-line);
  border-radius: var(--dx-radius-md);
  background: var(--dx-paper);
}
.dx-diff__scroll:focus-visible {
  outline: 2px solid var(--dx-accent);
  outline-offset: 1px;
}
.dx-diff__table {
  width: 100%;
  border-collapse: collapse;
  font-family: var(--dx-mono);
  font-size: 12px;
  line-height: 1.6;
}
.dx-diff__row[data-kind="add"] {
  background: var(--dx-success-bg);
}
.dx-diff__row[data-kind="del"] {
  background: var(--dx-danger-bg);
}
.dx-diff__info {
  padding: 3px 10px;
  background: var(--dx-surface-subtle);
  color: var(--dx-muted);
}
.dx-diff__num {
  width: 1%;
  padding: 0 8px;
  text-align: right;
  white-space: nowrap;
  color: var(--dx-muted);
  user-select: none;
}
.dx-diff__code {
  position: relative;
  padding: 0 10px 0 4px;
  white-space: pre;
}
.dx-diff__sign {
  display: inline-block;
  width: 2ch;
  color: var(--dx-muted);
  user-select: none;
}
[data-kind="add"] .dx-diff__sign {
  color: var(--dx-success);
}
[data-kind="del"] .dx-diff__sign {
  color: var(--dx-danger);
}
.dx-diff__foot {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

/* squircle:start (generated by scripts/squircle.mjs; do not edit) */
@supports (corner-shape: squircle) {
  .dx-diff { corner-shape: squircle; border-radius: calc(var(--dx-radius-lg) * 1.75); }
  .dx-diff__scroll { corner-shape: squircle; border-radius: calc(var(--dx-radius-md) * 1.75); }
}
/* squircle:end */
</style>
