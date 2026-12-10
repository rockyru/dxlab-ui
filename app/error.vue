<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{
  error: NuxtError;
}>();

const route = useRoute();
const is404 = computed(() => props.error?.statusCode === 404);
const statusCode = computed(() => props.error?.statusCode || 404);

const requestedPath = computed(() => {
  const errUrl = (props.error as { url?: string } | undefined)?.url;
  const raw = errUrl || route.fullPath || "";
  if (!raw || raw === "/") return "";
  try {
    return raw.startsWith("http") ? new URL(raw).pathname : raw;
  } catch {
    return raw;
  }
});

useHead({
  title: computed(() =>
    is404.value ? "404 — Page not found | DXLAB" : `${statusCode.value} — Error | DXLAB`,
  ),
  meta: [{ name: "robots", content: "noindex" }],
});

function go(path: string) {
  clearError({ redirect: path });
}

const recoveryLinks = [
  {
    kicker: "Toolkit",
    title: "Browse free tools",
    description: "Eight browser-native utilities for JSON, SQL, cURL, color, and quotes.",
    to: "/tools",
  },
  {
    kicker: "Open source",
    title: "Explore DXLAB Labs",
    description: "Launchwright, RE:GOV, nostd., and urban simulation experiments.",
    to: "/labs",
  },
  {
    kicker: "Write-ups",
    title: "Read case studies",
    description: "Engineering breakdowns, design systems, and technical studies.",
    to: "/case-studies",
  },
];
</script>

<template>
  <div class="error-page">
    <header class="header">
      <div class="wrap nav">
        <a href="/" class="brand" aria-label="DXLAB home" @click.prevent="go('/')">
          <img src="/images/brand/dx.svg" width="45" height="28" alt="" ><span>LAB</span>
        </a>
        <nav aria-label="Recovery navigation">
          <a href="/tools" @click.prevent="go('/tools')">Tools</a>
          <a href="/" @click.prevent="go('/')">UI Library</a>
          <a href="/labs" @click.prevent="go('/labs')">Labs</a>
          <a href="/case-studies" @click.prevent="go('/case-studies')">Case studies</a>
        </nav>
        <div class="nav-end">
          <a href="/tools" class="button dark small" @click.prevent="go('/tools')">
            Explore DXLAB
          </a>
        </div>
      </div>
    </header>

    <main id="main" class="error-main">
      <section class="error-stage">
        <div class="wrap error-frame">
          <div class="error-grid">
            <div class="error-copy">
              <small class="eyebrow">
                {{ is404 ? "Error 404 · Route not found" : `Error ${statusCode}` }}
              </small>
              <h1>
                {{ is404 ? "Nothing is built at this address." : "Something went off-track." }}
              </h1>
              <p class="error-lead">
                <template v-if="is404">
                  The page you looked for may have been moved, renamed, or hasn’t
                  shipped yet.
                </template>
                <template v-else>
                  {{ props.error?.statusMessage || "An unexpected error occurred while rendering this page." }}
                </template>
              </p>

              <div v-if="requestedPath && is404" class="error-path-pill" aria-label="Requested path">
                <span class="error-path-dot" aria-hidden="true" />
                <code>{{ requestedPath }}</code>
              </div>

              <div class="actions">
                <button type="button" class="button primary" @click="go('/')">
                  <span>Back to home</span>
                  <UiIcon name="arrow-right" :size="15" />
                </button>
                <button type="button" class="button" @click="go('/tools')">
                  Explore tools
                </button>
              </div>
            </div>

            <div class="error-visual" aria-hidden="true">
              <div class="error-blueprint">
                <div class="error-blueprint-grid" />
                <svg
                  class="error-trace-svg"
                  viewBox="0 0 320 220"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M24 176 H112 L134 154 H150"
                    stroke="#E7DDD5"
                    stroke-width="1.5"
                    stroke-linecap="round"
                  />
                  <path
                    d="M170 66 H196 L218 44 H296"
                    stroke="#FF9254"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-dasharray="4 5"
                  />
                  <circle cx="150" cy="154" r="4" fill="#211C19" />
                  <circle cx="170" cy="66" r="4.5" fill="#FF5722" />
                  <circle cx="170" cy="66" r="10" stroke="#FFE2D2" stroke-width="2" />
                </svg>
                <div class="error-code-display">
                  <span>{{ String(statusCode).slice(0, 1) }}</span>
                  <span class="error-code-zero">{{ String(statusCode).slice(1, 2) }}</span>
                  <span>{{ String(statusCode).slice(2, 3) }}</span>
                </div>
                <div class="error-blueprint-meta">
                  <span>DXLAB / ROUTER</span>
                  <span>SIGNAL UNRESOLVED</span>
                </div>
              </div>
            </div>
          </div>

          <div class="error-recovery">
            <a
              v-for="item in recoveryLinks"
              :key="item.to"
              :href="item.to"
              class="bento-tile error-tile"
              @click.prevent="go(item.to)"
            >
              <div class="bento-tile-top">
                <span class="bento-cat">{{ item.kicker }}</span>
                <span class="bento-arrow inline-icon">
                  <span>Open</span>
                  <UiIcon name="arrow-up-right" :size="14" />
                </span>
              </div>
              <h2>{{ item.title }}</h2>
              <p>{{ item.description }}</p>
            </a>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>
