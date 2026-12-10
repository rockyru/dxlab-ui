<script setup lang="ts">
import type { DxAgentStepItem } from "./AgentTrace.vue";

const activeApp = ref<"ide" | "telemetry" | "ledger">("ide");

const activeFile = ref("server/routes/r/[name].get.ts");
const fileContents: Record<string, { lang: string; code: string }> = {
  "server/routes/r/[name].get.ts": {
    lang: "ts",
    code: `export default defineEventHandler((event) => {\n  const slug = getRouterParam(event, "name")?.replace(/\\.json$/, "");\n  const item = uiComponents.find((c) => c.slug === slug);\n  return buildShadcnRegistryItem(item, "react");\n});`,
  },
  "app/assets/dxlab-ui.css": {
    lang: "css",
    code: `:root {\n  --dx-ink: #211C19;\n  --dx-accent: #FF5722;\n  --dx-wash: #FFF9F5;\n  --dx-line: #EDE4DD;\n}`,
  },
  "wrangler.jsonc": {
    lang: "json",
    code: `{\n  "name": "dxlab",\n  "routes": [\n    { "pattern": "dxlab.cloud", "custom_domain": true },\n    { "pattern": "ui.dxlab.cloud", "custom_domain": true }\n  ]\n}`,
  },
};

const traceSteps = ref<DxAgentStepItem[]>([
  {
    label: "Read design tokens in dxlab-ui.css",
    detail: "15 vars",
    status: "done",
  },
  {
    label: "Validate 66 React & Vue registry items",
    detail: "passed",
    status: "done",
  },
  {
    label: "Serve GET /r/[name].json on edge",
    detail: "3.1ms",
    status: "running",
  },
]);

const promptDraft = ref("Check WCAG contrast across dark surface tokens");
const strictBoundary = ref(true);
const zeroRetention = ref(true);

function executeAgentTask() {
  const clean = promptDraft.value.trim();
  if (!clean) return;
  traceSteps.value = traceSteps.value.map((s) => ({ ...s, status: "done" }));
  traceSteps.value.push({
    label: clean,
    detail: "running",
    status: "running",
  });
  promptDraft.value = "";
}

const telemetryWindow = ref("7d");
const areaSeries = computed(() =>
  telemetryWindow.value === "24h"
    ? [34, 42, 39, 58, 64, 71, 84, 92]
    : telemetryWindow.value === "7d"
      ? [48, 52, 61, 58, 76, 88, 95, 98]
      : [22, 38, 49, 63, 72, 81, 90, 99],
);
const areaPath = computed(() =>
  areaSeries.value
    .map(
      (v, i) =>
        `${i === 0 ? "M" : "L"}${Math.round((i / (areaSeries.value.length - 1)) * 340)},${Math.round(104 - (v / 100) * 86)}`,
    )
    .join(" "),
);
const areaFill = computed(() => `${areaPath.value} L340,112 L0,112 Z`);

const selectedTier = ref<"hobby" | "pro" | "team">("pro");
const tierSpecs = {
  hobby: { name: "Hobby Edge", price: "$0/mo", quota: 32, limit: "100k requests/day" },
  pro: { name: "DXLAB Pro", price: "$24/mo", quota: 68, limit: "10M requests + Registry CDN" },
  team: { name: "Dedicated", price: "$96/mo", quota: 21, limit: "Custom PoP + Priority SLA" },
};
const tokenRevealed = ref(false);
</script>

