<script setup lang="ts">
import { computed, ref } from "vue";
import DxTabs from "~~/registry/vue/tabs.vue";
import DxCard from "~~/registry/vue/card.vue";
import DxMetricCard from "~~/registry/vue/metric-card.vue";
import DxFunnelChart from "~~/registry/vue/funnel-chart.vue";
import DxTable, { type DxTableColumn, type DxTableSort } from "~~/registry/vue/table.vue";
import DxBadge, { type DxBadgeTone } from "~~/registry/vue/badge.vue";
import DxButton from "~~/registry/vue/button.vue";
import DxAvatar from "~~/registry/vue/avatar.vue";
import DxInput from "~~/registry/vue/input.vue";
import DxDialog, {
  DxDialogBody,
  DxDialogClose,
  DxDialogContent,
  DxDialogDescription,
  DxDialogFooter,
  DxDialogHeader,
  DxDialogTitle,
} from "~~/registry/vue/dialog.vue";

type Stage = "Lead" | "Qualified" | "Proposal" | "Negotiation" | "Won" | "Lost";
const STAGES: Stage[] = ["Lead", "Qualified", "Proposal", "Negotiation", "Won"];
const stageTone: Record<Stage, DxBadgeTone> = {
  Lead: "neutral",
  Qualified: "ink",
  Proposal: "warning",
  Negotiation: "accent",
  Won: "success",
  Lost: "danger",
};

interface Deal {
  id: string;
  name: string;
  account: string;
  stage: Stage;
  value: number;
  owner: string;
  close: string;
}
interface Contact {
  id: string;
  name: string;
  email: string;
  title: string;
  company: string;
  last: string;
}
interface Account {
  id: string;
  name: string;
  industry: string;
  size: string;
  hq: string;
  owner: string;
  site: string;
}
type ActKind = "call" | "email" | "meeting" | "note";
interface Activity {
  id: string;
  account: string;
  kind: ActKind;
  text: string;
  when: string;
}

const deals = ref<Deal[]>([
  { id: "d1", name: "Platform renewal", account: "Northwind Freight", stage: "Negotiation", value: 184000, owner: "Maya Torres", close: "2026-12-19" },
  { id: "d2", name: "Analytics add-on", account: "Helio Labs", stage: "Proposal", value: 62000, owner: "Jonas Weber", close: "2027-01-14" },
  { id: "d3", name: "Enterprise rollout", account: "Orchid Health", stage: "Qualified", value: 240000, owner: "Maya Torres", close: "2027-02-28" },
  { id: "d4", name: "Seat expansion", account: "Kestrel Bank", stage: "Won", value: 96000, owner: "Priya Nair", close: "2026-11-21" },
  { id: "d5", name: "Pilot programme", account: "Lumen Retail", stage: "Lead", value: 28000, owner: "Jonas Weber", close: "2027-03-10" },
  { id: "d6", name: "Data residency upgrade", account: "Kestrel Bank", stage: "Negotiation", value: 132000, owner: "Priya Nair", close: "2026-12-30" },
  { id: "d7", name: "Support tier", account: "Northwind Freight", stage: "Won", value: 41000, owner: "Maya Torres", close: "2026-10-08" },
  { id: "d8", name: "Warehouse integration", account: "Northwind Freight", stage: "Proposal", value: 88000, owner: "Maya Torres", close: "2027-01-31" },
  { id: "d9", name: "Clinic onboarding", account: "Orchid Health", stage: "Lead", value: 54000, owner: "Jonas Weber", close: "2027-03-22" },
  { id: "d10", name: "Storefront SSO", account: "Lumen Retail", stage: "Qualified", value: 47000, owner: "Priya Nair", close: "2027-02-05" },
  { id: "d11", name: "Annual contract", account: "Helio Labs", stage: "Won", value: 118000, owner: "Jonas Weber", close: "2026-12-02" },
  { id: "d12", name: "Compliance suite", account: "Vantage Insurance", stage: "Lost", value: 76000, owner: "Priya Nair", close: "2026-11-12" },
  { id: "d13", name: "Claims portal", account: "Vantage Insurance", stage: "Qualified", value: 152000, owner: "Maya Torres", close: "2027-02-18" },
  { id: "d14", name: "Starter bundle", account: "Lumen Retail", stage: "Lost", value: 19000, owner: "Jonas Weber", close: "2026-10-25" },
]);

