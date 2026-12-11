<script setup lang="ts">
import { computed, defineComponent, h, nextTick, ref, type PropType } from "vue";
import DxAvatar from "~~/registry/vue/avatar.vue";
import DxBadge from "~~/registry/vue/badge.vue";
import DxButton from "~~/registry/vue/button.vue";
import DxDropdownMenu from "~~/registry/vue/dropdown-menu.vue";
import DxInput from "~~/registry/vue/input.vue";
import DxItem from "~~/registry/vue/item.vue";
import DxModal from "~~/registry/vue/modal.vue";
import DxTextarea from "~~/registry/vue/textarea.vue";
import DxToast from "~~/registry/vue/toast.vue";

type FolderKey = "inbox" | "starred" | "sent" | "drafts" | "archive" | "trash";
type Label = "Work" | "Personal" | "Billing";
type Tone = "accent" | "ink" | "neutral";

interface Reply {
  id: number;
  from: string;
  time: string;
  body: string;
}
interface Mail {
  id: number;
  from: string;
  email: string;
  subject: string;
  time: string;
  body: string[];
  folder: Exclude<FolderKey, "starred">;
  labels: Label[];
  unread: boolean;
  starred: boolean;
  replies: Reply[];
}

/* Small stroke icon component, local so the app stays self-contained. */
const ICON_PATHS: Record<string, string> = {
  inbox: "M2.5 9.5l1.7-5.2a1 1 0 0 1 .95-.7h5.7a1 1 0 0 1 .95.7l1.7 5.2M2.5 9.5v3a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-3M2.5 9.5h3.3l.7 1.5h3l.7-1.5h3.3",
  star: "M8 2l1.8 3.8 4.2.55-3.05 2.9.75 4.15L8 11.4l-3.7 2 .75-4.15L2 6.35l4.2-.55L8 2z",
  send: "M14 2L7.2 8.8M14 2l-4.5 12-2.3-5.2L2 6.5 14 2z",
  file: "M4 2h5l3 3v8.5a.5.5 0 0 1-.5.5h-7.5a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5zM9 2v3h3M5.5 8.5h5M5.5 11h3",
  archive: "M2.5 3.5h11v2.5h-11zM3.5 6v6.5a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V6M6.5 8.5h3",
  trash: "M3 4.5h10M6.5 4.5V3a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v1.5M4.5 4.5l.5 8.5a1 1 0 0 0 1 .9h4a1 1 0 0 0 1-.9l.5-8.5M6.8 7v4M9.2 7v4",
  reply: "M6.5 3.5L2.5 7.5l4 4M2.5 7.5h6a4.5 4.5 0 0 1 4.5 4.5v.5",
  more: "M3.5 8h.01M8 8h.01M12.5 8h.01",
  back: "M10 3.5L5.5 8l4.5 4.5",
  search: "M7 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM14 14l-3.5-3.5",
  edit: "M2.5 13.5l.7-3L11 2.7a1.2 1.2 0 0 1 1.7 0l.6.6a1.2 1.2 0 0 1 0 1.7L5.5 12.8l-3 .7z",
};
const Ic = defineComponent({
  name: "InboxIcon",
  props: {
    n: { type: String as PropType<string>, required: true },
    fill: { type: Boolean, default: false },
  },
  setup(p) {
    return () =>
      h(
        "svg",
        {
          class: "ibx-ic",
          viewBox: "0 0 16 16",
          width: 16,
          height: 16,
          fill: p.fill ? "currentColor" : "none",
          stroke: "currentColor",
          "stroke-width": 1.4,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "aria-hidden": "true",
        },
        [h("path", { d: ICON_PATHS[p.n] ?? "" })],
      );
  },
});

const labelColors: Record<Label, string> = { Work: "#3b82f6", Personal: "#10b981", Billing: "#f59e0b" };
const labelList: Label[] = ["Work", "Personal", "Billing"];
const tones: Tone[] = ["accent", "ink", "neutral"];
const toneFor = (name: string): Tone => tones[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % 3]!;

const folders: { key: FolderKey; label: string; icon: string }[] = [
  { key: "inbox", label: "Inbox", icon: "inbox" },
  { key: "starred", label: "Starred", icon: "star" },
  { key: "sent", label: "Sent", icon: "send" },
  { key: "drafts", label: "Drafts", icon: "file" },
  { key: "archive", label: "Archive", icon: "archive" },
  { key: "trash", label: "Trash", icon: "trash" },
];

const ME = "You";
let uid = 100;

