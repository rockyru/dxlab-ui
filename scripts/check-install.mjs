// Installs a sample of registry items into scratch React and Vue projects with
// the real shadcn / shadcn-vue CLIs, then checks that every file landed (the
// items' registry dependencies included), the dx-tokens CSS vars were written,
// and the installed source typechecks. Needs a running docs server; the URL
// comes from DX_UI_URL (default http://localhost:3000).
//
//   node scripts/check-install.mjs            # React and Vue
//   node scripts/check-install.mjs react      # one framework
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const baseURL = (process.env.DX_UI_URL || "http://localhost:3000").replace(/\/$/, "");

// One primitive, one chart, and blocks that pull in other items, so transitive
// registryDependencies and cross-file imports are exercised, plus the dx-shadcn
// theme item.
const ITEMS = ["button", "metric-card", "template-analytics", "auth-card", "code-block", "carousel", "calendar", "toggle-group", "modal", "popover", "dropdown-menu", "tabs", "accordion", "tool-approval", "run-timeline", "token-meter", "eval-table", "agent-fleet", "run-failure", "context-window", "log-stream", "diff-view", "dx-shadcn"];

// --primary and --border come from dx-shadcn, which maps shadcn's variables onto the tokens.
const TOKENS = ["--dx-accent", "--dx-ink", "--dx-paper", "--primary: var(--dx-accent-fill)", "--border: var(--dx-line)"];

function write(dir, rel, content) {
  const file = join(dir, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, typeof content === "string" ? content : JSON.stringify(content, null, 2));
}

function run(cmd, args, cwd) {
  console.log(`\n$ ${cmd} ${args.join(" ")}`);
  return spawnSync(cmd, args, { cwd, stdio: "inherit", env: { ...process.env, CI: "1" } }).status;
}

const FRAMEWORKS = {
  react: {
    cli: "shadcn@latest",
    url: (slug) => `${baseURL}/r/${slug}.json`,
    file: (slug) => `components/ui/${slug}.tsx`,
    css: "app/globals.css",
    setup(dir) {
      write(dir, "package.json", {
        name: "dx-install-react", private: true, type: "module",
        dependencies: { react: "^19.0.0", "react-dom": "^19.0.0", tailwindcss: "^4.0.0" },
        devDependencies: { "@types/react": "^19.0.0", "@types/react-dom": "^19.0.0", typescript: "~5.9.0" },
      });
      write(dir, "tsconfig.json", {
        compilerOptions: {
          target: "ES2022", module: "ESNext", moduleResolution: "Bundler", jsx: "react-jsx",
          strict: true, noEmit: true, skipLibCheck: true, baseUrl: ".", paths: { "@/*": ["./*"] },
        },
        include: ["components/**/*.tsx"],
      });
      write(dir, "app/globals.css", '@import "tailwindcss";\n');
      write(dir, "components.json", {
        $schema: "https://ui.shadcn.com/schema.json",
        style: "new-york", rsc: false, tsx: true,
        tailwind: { config: "", css: "app/globals.css", baseColor: "neutral", cssVariables: true },
        aliases: { components: "@/components", utils: "@/lib/utils", ui: "@/components/ui", lib: "@/lib", hooks: "@/hooks" },
      });
    },
    typecheck: (dir) => run("npx", ["--no-install", "tsc", "-p", "tsconfig.json"], dir),
  },
  vue: {
    cli: "shadcn-vue@latest",
    url: (slug) => `${baseURL}/r/vue/${slug}.json`,
    file: (slug) => `components/dx/${slug}.vue`,
    css: "src/style.css",
    setup(dir) {
      write(dir, "package.json", {
        name: "dx-install-vue", private: true, type: "module",
        dependencies: { vue: "^3.5.0", tailwindcss: "^4.0.0" },
        devDependencies: { typescript: "~5.9.0", "vue-tsc": "^3.1.0" },
      });
      write(dir, "tsconfig.json", {
        compilerOptions: {
          target: "ES2022", module: "ESNext", moduleResolution: "Bundler", strict: true, noEmit: true,
          skipLibCheck: true, lib: ["ES2022", "DOM", "DOM.Iterable"], baseUrl: ".", paths: { "@/*": ["./src/*"] },
        },
        vueCompilerOptions: { checkUnknownComponents: true },
        include: ["**/*.vue"],
        exclude: ["node_modules"],
      });
      write(dir, "src/style.css", '@import "tailwindcss";\n');
      write(dir, "components.json", {
        $schema: "https://shadcn-vue.com/schema.json",
        style: "new-york", typescript: true,
        tailwind: { config: "", css: "src/style.css", baseColor: "neutral", cssVariables: true, prefix: "" },
        aliases: { components: "@/components", composables: "@/composables", utils: "@/lib/utils", ui: "@/components/ui", lib: "@/lib" },
      });
    },
    typecheck: (dir) => run("npx", ["--no-install", "vue-tsc", "-p", "tsconfig.json"], dir),
  },
};