const contacts = ref<Contact[]>([
  { id: "c1", name: "Elena Marsh", email: "elena@northwind.example", title: "VP Operations", company: "Northwind Freight", last: "2026-12-09" },
  { id: "c2", name: "Tomas Rivera", email: "tomas@northwind.example", title: "IT Director", company: "Northwind Freight", last: "2026-12-04" },
  { id: "c3", name: "Aiko Tanaka", email: "aiko@helio.example", title: "Head of Data", company: "Helio Labs", last: "2026-12-10" },
  { id: "c4", name: "Daniel Okafor", email: "daniel@helio.example", title: "CFO", company: "Helio Labs", last: "2026-11-28" },
  { id: "c5", name: "Sofia Lindqvist", email: "sofia@orchid.example", title: "Chief Medical Officer", company: "Orchid Health", last: "2026-12-08" },
  { id: "c6", name: "Marcus Bell", email: "marcus@orchid.example", title: "Procurement Lead", company: "Orchid Health", last: "2026-11-30" },
  { id: "c7", name: "Hannah Cho", email: "hannah@kestrel.example", title: "Platform Architect", company: "Kestrel Bank", last: "2026-12-10" },
  { id: "c8", name: "Rafael Duarte", email: "rafael@kestrel.example", title: "Security Officer", company: "Kestrel Bank", last: "2026-12-01" },
  { id: "c9", name: "Imogen Price", email: "imogen@kestrel.example", title: "COO", company: "Kestrel Bank", last: "2026-11-19" },
  { id: "c10", name: "Yusuf Aziz", email: "yusuf@lumen.example", title: "E-commerce Manager", company: "Lumen Retail", last: "2026-12-05" },
  { id: "c11", name: "Greta Novak", email: "greta@lumen.example", title: "Marketing Director", company: "Lumen Retail", last: "2026-11-24" },
  { id: "c12", name: "Oliver Grant", email: "oliver@vantage.example", title: "Claims Director", company: "Vantage Insurance", last: "2026-12-03" },
  { id: "c13", name: "Nadia Haddad", email: "nadia@vantage.example", title: "Head of Digital", company: "Vantage Insurance", last: "2026-11-15" },
  { id: "c14", name: "Peter Kowalski", email: "peter@helio.example", title: "Product Manager", company: "Helio Labs", last: "2026-12-07" },
  { id: "c15", name: "Leila Farouk", email: "leila@orchid.example", title: "Clinical Informatics", company: "Orchid Health", last: "2026-12-06" },
]);

const accounts: Account[] = [
  { id: "Northwind Freight", name: "Northwind Freight", industry: "Logistics", size: "1,200 people", hq: "Rotterdam, NL", owner: "Maya Torres", site: "northwind.example" },
  { id: "Helio Labs", name: "Helio Labs", industry: "Biotech", size: "340 people", hq: "Boston, US", owner: "Jonas Weber", site: "helio.example" },
  { id: "Orchid Health", name: "Orchid Health", industry: "Healthcare", size: "5,800 people", hq: "Toronto, CA", owner: "Maya Torres", site: "orchid.example" },
  { id: "Kestrel Bank", name: "Kestrel Bank", industry: "Financial services", size: "9,400 people", hq: "London, UK", owner: "Priya Nair", site: "kestrel.example" },
  { id: "Lumen Retail", name: "Lumen Retail", industry: "Retail", size: "780 people", hq: "Austin, US", owner: "Priya Nair", site: "lumen.example" },
  { id: "Vantage Insurance", name: "Vantage Insurance", industry: "Insurance", size: "2,600 people", hq: "Sydney, AU", owner: "Maya Torres", site: "vantage.example" },
];