const mails = ref<Mail[]>([
  {
    id: 1, from: "Priya Raman", email: "priya@northwind.dev", subject: "Design review: new registry install flow",
    time: "9:41 AM", folder: "inbox", labels: ["Work"], unread: true, starred: true, replies: [],
    body: [
      "Hi team,",
      "I put the revised install flow into Figma and left notes on every step. The biggest change is that the CLI command now sits above the fold, with the manual copy option tucked behind a tab.",
      "Can we walk through it tomorrow at 11:00? I would like a decision on the empty state before engineering picks it up.",
      "Thanks, Priya",
    ],
  },
  {
    id: 2, from: "Marcus Webb", email: "marcus@northwind.dev", subject: "Re: Nuxt 4 upgrade, build times",
    time: "8:15 AM", folder: "inbox", labels: ["Work"], unread: true, starred: false, replies: [],
    body: [
      "Quick update on the upgrade branch: cold builds dropped from 94s to 61s, and the dev server starts roughly twice as fast.",
      "Two things still failing: the og-image module and one e2e spec that relied on the old data fetching order. I have a fix for the spec, the module needs a patch upstream.",
      "I will open the PR once the spec is green.",
    ],
  },
  {
    id: 3, from: "Cloudflare", email: "billing@cloudflare.com", subject: "Your invoice for November is ready",
    time: "7:02 AM", folder: "inbox", labels: ["Billing"], unread: true, starred: false, replies: [],
    body: [
      "Your invoice for November 2026 is now available. Total due: $24.80, charged to the card ending in 4242 on December 14.",
      "Workers requests: 8.2M. KV reads: 1.4M. R2 storage: 38 GB. Usage is 11 percent lower than last month.",
    ],
  },
  {
    id: 4, from: "Hana Sato", email: "hana@northwind.dev", subject: "Release notes draft for v0.18",
    time: "Yesterday", folder: "inbox", labels: ["Work"], unread: true, starred: false, replies: [],
    body: [
      "Draft is in the shared doc. Highlights: floating preferences, sample applications, the new toast stacking behaviour and 11 fixes.",
      "I need a quick sanity check on the migration note for the sidebar API. Does the old prop still work with a warning?",
    ],
  },
  {
    id: 5, from: "Daniel Okafor", email: "daniel.okafor@gmail.com", subject: "Saturday hike, still on?",
    time: "Yesterday", folder: "inbox", labels: ["Personal"], unread: false, starred: false, replies: [],
    body: [
      "Forecast looks clear until noon. I can drive, meet at the trailhead at 6:30 so we beat the heat.",
      "Bring the good boots this time.",
    ],
  },
  {
    id: 6, from: "Linear", email: "notifications@linear.app", subject: "DX-482 moved to In Review",
    time: "Yesterday", folder: "inbox", labels: ["Work"], unread: false, starred: false, replies: [],
    body: ["Marcus Webb moved DX-482 \"Audit focus rings in dark surface\" from In Progress to In Review.", "Assigned reviewers: you, Priya Raman."],
  },
  {
    id: 7, from: "Elena Duarte", email: "elena@northwind.dev", subject: "Q1 roadmap: need your input on priorities",
    time: "Mon", folder: "inbox", labels: ["Work"], unread: false, starred: true, replies: [],
    body: [
      "I am drafting the Q1 roadmap and want engineering's view before it goes to leadership.",
      "Candidates: figma plugin, theming API v2, accessibility audit, and a docs search overhaul. Please rank them by effort and impact, even roughly.",
      "Deadline for input is Thursday.",
    ],
  },
  {
    id: 8, from: "Stripe", email: "receipts@stripe.com", subject: "Receipt from Northwind Labs #2041-8832",
    time: "Mon", folder: "inbox", labels: ["Billing"], unread: false, starred: false, replies: [],
    body: ["Thanks for your payment of $49.00 to Northwind Labs.", "Receipt number 2041-8832. Paid on December 7 with Visa ending in 4242."],
  },
  {
    id: 9, from: "Tomas Berg", email: "tomas@northwind.dev", subject: "Incident follow-up: elevated 5xx on /r endpoints",
    time: "Sun", folder: "inbox", labels: ["Work"], unread: false, starred: false, replies: [],
    body: [
      "Post-mortem is up. Root cause was a cache key that ignored the version query, so stale JSON was served for about 14 minutes.",
      "Action items: add the version to the key, alert on 5xx above 1 percent for 2 minutes, and add a regression test.",
      "I took the first two; can someone pick up the test?",
    ],
  },
  {
    id: 10, from: "Mina Park", email: "mina.park@gmail.com", subject: "Photos from the offsite",
    time: "Dec 5", folder: "inbox", labels: ["Personal"], unread: false, starred: false, replies: [],
    body: ["Finally uploaded everything to the shared album. The group shot on the pier turned out great.", "Let me know if you want the originals."],
  },
  {
    id: 11, from: "GitHub", email: "noreply@github.com", subject: "[dxlab-ui] Pull request #24 merged",
    time: "Dec 4", folder: "inbox", labels: ["Work"], unread: false, starred: false, replies: [],
    body: ["Pull request #24 \"fix: footer hides on scroll\" was merged into main.", "All checks passed. 3 files changed, 41 additions, 12 deletions."],
  },
  {
    id: 12, from: "Priya Raman", email: "priya@northwind.dev", subject: "Welcome our new design intern",
    time: "Dec 2", folder: "archive", labels: ["Work"], unread: false, starred: false, replies: [],
    body: ["Please say hi to Jules, who starts Monday. Jules will pair with me on the icon set for the first two weeks."],
  },
  {
    id: 13, from: "Hana Sato", email: "hana@northwind.dev", subject: "Docs sprint recap",
    time: "Nov 28", folder: "archive", labels: ["Work"], unread: false, starred: false, replies: [],
    body: ["We closed 23 of 27 docs issues. The remaining four are blocked on the search overhaul."],
  },
  {
    id: 14, from: "Promo Deals", email: "offers@deals.example", subject: "Last chance: 70 percent off hosting",
    time: "Nov 25", folder: "trash", labels: [], unread: false, starred: false, replies: [],
    body: ["Limited time offer. Click now to claim your discount."],
  },
  {
    id: 15, from: ME, email: "to: elena@northwind.dev", subject: "Re: Q1 roadmap draft",
    time: "Dec 1", folder: "sent", labels: ["Work"], unread: false, starred: false, replies: [],
    body: ["Elena, I ranked the four candidates in the doc. Accessibility audit first, theming API second. Happy to talk through the reasoning."],
  },
  {
    id: 16, from: ME, email: "to: team@northwind.dev", subject: "Proposal: weekly demo Fridays",
    time: "Draft", folder: "drafts", labels: ["Work"], unread: false, starred: false, replies: [],
    body: ["Idea: a 20 minute demo slot each Friday where anyone can show what they shipped. Low prep, no slides."],
  },
]);