/** fetch with a few retries: CI's dev server sometimes drops a connection ("other side closed"). */
async function fetchWithRetry(url, tries = 3) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fetch(url);
    } catch (err) {
      if (attempt >= tries) throw err;
      console.warn(`fetch ${url} failed (${err.cause?.message ?? err.message}), retry ${attempt}/${tries - 1}`);
      await new Promise((r) => setTimeout(r, 500 * attempt));
    }
  }
}

/** The items plus every registry item they depend on, read from the server. */
async function expectedSlugs(fw) {
  const seen = new Set();
  const queue = ITEMS.map(fw.url);
  while (queue.length) {
    const url = queue.shift();
    const res = await fetchWithRetry(url);
    if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
    const item = await res.json();
    if (item.type === "registry:theme" || seen.has(item.name)) continue;
    seen.add(item.name);
    queue.push(...(item.registryDependencies ?? []));
  }
  return [...seen].sort();
}

async function check(name) {
  const fw = FRAMEWORKS[name];
  const EXPECTED = await expectedSlugs(fw);
  const dir = mkdtempSync(join(tmpdir(), `dx-install-${name}-`));
  const failures = [];
  fw.setup(dir);

  if (run("npm", ["install", "--no-audit", "--no-fund", "--loglevel=error"], dir) !== 0) {
    failures.push("npm install failed");
  }
  const status = run("npx", ["--yes", fw.cli, "add", ...ITEMS.map(fw.url), "--yes", "--overwrite"], dir);
  if (status !== 0) failures.push(`${fw.cli} add exited with ${status}`);

  // The CLI may put files under src/ depending on the project layout; accept either.
  const found = (rel) => [rel, `src/${rel}`].find((p) => existsSync(join(dir, p)));
  for (const slug of EXPECTED) {
    const rel = found(fw.file(slug));
    if (!rel) failures.push(`${fw.file(slug)} was not written`);
    else if (!/export\s|<template>/.test(readFileSync(join(dir, rel), "utf8"))) failures.push(`${rel} looks empty`);
  }

  const css = existsSync(join(dir, fw.css)) ? readFileSync(join(dir, fw.css), "utf8") : "";
  for (const v of TOKENS) if (!css.includes(v)) failures.push(`${fw.css} is missing ${v}`);

  if (!failures.length && fw.typecheck(dir) !== 0) failures.push("installed source does not typecheck");

  if (failures.length) {
    console.error(`\n${name}: FAIL (kept ${dir}):\n- ${failures.join("\n- ")}`);
    return false;
  }
  rmSync(dir, { recursive: true, force: true });
  console.log(`\n${name}: OK, ${EXPECTED.length} files installed (${EXPECTED.join(", ")}), tokens written, source typechecks.`);
  return true;
}

const wanted = process.argv.slice(2).filter((a) => a in FRAMEWORKS);
let ok = true;
for (const name of wanted.length ? wanted : Object.keys(FRAMEWORKS)) ok = (await check(name)) && ok;
if (!ok) process.exit(1);
