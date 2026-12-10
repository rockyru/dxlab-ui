export default defineNuxtConfig({
  // Registry files are the single source of truth: the site renders the same
  // component that `shadcn add` installs. Add a file here as each primitive moves over.
  components: [
    "~/components",
    { path: "~~/registry/vue", pattern: ["button.vue", "switch.vue", "segmented.vue", "tabs.vue", "modal.vue"], prefix: "Dx" },
  ],
  compatibilityDate: "2025-07-15",
  telemetry: false,
  devtools: { enabled: false },
  // Worker-rendered pages don't get public/_headers, so set the same headers here.
  routeRules: {
    "/**": {
      headers: {
        "X-Content-Type-Options": "nosniff",
        "X-Frame-Options": "DENY",
        "Referrer-Policy": "strict-origin-when-cross-origin",
        "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
        "Content-Security-Policy":
          "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'",
      },
    },
  },
  modules: ["@nuxt/eslint"],
  css: [
    "@fontsource-variable/plus-jakarta-sans",
    "~/assets/site.css",
    "~/assets/dxlab-ui.css",
  ],
  app: {
    pageTransition: { name: "page", mode: "out-in" },
    head: {
      htmlAttrs: { lang: "en" },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: "#ffffff" },
        { name: "color-scheme", content: "light" },
        { name: "application-name", content: "DXLAB UI" },
        { name: "format-detection", content: "telephone=no" },
      ],
      link: [
        { rel: "icon", href: "/images/brand/dx.svg", type: "image/svg+xml" },
        { rel: "manifest", href: "/site.webmanifest" },
        {
          rel: "alternate",
          type: "text/markdown",
          title: "DXLAB UI LLM index (llms.txt)",
          href: "https://ui.dxlab.cloud/llms.txt",
        },
      ],
    },
  },
  nitro: {
    preset: "cloudflare_module",
    prerender: {
      crawlLinks: true,
      routes: ["/sitemap.xml", "/llms.txt", "/llms-full.txt"],
    },
  },
});
