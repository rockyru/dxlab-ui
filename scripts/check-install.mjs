// Installs /r/button.json into a scratch shadcn (React) project and checks that
// the component file and the dx-tokens CSS vars landed. Needs a running docs
// server; the URL comes from DX_UI_URL (default http://ui.localhost:3001).
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const baseURL = (process.env.DX_UI_URL || "http://ui.localhost:3001").replace(/\/$/, "");
const dir = mkdtempSync(join(tmpdir(), "dx-install-"));

function write(rel, content) {
  const file = join(dir, rel);
  mkdirSync(join(file, ".."), { recursive: true });
  writeFileSync(file, content);
}

// Minimum shadcn needs: package.json (react + tailwind detection), tsconfig
// with the @/* path alias, a tailwind css entry, and components.json.
write("package.json", JSON.stringify({
  name: "dx-install-check", private: true, type: "module",
  dependencies: { react: "^19.0.0", "react-dom": "^19.0.0", tailwindcss: "^4.0.0" },
}, null, 2));
write("tsconfig.json", JSON.stringify({
  compilerOptions: {
    target: "ES2022", module: "ESNext", moduleResolution: "Bundler", jsx: "react-jsx",
    strict: true, baseUrl: ".", paths: { "@/*": ["./*"] },
  },
}, null, 2));
write("app/globals.css", '@import "tailwindcss";\n');
write("components.json", JSON.stringify({
  $schema: "https://ui.shadcn.com/schema.json",
  style: "new-york", rsc: false, tsx: true,
  tailwind: { config: "", css: "app/globals.css", baseColor: "neutral", cssVariables: true },
  aliases: { components: "@/components", utils: "@/lib/utils", ui: "@/components/ui", lib: "@/lib", hooks: "@/hooks" },
}, null, 2));

const url = `${baseURL}/r/button.json`;
console.log(`install dir: ${dir}\nnpx shadcn@latest add ${url}`);
const run = spawnSync(
  "npx",
  ["--yes", "shadcn@latest", "add", url, "--yes", "--overwrite"],
  { cwd: dir, stdio: "inherit", env: { ...process.env, CI: "1" } },
);

const failures = [];
if (run.status !== 0) failures.push(`shadcn add exited with ${run.status}`);

const button = join(dir, "components/ui/button.tsx");
if (!existsSync(button)) failures.push("components/ui/button.tsx was not written");
else if (!/export\s/.test(readFileSync(button, "utf8"))) failures.push("button.tsx has no exports");

const css = readFileSync(join(dir, "app/globals.css"), "utf8");
for (const v of ["--dx-accent", "--dx-ink", "--dx-paper"]) {
  if (!css.includes(v)) failures.push(`app/globals.css is missing ${v}`);
}

if (failures.length) {
  console.error(`\nFAIL (kept ${dir}):\n- ${failures.join("\n- ")}`);
  process.exit(1);
}
rmSync(dir, { recursive: true, force: true });
console.log("\nOK: button.tsx and dx-tokens CSS vars installed.");