const folder = ref<FolderKey>("inbox");
const labelFilter = ref<Label | null>(null);
const query = ref("");
const unreadOnly = ref(false);
const selectedId = ref<number | null>(1);
const mobileView = ref<"list" | "reader">("list");
const replyText = ref("");
const replyBox = ref<HTMLElement | null>(null);

const toastOpen = ref(false);
const toastTitle = ref("");
const toastDesc = ref("");
const toastUndo = ref<(() => void) | null>(null);
function toast(title: string, description = "", undo: (() => void) | null = null) {
  toastOpen.value = false;
  toastTitle.value = title;
  toastDesc.value = description;
  toastUndo.value = undo;
  nextTick(() => (toastOpen.value = true));
}

const selected = computed(() => mails.value.find((m) => m.id === selectedId.value) ?? null);
const visible = (m: Mail, f: FolderKey) => (f === "starred" ? m.starred && m.folder !== "trash" : m.folder === f);

const counts = computed(() => {
  const out = {} as Record<FolderKey, number>;
  for (const f of folders) {
    const inF = mails.value.filter((m) => visible(m, f.key));
    out[f.key] = f.key === "drafts" ? inF.length : inF.filter((m) => m.unread).length;
  }
  return out;
});
const labelCounts = computed(() =>
  Object.fromEntries(
    labelList.map((l) => [l, mails.value.filter((m) => m.labels.includes(l) && m.folder !== "trash" && m.unread).length]),
  ) as Record<Label, number>,
);

const list = computed(() => {
  const q = query.value.trim().toLowerCase();
  return mails.value.filter((m) => {
    if (labelFilter.value ? !(m.labels.includes(labelFilter.value) && m.folder !== "trash") : !visible(m, folder.value)) return false;
    if (unreadOnly.value && !m.unread) return false;
    if (!q) return true;
    return [m.from, m.subject, m.body.join(" ")].some((s) => s.toLowerCase().includes(q));
  });
});
const heading = computed(() => labelFilter.value ?? folders.find((f) => f.key === folder.value)!.label);

function snippet(m: Mail) {
  const last = m.replies.at(-1);
  const t = last ? last.body : (m.body.find((p, i) => i > 0 && p.length > 20) ?? m.body[0]!);
  return t;
}