const activities = ref<Activity[]>([
  { id: "a1", account: "Northwind Freight", kind: "call", text: "Pricing call with Elena about the renewal term", when: "Today, 09:30" },
  { id: "a2", account: "Northwind Freight", kind: "email", text: "Sent revised order form and SLA appendix", when: "Yesterday, 16:12" },
  { id: "a3", account: "Northwind Freight", kind: "meeting", text: "Warehouse integration scoping with Tomas and 3 engineers", when: "Dec 4, 11:00" },
  { id: "a4", account: "Northwind Freight", kind: "note", text: "Budget approved for Q1; legal review is the last blocker", when: "Dec 2, 14:45" },
  { id: "a5", account: "Helio Labs", kind: "meeting", text: "Analytics add-on demo for the data team", when: "Today, 10:00" },
  { id: "a6", account: "Helio Labs", kind: "email", text: "Shared security questionnaire answers", when: "Dec 8, 13:20" },
  { id: "a7", account: "Orchid Health", kind: "call", text: "Intro call with Sofia, discovery notes logged", when: "Dec 8, 15:00" },
  { id: "a8", account: "Orchid Health", kind: "note", text: "Needs HIPAA addendum before any pilot", when: "Dec 6, 10:10" },
  { id: "a9", account: "Kestrel Bank", kind: "meeting", text: "Architecture review with Hannah and security", when: "Today, 08:00" },
  { id: "a10", account: "Kestrel Bank", kind: "email", text: "Data residency options sent to Rafael", when: "Dec 1, 17:40" },
  { id: "a11", account: "Lumen Retail", kind: "call", text: "Follow-up on SSO requirements", when: "Dec 5, 12:00" },
  { id: "a12", account: "Vantage Insurance", kind: "note", text: "Compliance suite lost on price; keep warm for claims portal", when: "Nov 12, 09:00" },
]);