<template>
  <div class="dx-os-window">
    <div class="dx-os-menubar">
      <div class="dx-os-tabs" role="tablist" aria-label="Composed example views">
        <button
          type="button"
          role="tab"
          :aria-selected="activeApp === 'ide'"
          :class="['dx-os-tab', { 'is-active': activeApp === 'ide' }]"
          @click="activeApp = 'ide'"
        >
          Agentic workspace
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeApp === 'telemetry'"
          :class="['dx-os-tab', { 'is-active': activeApp === 'telemetry' }]"
          @click="activeApp = 'telemetry'"
        >
          Edge analytics
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeApp === 'ledger'"
          :class="['dx-os-tab', { 'is-active': activeApp === 'ledger' }]"
          @click="activeApp = 'ledger'"
        >
          Quotas &amp; security
        </button>
      </div>

      <DxBadge tone="accent" dot pulse>Live preview</DxBadge>
    </div>

    <!-- Tab 1: Agentic Workspace -->
    <div v-if="activeApp === 'ide'" class="dx-os-ide-grid">
      <div class="dx-os-pane">
        <div class="dx-os-pane-label">
          <span>Repository context</span>
          <span>3 files</span>
        </div>
        <div class="dx-tree" role="tree">
          <div
            v-for="fname in Object.keys(fileContents)"
            :key="fname"
            role="treeitem"
            tabindex="0"
            :class="['dx-tree-row', { 'is-active': activeFile === fname }]"
            @click="activeFile = fname"
          >
            <UiIcon name="code" :size="12" />
            <span>{{ fname }}</span>
          </div>
        </div>

        <DxCodeBlock
          :language="fileContents[activeFile]?.lang || 'ts'"
          :filename="activeFile"
          :code="fileContents[activeFile]?.code || ''"
        />

        <DxSwitch
          v-model="strictBoundary"
          size="sm"
          label="Sandbox boundary check"
          description="Keep secrets inside Worker bindings"
        />
        <DxSwitch
          v-model="zeroRetention"
          size="sm"
          label="Local tab execution"
          description="Clear draft state when tab closes"
        />
      </div>

      <div class="dx-os-pane">
        <DxAgentTrace
          title="Agent execution trace"
          elapsed="1.18s"
          :steps="traceSteps"
        />

        <DxProgress label="Context window budget" :value="68" />

        <DxAgentComposer
          v-model="promptDraft"
          model-name="Claude 4.6 Sonnet"
          :context-chips="[activeFile]"
          @submit="executeAgentTask"
        />
      </div>
    </div>

    <!-- Tab 2: Edge Analytics -->
    <div v-else-if="activeApp === 'telemetry'">
      <div class="dx-os-telemetry-grid">
        <DxMetricCard
          label="Registry requests"
          value="1.42M"
          delta="+24.8%"
          trend="up"
          caption="Manila + Singapore PoPs"
        />
        <DxMetricCard
          label="CLI installs (30d)"
          value="38.9k"
          delta="+41.2%"
          trend="up"
          caption="npx shadcn add"
        />
      </div>

      <div class="dx-os-telemetry-lower">
        <div class="dx-os-pane">
          <div class="dx-os-pane-label">
            <span>Throughput</span>
            <DxTabs
              v-model="telemetryWindow"
              inline
              size="sm"
              aria-label="Throughput time window"
              :items="['24h', '7d', '30d']"
            />
          </div>
          <svg viewBox="0 0 340 114" style="width: 100%; height: 112px">
            <defs>
              <linearGradient id="dxDocOsc" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--dx-accent)" stop-opacity="0.26" />
                <stop offset="100%" stop-color="var(--dx-accent)" stop-opacity="0" />
              </linearGradient>
            </defs>
            <path :d="areaFill" fill="url(#dxDocOsc)" />
            <path
              :d="areaPath"
              fill="none"
              stroke="var(--dx-accent)"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
        </div>

        <div class="dx-os-pane">
          <div class="dx-os-pane-label">
            <span>Top registry items</span>
            <span>Pulls</span>
          </div>
          <div class="dx-barlist">
            <div
              v-for="item in [
                { route: '/r/metric-card.json', pct: 100, hits: '11.4k' },
                { route: '/r/agent-composer.json', pct: 82, hits: '9.3k' },
                { route: '/r/button.json', pct: 74, hits: '8.4k' },
              ]"
              :key="item.route"
              class="dx-barlist-row"
            >
              <span class="dx-barlist-fill" :style="{ width: `${item.pct}%` }" />
              <span style="font-family: var(--dx-mono)">{{ item.route }}</span>
              <strong style="font-family: var(--dx-mono)">{{ item.hits }}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 3: Quotas & Security -->
    <div v-else class="dx-os-telemetry-lower">
      <div class="dx-os-pane">
        <div class="dx-os-pane-label">
          <span>Workspace plan</span>
        </div>
        <div role="radiogroup" class="dx-col-stack">
          <button
            v-for="(spec, key) in tierSpecs"
            :key="key"
            type="button"
            role="radio"
            :aria-checked="selectedTier === key"
            :class="['dx-radio-card', { 'is-selected': selectedTier === key }]"
            @click="selectedTier = key"
          >
            <span class="dx-radio-dot" aria-hidden="true" />
            <span style="flex: 1">
              <span style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 620">
                <span>{{ spec.name }}</span>
                <code style="color: var(--dx-accent-ink)">{{ spec.price }}</code>
              </span>
              <small style="color: var(--dx-muted); font-size: 12px">{{ spec.limit }}</small>
            </span>
          </button>
        </div>
      </div>

      <div class="dx-os-pane">
        <DxProgress
          :label="`Monthly quota (${tierSpecs[selectedTier].price})`"
          :value="tierSpecs[selectedTier].quota"
        />

        <div class="dx-os-pane-label" style="margin-top: 4px">
          <span>Scoped API key</span>
        </div>
        <div class="dx-barlist-row">
          <span style="font-family: var(--dx-mono)">
            {{
              tokenRevealed
                ? "dx_live_98a4c210e77b4f19c"
                : "dx_live_••••••••••••f19c"
            }}
          </span>
          <button
            type="button"
            class="dx-micro-act"
            @click="tokenRevealed = !tokenRevealed"
          >
            {{ tokenRevealed ? "Hide" : "Reveal" }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