function openFolder(key: FolderKey) {
  folder.value = key;
  labelFilter.value = null;
  mobileView.value = "list";
}
function openLabel(l: Label) {
  labelFilter.value = labelFilter.value === l ? null : l;
  mobileView.value = "list";
}
function select(m: Mail) {
  selectedId.value = m.id;
  m.unread = false;
  replyText.value = "";
  mobileView.value = "reader";
}
function toggleStar(m: Mail) {
  m.starred = !m.starred;
}
function moveTo(m: Mail, to: Mail["folder"], verb: string) {
  const from = m.folder;
  if (from === to) return;
  const idx = list.value.findIndex((x) => x.id === m.id);
  m.folder = to;
  if (selectedId.value === m.id && !visible(m, folder.value) && !labelFilter.value) {
    const next = list.value[idx] ?? list.value[idx - 1] ?? null;
    selectedId.value = next ? next.id : null;
    if (!next) mobileView.value = "list";
    else if (mobileView.value === "reader" && window.matchMedia("(max-width: 700px)").matches) mobileView.value = "list";
  }
  toast(`${verb}`, m.subject, () => {
    m.folder = from;
  });
}
function onMenu(m: Mail, entry: { value?: string }) {
  if (entry.value === "unread") {
    m.unread = true;
    toast("Marked as unread", m.subject);
  } else if (entry.value === "inbox") moveTo(m, "inbox", "Moved to Inbox");
  else if (entry.value === "archive") moveTo(m, "archive", "Moved to Archive");
  else if (entry.value === "trash") moveTo(m, "trash", "Moved to Trash");
}
function menuItems(m: Mail) {
  return [
    { label: "Mark as unread", value: "unread" },
    { type: "separator" as const },
    { type: "label" as const, label: "Move to" },
    { label: "Inbox", value: "inbox", disabled: m.folder === "inbox" },
    { label: "Archive", value: "archive", disabled: m.folder === "archive" },
    { type: "separator" as const },
    { label: "Delete", value: "trash", danger: true, disabled: m.folder === "trash" },
  ];
}
function backToList() {
  mobileView.value = "list";
}
function focusReply() {
  replyBox.value?.querySelector("textarea")?.focus();
}
function sendReply() {
  const m = selected.value;
  const text = replyText.value.trim();
  if (!m || !text) return;
  m.replies.push({ id: ++uid, from: ME, time: "Just now", body: text });
  replyText.value = "";
  toast("Reply sent", `To ${m.from}`);
}

/* Compose */
const composeOpen = ref(false);
const draft = ref({ to: "", subject: "", body: "" });
function sendCompose() {
  const d = draft.value;
  if (!d.to.trim() || !d.body.trim()) return;
  const m: Mail = {
    id: ++uid, from: ME, email: `to: ${d.to.trim()}`, subject: d.subject.trim() || "(no subject)",
    time: "Just now", folder: "sent", labels: [], unread: false, starred: false, replies: [],
    body: d.body.trim().split(/\n+/),
  };
  mails.value.unshift(m);
  draft.value = { to: "", subject: "", body: "" };
  composeOpen.value = false;
  toast("Message sent", `To ${m.email.replace("to: ", "")}`);
}

/* Roving selection with arrow keys in the list. */
const listEl = ref<HTMLElement | null>(null);
function onListKey(e: KeyboardEvent) {
  const rows = list.value;
  if (!rows.length) return;
  const i = rows.findIndex((m) => m.id === selectedId.value);
  let n = -1;
  if (e.key === "ArrowDown") n = Math.min(rows.length - 1, i + 1);
  else if (e.key === "ArrowUp") n = Math.max(0, i - 1);
  else return;
  e.preventDefault();
  const m = rows[n]!;
  selectedId.value = m.id;
  nextTick(() => listEl.value?.querySelector<HTMLElement>(`[data-id="${m.id}"]`)?.focus());
}
</script>