const money = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(2)}M` : n >= 1000 ? `$${Math.round(n / 1000)}k` : `$${n}`;
const fullMoney = (n: number) => `$${n.toLocaleString("en-US")}`;
const fmtDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" });

const tab = ref("pipeline");
const tabItems = computed(() => [
  { value: "pipeline", label: "Pipeline", badge: deals.value.filter((d) => d.stage !== "Won" && d.stage !== "Lost").length },
  { value: "contacts", label: "Contacts", badge: contacts.value.length },
  { value: "accounts", label: "Accounts", badge: accounts.length },
]);

/* ---------- Pipeline ---------- */
const open = computed(() => deals.value.filter((d) => d.stage !== "Won" && d.stage !== "Lost"));
const won = computed(() => deals.value.filter((d) => d.stage === "Won" && d.close >= "2026-10-01"));
const lost = computed(() => deals.value.filter((d) => d.stage === "Lost"));
const sum = (ds: Deal[]) => ds.reduce((t, d) => t + d.value, 0);
const winRate = computed(() => {
  const closed = won.value.length + lost.value.length;
  return closed ? Math.round((won.value.length / closed) * 100) : 0;
});
const avgDeal = computed(() => (deals.value.length ? sum(deals.value) / deals.value.length : 0));

const funnel = computed(() =>
  STAGES.map((s, i) => ({
    label: `${s} · ${deals.value.filter((d) => d.stage !== "Lost" && STAGES.indexOf(d.stage) >= i).length}`,
    count: deals.value.filter((d) => d.stage !== "Lost" && STAGES.indexOf(d.stage) >= i).length,
  })),
);

const dealColumns: DxTableColumn<Deal>[] = [
  { key: "name", label: "Deal", sortable: true },
  { key: "account", label: "Account", sortable: true },
  { key: "stage", label: "Stage", sortable: true },
  { key: "value", label: "Value", numeric: true, sortable: true, format: (v) => fullMoney(Number(v)) },
  { key: "owner", label: "Owner", sortable: true },
  { key: "close", label: "Close", sortable: true, format: (v) => fmtDate(String(v)) },
];
const dealSort = ref<DxTableSort>(null);

/* ---------- Contacts ---------- */
const query = ref("");
const filteredContacts = computed(() => {
  const q = query.value.trim().toLowerCase();
  return q
    ? contacts.value.filter((c) => [c.name, c.title, c.company, c.email].some((f) => f.toLowerCase().includes(q)))
    : contacts.value;
});
const contactColumns: DxTableColumn<Contact>[] = [
  { key: "name", label: "Name", sortable: true },
  { key: "title", label: "Title", sortable: true },
  { key: "company", label: "Company", sortable: true },
  { key: "last", label: "Last touch", sortable: true, format: (v) => fmtDate(String(v)) },
];
const contactSort = ref<DxTableSort>(null);

const dialogOpen = ref(false);
// Company is picked from the existing accounts, so a new contact always
// shows up on its account page.
const blankForm = () => ({ name: "", email: "", company: accounts[0]!.id, title: "" });
const form = ref(blankForm());
const formError = ref("");
function addContact() {
  const f = form.value;
  if (!f.name.trim() || !f.email.includes("@")) {
    formError.value = "Add a name and a valid email.";
    return;
  }
  contacts.value = [
    { id: `c${Date.now()}`, name: f.name.trim(), email: f.email.trim(), title: f.title.trim() || "Contact", company: f.company, last: "2026-12-11" },
    ...contacts.value,
  ];
  form.value = blankForm();
  formError.value = "";
  dialogOpen.value = false;
}

/* ---------- Accounts ---------- */
const selected = ref(accounts[0]!.id);
const account = computed(() => accounts.find((a) => a.id === selected.value)!);
const accountDeals = computed(() => deals.value.filter((d) => d.account === selected.value));
const accountOpen = computed(() => accountDeals.value.filter((d) => d.stage !== "Won" && d.stage !== "Lost"));
const accountContacts = computed(() => contacts.value.filter((c) => c.company === selected.value));
const timeline = computed(() => activities.value.filter((a) => a.account === selected.value));
const newKind = ref<ActKind>("note");
const newText = ref("");
const kindIcon: Record<ActKind, string> = { call: "☎", email: "✉", meeting: "◷", note: "✎" };
function logActivity() {
  const text = newText.value.trim();
  if (!text) return;
  activities.value = [
    { id: `a${Date.now()}`, account: selected.value, kind: newKind.value, text, when: "Just now" },
    ...activities.value,
  ];
  newText.value = "";
}
const accountValue = (id: string) =>
  deals.value.filter((d) => d.account === id && d.stage !== "Won" && d.stage !== "Lost").reduce((t, d) => t + d.value, 0);
</script>

<template>
  <div class="crm">
    <header class="crm__head">
      <div class="crm__brand">
        <span class="crm__logo" aria-hidden="true">C</span>
        <div>
          <strong>Meridian CRM</strong>
          <span>Q4 2026 · 3 reps</span>
        </div>
      </div>
      <DxButton variant="primary" size="sm" @click="tab = 'contacts'; dialogOpen = true">+ New contact</DxButton>
    </header>

    <DxTabs v-model="tab" class="crm__tabs" :items="tabItems" aria-label="CRM sections">
      <!-- Pipeline -->
      <template #pipeline>
        <div class="crm__pane">
          <div class="crm__kpis">
            <DxMetricCard label="Open pipeline" :value="money(sum(open))" :delta="`${open.length} open deals`" trend="flat" :sparkline="[30, 34, 41, 38, 52, 60, 66]" />
            <DxMetricCard label="Won this quarter" :value="money(sum(won))" :delta="`${won.length} deals closed`" trend="up" :sparkline="[8, 14, 12, 26, 31, 44, 58]" />
            <DxMetricCard label="Win rate" :value="`${winRate}%`" delta="+6 pts vs Q3" trend="up" :sparkline="[40, 44, 42, 50, 55, 58, 60]" />
            <DxMetricCard label="Avg deal size" :value="money(avgDeal)" delta="-3% vs Q3" trend="down" :sparkline="[70, 66, 68, 61, 63, 58, 56]" />
          </div>

          <div class="crm__split">
            <DxCard class="crm__funnel" title="Funnel" description="Deals that reached each stage">
              <DxFunnelChart :stages="funnel" />
            </DxCard>
            <div class="crm__deals">
              <DxTable
                v-model:sort="dealSort"
                caption="Deals"
                hide-caption
                :columns="dealColumns"
                :rows="deals"
                density="compact"
              >
                <template #cell-name="{ row }">
                  <strong class="crm__strong">{{ row.name }}</strong>
                </template>
                <template #cell-stage="{ row }">
                  <DxBadge :tone="stageTone[row.stage]" dot>{{ row.stage }}</DxBadge>
                </template>
              </DxTable>
            </div>
          </div>
        </div>
      </template>

      <!-- Contacts -->
      <template #contacts>
        <div class="crm__pane">
          <div class="crm__toolbar">
            <DxInput v-model="query" class="crm__search" placeholder="Search contacts" aria-label="Search contacts" clearable />
            <span class="crm__count">{{ filteredContacts.length }} of {{ contacts.length }}</span>
            <DxDialog v-model:open="dialogOpen">
              <DxButton variant="primary" size="sm" @click="dialogOpen = true">Add contact</DxButton>
              <DxDialogContent>
                <form @submit.prevent="addContact">
                  <DxDialogHeader>
                    <DxDialogTitle>Add contact</DxDialogTitle>
                    <DxDialogDescription>New contacts appear at the top of the list.</DxDialogDescription>
                  </DxDialogHeader>
                  <DxDialogBody>
                    <div class="crm__form">
                      <DxInput v-model="form.name" label="Name" placeholder="Jane Cooper" required />
                      <DxInput v-model="form.email" label="Email" type="email" placeholder="jane@company.com" required />
                      <label class="crm__field">
                        <span>Company</span>
                        <select v-model="form.company" class="crm__select">
                          <option v-for="a in accounts" :key="a.id" :value="a.id">{{ a.id }}</option>
                        </select>
                      </label>
                      <DxInput v-model="form.title" label="Title" placeholder="Head of Ops" />
                      <p v-if="formError" class="crm__error" role="alert">{{ formError }}</p>
                    </div>
                  </DxDialogBody>
                  <DxDialogFooter>
                    <DxDialogClose as-child>
                      <DxButton variant="ghost" size="sm">Cancel</DxButton>
                    </DxDialogClose>
                    <DxButton variant="primary" size="sm" type="submit">Add contact</DxButton>
                  </DxDialogFooter>
                </form>
              </DxDialogContent>
            </DxDialog>
          </div>
          <DxTable
            v-model:sort="contactSort"
            caption="Contacts"
            hide-caption
            :columns="contactColumns"
            :rows="filteredContacts"
            empty-text="No contacts match your search."
          >
            <template #cell-name="{ row }">
              <span class="crm__person">
                <DxAvatar :name="row.name" />
                <span>
                  <strong class="crm__strong">{{ row.name }}</strong>
                  <small>{{ row.email }}</small>
                </span>
              </span>
            </template>
          </DxTable>
        </div>
      </template>

      <!-- Accounts -->
      <template #accounts>
        <div class="crm__accounts">
          <nav class="crm__list" aria-label="Accounts">
            <button
              v-for="a in accounts"
              :key="a.id"
              type="button"
              class="crm__acct"
              :aria-current="a.id === selected ? 'true' : undefined"
              @click="selected = a.id"
            >
              <DxAvatar :name="a.name" size="sm" tone="ink" />
              <span class="crm__acct-text">
                <strong>{{ a.name }}</strong>
                <small>{{ a.industry }} · {{ money(accountValue(a.id)) }} open</small>
              </span>
            </button>
          </nav>

          <div class="crm__detail">
            <DxCard :title="account.name" :description="`${account.industry} · ${account.hq}`">
              <dl class="crm__facts">
                <div><dt>Size</dt><dd>{{ account.size }}</dd></div>
                <div><dt>Owner</dt><dd>{{ account.owner }}</dd></div>
                <div><dt>Website</dt><dd>{{ account.site }}</dd></div>
                <div><dt>Open value</dt><dd>{{ fullMoney(accountValue(account.id)) }}</dd></div>
              </dl>
              <div v-if="accountContacts.length" class="crm__chips">
                <span class="crm__label">Contacts</span>
                <span v-for="c in accountContacts" :key="c.id" class="crm__chip">
                  <DxAvatar :name="c.name" size="sm" />{{ c.name }}
                </span>
              </div>
            </DxCard>

            <DxCard title="Open deals">
              <ul v-if="accountOpen.length" class="crm__deal-list">
                <li v-for="d in accountOpen" :key="d.id">
                  <span><strong class="crm__strong">{{ d.name }}</strong><small>Close {{ fmtDate(d.close) }}</small></span>
                  <DxBadge :tone="stageTone[d.stage]" dot>{{ d.stage }}</DxBadge>
                  <span class="crm__num">{{ fullMoney(d.value) }}</span>
                </li>
              </ul>
              <p v-else class="crm__muted">No open deals for this account.</p>
            </DxCard>

            <DxCard title="Activity">
              <form class="crm__log" @submit.prevent="logActivity">
                <select v-model="newKind" class="crm__select" aria-label="Activity type">
                  <option value="note">Note</option>
                  <option value="call">Call</option>
                  <option value="email">Email</option>
                  <option value="meeting">Meeting</option>
                </select>
                <DxInput v-model="newText" class="crm__log-input" placeholder="Log activity…" aria-label="Log activity" />
                <DxButton variant="primary" size="sm" type="submit">Log</DxButton>
              </form>
              <ol class="crm__timeline">
                <li v-for="a in timeline" :key="a.id">
                  <span class="crm__dot" :data-kind="a.kind" aria-hidden="true">{{ kindIcon[a.kind] }}</span>
                  <div>
                    <p><strong class="crm__strong crm__kind">{{ a.kind }}</strong> {{ a.text }}</p>
                    <small>{{ a.when }}</small>
                  </div>
                </li>
                <li v-if="!timeline.length" class="crm__muted">No activity yet.</li>
              </ol>
            </DxCard>
          </div>
        </div>
      </template>
    </DxTabs>
  </div>
</template>

<style scoped>
.crm {
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--dx-paper);
  color: var(--dx-ink);
  font-size: 13px;
}
.crm__head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 20px;
  border-bottom: 1px solid var(--dx-line);
}
.crm__brand { display: flex; align-items: center; gap: 10px; min-width: 0; }
.crm__brand div { display: flex; flex-direction: column; line-height: 1.25; }
.crm__brand span:not(.crm__logo) { color: var(--dx-muted); font-size: 11.5px; }
.crm__logo {
  width: 30px; height: 30px; display: grid; place-items: center; flex: none;
  border-radius: var(--dx-radius-md); background: var(--dx-ink); color: var(--dx-paper); font-weight: 700;
}
.crm__tabs { flex: 1; min-height: 0; gap: 0; }
.crm__tabs :deep(.dx-tabs__list) { flex: none; padding: 0 16px; }
.crm__tabs :deep(.dx-tabs__content) { flex: 1; min-height: 0; overflow: hidden; display: flex; flex-direction: column; }
.crm__tabs :deep(.dx-tabs__content[hidden]) { display: none; }

.crm__pane {
  flex: 1; min-height: 0; overflow: auto; padding: 16px 20px 20px;
  display: flex; flex-direction: column; gap: 14px;
}
.crm__pane > *, .crm__detail > * { flex: none; }
.crm__kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.crm__kpis :deep(.dx-metric) { padding: 14px 16px; gap: 8px; }
.crm__split { display: grid; grid-template-columns: 260px minmax(0, 1fr); gap: 14px; align-items: start; }
.crm__deals { min-width: 0; }
.crm__strong { font-weight: 600; color: var(--dx-ink); }
.crm__toolbar { display: flex; align-items: center; gap: 12px; }
.crm__search { flex: 1; max-width: 320px; }
.crm__count { color: var(--dx-muted); font-size: 12px; margin-right: auto; white-space: nowrap; }
.crm__person { display: inline-flex; align-items: center; gap: 10px; }
.crm__person > span:not(.dx-avatar) { display: flex; flex-direction: column; line-height: 1.3; }
.crm__person small, .crm__deal-list small, .crm__timeline small, .crm__acct small { color: var(--dx-muted); font-size: 11.5px; }
.crm__form { display: flex; flex-direction: column; gap: 12px; }
.crm__error { margin: 0; color: var(--dx-danger); font-size: 12.5px; }

.crm__accounts {
  flex: 1; min-height: 0; display: grid; grid-template-columns: 240px minmax(0, 1fr);
}
.crm__list {
  overflow: auto; padding: 12px; border-right: 1px solid var(--dx-line);
  display: flex; flex-direction: column; gap: 4px; background: var(--dx-surface-subtle);
}
.crm__acct {
  display: flex; align-items: center; gap: 10px; width: 100%; text-align: left; cursor: pointer;
  padding: 9px 10px; border: 1px solid transparent; border-radius: var(--dx-radius-md);
  background: transparent; color: inherit; font: inherit;
}
.crm__acct:hover { background: var(--dx-paper); }
.crm__acct[aria-current="true"] { background: var(--dx-paper); border-color: var(--dx-border-strong); }
.crm__acct:focus-visible { outline: 2px solid var(--dx-accent); outline-offset: 2px; }
.crm__acct-text { display: flex; flex-direction: column; min-width: 0; line-height: 1.3; }
.crm__acct-text strong { font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.crm__detail { overflow: auto; padding: 16px 20px 20px; display: flex; flex-direction: column; gap: 14px; min-width: 0; }
.crm__facts { margin: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.crm__facts dt, .crm__label { color: var(--dx-muted); font-size: 11.5px; }
.crm__facts dd { margin: 2px 0 0; font-weight: 600; overflow-wrap: anywhere; }
.crm__chips { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 14px; }
.crm__chip {
  display: inline-flex; align-items: center; gap: 6px; padding: 2px 10px 2px 2px;
  border: 1px solid var(--dx-line); border-radius: 999px; font-size: 12px;
}
.crm__deal-list { list-style: none; margin: 0; padding: 0; }
.crm__deal-list li {
  display: grid; grid-template-columns: minmax(0, 1fr) auto 90px; gap: 12px; align-items: center;
  padding: 9px 0; border-bottom: 1px solid var(--dx-line);
}
.crm__deal-list li:last-child { border-bottom: 0; }
.crm__deal-list li > span:first-child { display: flex; flex-direction: column; }
.crm__num { text-align: right; font-family: var(--dx-mono); font-variant-numeric: tabular-nums; }
.crm__muted { color: var(--dx-muted); margin: 0; }
.crm__log { display: flex; gap: 8px; align-items: center; margin-bottom: 14px; }
.crm__log-input { flex: 1; min-width: 0; }
.crm__select {
  height: 34px; padding: 0 8px; border: 1px solid var(--dx-border-strong); border-radius: var(--dx-radius-md);
  background: var(--dx-paper); color: var(--dx-ink); font: inherit;
}
.crm__field { display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 550; color: var(--dx-ink); }
.crm__field .crm__select { width: 100%; }
.crm__select:focus-visible { outline: 2px solid var(--dx-accent); outline-offset: 2px; }
.crm__timeline { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
.crm__timeline li { display: grid; grid-template-columns: 28px minmax(0, 1fr); gap: 12px; position: relative; padding-bottom: 14px; }
.crm__timeline li:not(:last-child)::before {
  content: ""; position: absolute; left: 13.5px; top: 28px; bottom: 0; width: 1px; background: var(--dx-line);
}
.crm__timeline p { margin: 0 0 2px; }
.crm__dot {
  width: 28px; height: 28px; display: grid; place-items: center; border-radius: 50%;
  border: 1px solid var(--dx-line); background: var(--dx-surface-subtle); font-size: 13px;
}
.crm__dot[data-kind="call"], .crm__dot[data-kind="meeting"] { color: var(--dx-accent-ink); border-color: var(--dx-accent); }
.crm__kind { text-transform: capitalize; }

@container (max-width: 820px) {
  .crm__kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .crm__split { grid-template-columns: minmax(0, 1fr); }
  .crm__facts { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@container (max-width: 640px) {
  .crm__accounts { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); }
  .crm__list { flex-direction: row; overflow-x: auto; border-right: 0; border-bottom: 1px solid var(--dx-line); }
  .crm__acct { width: auto; flex: none; }
  .crm__acct-text small { display: none; }
  .crm__deal-list li { grid-template-columns: minmax(0, 1fr) auto; }
  .crm__deal-list .crm__num { grid-column: 2; }
}
@container (max-width: 480px) {
  .crm__head, .crm__pane, .crm__detail { padding-left: 12px; padding-right: 12px; }
  .crm__toolbar { flex-wrap: wrap; }
  .crm__search { max-width: none; flex-basis: 100%; }
}
</style>
