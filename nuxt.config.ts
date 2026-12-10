// Applies a saved accent theme before first paint. Pages are prerendered with
// the default accent, so without this a returning user would see it flash.
// app/plugins/theme-prefs.client.ts writes the entry and removes this style
// once the app has taken over. Values are re-checked here, so a tampered entry
// can only set --dx-* variables to plain colours.
const THEME_BOOT_SCRIPT = `(function(){try{
var s=JSON.parse(localStorage.getItem("dx-ui-accent-theme")||"null");
if(!s||!s.vars)return;
var ok=function(k,v){return /^dx-[a-z-]+$/.test(k)&&typeof v==="string"&&/^(#[0-9a-f]{6}|rgba?\\([0-9., ]+\\))$/i.test(v)};
var css="";
["light","dark"].forEach(function(m){var o=s.vars[m]||{},d="";
for(var k in o)if(ok(k,o[k]))d+="--"+k+":"+o[k]+" !important;";
if(d)css+=(m==="light"?":root,[data-dx-surface]":"[data-dx-surface=\\"dark\\"]")+"{"+d+"}"});
if(!css)return;
var el=document.createElement("style");el.id="dx-theme-boot";el.textContent=css;document.head.appendChild(el);
}catch(e){}})();`;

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
      script: [{ innerHTML: THEME_BOOT_SCRIPT, tagPosition: "head" }],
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