<template>
  <div class="ibx" :data-view="mobileView">
    <!-- Folders -->
    <aside class="ibx-folders" aria-label="Mailboxes">
      <DxButton variant="primary" block class="ibx-compose" @click="composeOpen = true">
        <template #leading><Ic n="edit" /></template>
        Compose
      </DxButton>
      <nav aria-label="Folders">
        <ul class="ibx-nav">
          <li v-for="f in folders" :key="f.key">
            <button
              type="button"
              class="ibx-nav__btn"
              :aria-current="!labelFilter && folder === f.key ? 'page' : undefined"
              @click="openFolder(f.key)"
            >
              <Ic :n="f.icon" />
              <span class="ibx-nav__label">{{ f.label }}</span>
              <span v-if="counts[f.key]" class="ibx-nav__count" :data-strong="f.key === 'inbox' ? '' : undefined">{{ counts[f.key] }}</span>
            </button>
          </li>
        </ul>
      </nav>
      <p class="ibx-section">Labels</p>
      <ul class="ibx-nav" aria-label="Labels">
        <li v-for="l in labelList" :key="l">
          <button type="button" class="ibx-nav__btn" :aria-pressed="labelFilter === l" @click="openLabel(l)">
            <span class="ibx-dot" :style="{ background: labelColors[l] }" aria-hidden="true" />
            <span class="ibx-nav__label">{{ l }}</span>
            <span v-if="labelCounts[l]" class="ibx-nav__count">{{ labelCounts[l] }}</span>
          </button>
        </li>
      </ul>
    </aside>

    <!-- Message list -->
    <section class="ibx-list" aria-label="Messages">
      <header class="ibx-list__head">
        <div class="ibx-list__title">
          <h2>{{ heading }}</h2>
          <span class="ibx-list__n">{{ list.length }}</span>
          <DxButton class="ibx-compose-sm" size="sm" variant="primary" @click="composeOpen = true">Compose</DxButton>
        </div>
        <DxInput v-model="query" type="search" aria-label="Search messages" placeholder="Search mail" clearable />
        <div class="ibx-tabs" role="group" aria-label="Filter messages">
          <button type="button" class="ibx-tab" :aria-pressed="!unreadOnly" @click="unreadOnly = false">All</button>
          <button type="button" class="ibx-tab" :aria-pressed="unreadOnly" @click="unreadOnly = true">Unread</button>
        </div>
        <div class="ibx-chips" role="group" aria-label="Folder">
          <button
            v-for="f in folders"
            :key="f.key"
            type="button"
            class="ibx-chip"
            :aria-pressed="!labelFilter && folder === f.key"
            @click="openFolder(f.key)"
          >
            {{ f.label }}<span v-if="counts[f.key]" class="ibx-chip__n">{{ counts[f.key] }}</span>
          </button>
        </div>
      </header>

      <ul v-if="list.length" ref="listEl" class="ibx-rows" role="listbox" :aria-label="heading" @keydown="onListKey">
        <li v-for="m in list" :key="m.id" role="presentation">
          <DxItem
            as="div"
            class="ibx-row"
            role="option"
            :data-id="m.id"
            :data-unread="m.unread ? '' : undefined"
            :aria-selected="m.id === selectedId"
            :tabindex="m.id === selectedId || (!selected && m === list[0]) ? 0 : -1"
            @click="select(m)"
            @keydown.enter.prevent="select(m)"
            @keydown.space.prevent="select(m)"
          >
            <template #media>
              <DxAvatar :name="m.from" size="md" :tone="toneFor(m.from)" />
            </template>
            <div class="ibx-row__top">
              <span v-if="m.unread" class="ibx-unread" role="img" aria-label="Unread" />
              <span class="ibx-row__from">{{ m.from }}</span>
              <span class="ibx-row__time">{{ m.time }}</span>
            </div>
            <div class="ibx-row__subject">{{ m.subject }}</div>
            <div class="ibx-row__bottom">
              <span class="ibx-row__snippet">{{ snippet(m) }}</span>
              <Ic v-if="m.starred" n="star" fill class="ibx-row__star" />
            </div>
          </DxItem>
        </li>
      </ul>
      <div v-else class="ibx-empty">
        <p class="ibx-empty__t">{{ query ? "No matches" : unreadOnly ? "All caught up" : "Nothing here" }}</p>
        <p>{{ query ? `No messages match "${query}".` : unreadOnly ? "No unread messages in this view." : "This folder is empty." }}</p>
      </div>
    </section>

    <!-- Reader -->
    <section class="ibx-reader" aria-label="Message">
      <template v-if="selected">
        <header class="ibx-reader__bar">
          <button type="button" class="ibx-icon ibx-back" aria-label="Back to messages" @click="backToList">
            <Ic n="back" />
          </button>
          <div class="ibx-reader__actions">
            <button type="button" class="ibx-btn" aria-label="Reply" @click="focusReply"><Ic n="reply" /><span>Reply</span></button>
            <button type="button" class="ibx-icon" aria-label="Archive" title="Archive" @click="moveTo(selected, 'archive', 'Moved to Archive')">
              <Ic n="archive" />
            </button>
            <button
              type="button"
              class="ibx-icon"
              :aria-label="selected.starred ? 'Remove star' : 'Star message'"
              :aria-pressed="selected.starred"
              :data-on="selected.starred ? '' : undefined"
              @click="toggleStar(selected)"
            >
              <Ic n="star" :fill="selected.starred" />
            </button>
            <DxDropdownMenu :items="menuItems(selected)" align="end" @select="(entry: any) => onMenu(selected!, entry)">
              <template #trigger>
                <button type="button" class="ibx-icon" aria-label="More actions"><Ic n="more" /></button>
              </template>
            </DxDropdownMenu>
          </div>
        </header>

        <div class="ibx-reader__scroll">
          <h2 class="ibx-reader__subject">{{ selected.subject }}</h2>
          <div v-if="selected.labels.length || selected.folder !== 'inbox'" class="ibx-reader__badges">
            <DxBadge v-for="l in selected.labels" :key="l">
              <span class="ibx-dot" :style="{ background: labelColors[l] }" aria-hidden="true" />{{ l }}
            </DxBadge>
            <DxBadge v-if="selected.folder !== 'inbox'" tone="neutral" mono>{{ selected.folder }}</DxBadge>
          </div>

          <article class="ibx-msg">
            <header class="ibx-msg__head">
              <DxAvatar :name="selected.from" size="md" :tone="toneFor(selected.from)" />
              <div class="ibx-msg__who">
                <strong>{{ selected.from }}</strong>
                <span>{{ selected.email }}</span>
              </div>
              <time class="ibx-msg__time">{{ selected.time }}</time>
            </header>
            <div class="ibx-msg__body">
              <p v-for="(p, i) in selected.body" :key="i">{{ p }}</p>
            </div>
          </article>

          <article v-for="r in selected.replies" :key="r.id" class="ibx-msg ibx-msg--reply">
            <header class="ibx-msg__head">
              <DxAvatar :name="r.from" size="md" tone="ink" />
              <div class="ibx-msg__who">
                <strong>{{ r.from }}</strong>
                <span>to {{ selected.from }}</span>
              </div>
              <time class="ibx-msg__time">{{ r.time }}</time>
            </header>
            <div class="ibx-msg__body"><p>{{ r.body }}</p></div>
          </article>
        </div>

        <form ref="replyBox" class="ibx-reply" @submit.prevent="sendReply">
          <DxTextarea v-model="replyText" :rows="3" :aria-label="`Reply to ${selected.from}`" :placeholder="`Reply to ${selected.from}...`" />
          <div class="ibx-reply__foot">
            <span class="ibx-reply__hint">{{ replyText.trim() ? "Ready to send" : "Write a reply" }}</span>
            <DxButton type="submit" variant="primary" size="sm" :disabled="!replyText.trim()">
              <template #leading><Ic n="send" /></template>
              Send
            </DxButton>
          </div>
        </form>
      </template>
      <div v-else class="ibx-empty ibx-empty--reader">
        <button type="button" class="ibx-icon ibx-back" aria-label="Back to messages" @click="backToList"><Ic n="back" /></button>
        <p class="ibx-empty__t">No message selected</p>
        <p>Choose a message from the list to read it.</p>
      </div>
    </section>

    <DxModal v-model:open="composeOpen" title="New message" description="Sent messages are saved to your Sent folder.">
      <form id="ibx-compose-form" class="ibx-form" @submit.prevent="sendCompose">
        <DxInput v-model="draft.to" label="To" placeholder="name@northwind.dev" />
        <DxInput v-model="draft.subject" label="Subject" placeholder="What is this about?" />
        <DxTextarea v-model="draft.body" label="Message" :rows="6" />
      </form>
      <template #footer="{ close }">
        <DxButton variant="ghost" @click="close">Cancel</DxButton>
        <DxButton variant="primary" type="submit" form="ibx-compose-form" :disabled="!draft.to.trim() || !draft.body.trim()">Send</DxButton>
      </template>
    </DxModal>

    <DxToast
      v-model:open="toastOpen"
      :title="toastTitle"
      :description="toastDesc"
      :action-label="toastUndo ? 'Undo' : ''"
      :duration="4000"
      @action="toastUndo?.(); toastOpen = false"
    />
  </div>
</template>

<style scoped>
.ibx {
  display: grid;
  grid-template-columns: 208px minmax(280px, 340px) minmax(0, 1fr);
  height: 100%;
  min-height: 0;
  overflow: hidden;
  background: var(--dx-paper);
  color: var(--dx-ink);
  font-size: 13.5px;
}
.ibx > section,
.ibx > aside {
  min-width: 0;
  min-height: 0;
}
.ibx-ic { flex-shrink: 0; }

/* Folders */
.ibx-folders {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 10px;
  overflow-y: auto;
  border-right: 1px solid var(--dx-line);
  background: var(--dx-surface-subtle);
}
.ibx-compose { margin-bottom: 12px; }
.ibx-nav { list-style: none; margin: 0; padding: 0; display: grid; gap: 1px; }
.ibx-nav__btn {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 7px 10px;
  border: 0;
  border-radius: var(--dx-radius-md);
  background: transparent;
  color: var(--dx-muted);
  font: inherit;
  font-weight: 560;
  text-align: left;
  cursor: pointer;
}
.ibx-nav__btn:hover { background: color-mix(in oklab, var(--dx-ink) 5%, transparent); color: var(--dx-ink); }
.ibx-nav__btn[aria-current="page"],
.ibx-nav__btn[aria-pressed="true"] { background: var(--dx-paper); color: var(--dx-ink); box-shadow: 0 0 0 1px var(--dx-line); }
.ibx-nav__btn:focus-visible,
.ibx-icon:focus-visible,
.ibx-btn:focus-visible,
.ibx-tab:focus-visible,
.ibx-chip:focus-visible,
.ibx-row:focus-visible { outline: 2px solid var(--dx-accent); outline-offset: 1px; }
.ibx-nav__label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ibx-nav__count { font-size: 11.5px; font-variant-numeric: tabular-nums; color: var(--dx-muted); }
.ibx-nav__count[data-strong] { color: var(--dx-accent-ink); font-weight: 650; }
.ibx-section {
  margin: 18px 10px 6px;
  font-size: 11px;
  font-weight: 650;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--dx-muted);
}
.ibx-dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; }

/* List */
.ibx-list {
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--dx-line);
}
.ibx-list__head { display: grid; gap: 10px; padding: 14px 14px 10px; border-bottom: 1px solid var(--dx-line); }
.ibx-list__title { display: flex; align-items: baseline; gap: 8px; }
.ibx-list__title h2 { margin: 0; font-size: 16px; font-weight: 650; letter-spacing: -0.01em; }
.ibx-list__n { font-size: 12px; color: var(--dx-muted); font-variant-numeric: tabular-nums; }
.ibx-compose-sm { display: none; margin-left: auto; }
.ibx-tabs {
  display: inline-flex;
  width: fit-content;
  padding: 2px;
  border: 1px solid var(--dx-line);
  border-radius: var(--dx-radius-md);
  background: var(--dx-surface-subtle);
}
.ibx-tab {
  padding: 3px 12px;
  border: 0;
  border-radius: calc(var(--dx-radius-md) - 2px);
  background: transparent;
  color: var(--dx-muted);
  font: inherit;
  font-size: 12.5px;
  font-weight: 580;
  cursor: pointer;
}
.ibx-tab[aria-pressed="true"] { background: var(--dx-paper); color: var(--dx-ink); box-shadow: 0 0 0 1px var(--dx-line); }
.ibx-chips { display: none; gap: 6px; overflow-x: auto; padding-bottom: 2px; scrollbar-width: none; }
.ibx-chips::-webkit-scrollbar { display: none; }
.ibx-chip {
  flex-shrink: 0;
  padding: 4px 11px;
  border: 1px solid var(--dx-line);
  border-radius: 999px;
  background: transparent;
  color: var(--dx-muted);
  font: inherit;
  font-size: 12.5px;
  font-weight: 580;
  cursor: pointer;
}
.ibx-chip__n { margin-left: 6px; opacity: 0.7; font-variant-numeric: tabular-nums; }
.ibx-chip[aria-pressed="true"] { background: var(--dx-ink); border-color: var(--dx-ink); color: var(--dx-paper); }

.ibx-rows { list-style: none; margin: 0; padding: 6px; flex: 1; min-height: 0; overflow-y: auto; display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: 2px; }
.ibx-rows :deep(.ibx-row) {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px;
  border: 1px solid transparent;
  border-radius: var(--dx-radius-md);
  cursor: pointer;
  background: transparent;
}
.ibx-rows :deep(.ibx-row:hover) { background: var(--dx-surface-subtle); }
.ibx-rows :deep(.ibx-row[aria-selected="true"]) { background: var(--dx-accent-soft); border-color: color-mix(in srgb, var(--dx-accent) 28%, transparent); }
.ibx-rows :deep(.ibx-row .dx-item__content) { flex: 1; min-width: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 2px; }
.ibx-rows :deep(.ibx-row .dx-item__media) { margin-top: 1px; }
.ibx-row__top { display: flex; align-items: center; gap: 6px; min-width: 0; }
.ibx-row__from { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 560; }
.ibx-row__time { flex-shrink: 0; font-size: 11.5px; color: var(--dx-muted); }
.ibx-row__subject { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; color: var(--dx-ink); }
.ibx-row__bottom { display: flex; align-items: center; gap: 6px; }
.ibx-row__snippet { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12.5px; color: var(--dx-muted); }
.ibx-row__star { width: 13px; height: 13px; color: var(--dx-warning-solid, #f59e0b); }
.ibx-row[data-unread] .ibx-row__from,
.ibx-row[data-unread] .ibx-row__subject { font-weight: 700; }
.ibx-unread { width: 7px; height: 7px; border-radius: 50%; background: var(--dx-accent); flex-shrink: 0; }

/* Reader */
.ibx-reader { display: flex; flex-direction: column; background: var(--dx-paper); }
.ibx-reader__bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-bottom: 1px solid var(--dx-line);
}
.ibx-reader__actions { display: flex; align-items: center; gap: 4px; margin-left: auto; }
.ibx-icon,
.ibx-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  border: 1px solid transparent;
  border-radius: var(--dx-radius-md);
  background: transparent;
  color: var(--dx-muted);
  font: inherit;
  font-size: 13px;
  font-weight: 580;
  cursor: pointer;
}
.ibx-icon { width: 32px; }
.ibx-btn { padding: 0 11px; border-color: var(--dx-line); color: var(--dx-ink); background: var(--dx-surface-subtle); margin-right: 4px; }
.ibx-icon:hover,
.ibx-btn:hover { background: var(--dx-surface-subtle); color: var(--dx-ink); border-color: var(--dx-line); }
.ibx-icon[data-on] { color: var(--dx-warning-solid, #f59e0b); }
.ibx-back { display: none; }
.ibx-reader__scroll { flex: 1; min-height: 0; overflow-y: auto; padding: 22px 24px 8px; }
.ibx-reader__subject { margin: 0 0 10px; font-size: 20px; font-weight: 650; letter-spacing: -0.015em; line-height: 1.25; text-wrap: balance; }
.ibx-reader__badges { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 18px; }
.ibx-reader__badges :deep(.dx-badge__label) { display: inline-flex; align-items: center; gap: 6px; }
.ibx-msg { padding: 16px 0; border-top: 1px solid var(--dx-line); }
.ibx-msg:first-of-type { border-top: 0; padding-top: 4px; }
.ibx-msg--reply { margin-left: 0; }
.ibx-msg__head { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
.ibx-msg__who { display: grid; min-width: 0; flex: 1; }
.ibx-msg__who strong { font-weight: 650; }
.ibx-msg__who span { color: var(--dx-muted); font-size: 12.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ibx-msg__time { font-size: 12px; color: var(--dx-muted); }
.ibx-msg__body { display: grid; gap: 10px; line-height: 1.6; max-width: 62ch; color: var(--dx-ink); }
.ibx-msg__body p { margin: 0; }
.ibx-reply { display: grid; gap: 8px; padding: 12px 24px 16px; border-top: 1px solid var(--dx-line); background: var(--dx-surface-subtle); }
.ibx-reply__foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.ibx-reply__hint { font-size: 12px; color: var(--dx-muted); }
.ibx-form { display: grid; gap: 12px; }

/* Empty */
.ibx-empty { display: grid; place-content: center; justify-items: center; gap: 4px; flex: 1; padding: 32px; text-align: center; color: var(--dx-muted); }
.ibx-empty p { margin: 0; }
.ibx-empty__t { font-weight: 650; color: var(--dx-ink); }
.ibx-empty--reader { height: 100%; }

/* Container sizes come from the .dx-app-frame ancestor. */
@container (max-width: 860px) {
  .ibx { grid-template-columns: minmax(250px, 320px) minmax(0, 1fr); }
  .ibx-folders { display: none; }
  .ibx-chips { display: flex; }
  .ibx-compose-sm { display: inline-flex; }
}
@container (max-width: 600px) {
  .ibx { grid-template-columns: minmax(0, 1fr); }
  .ibx[data-view="list"] .ibx-reader { display: none; }
  .ibx[data-view="reader"] .ibx-list { display: none; }
  .ibx-list { border-right: 0; }
  .ibx-back { display: inline-flex; }
  .ibx-reader__scroll { padding: 16px 16px 8px; }
  .ibx-reply { padding: 10px 16px 14px; }
  .ibx-reader__bar { padding: 8px 10px; }
  .ibx-btn span { display: none; }
  .ibx-btn { width: 32px; padding: 0; margin-right: 0; }
  .ibx-empty--reader { position: relative; }
}
</style>
