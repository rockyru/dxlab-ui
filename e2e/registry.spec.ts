import { test, expect } from "@playwright/test";

interface Item {
  name: string;
  registryDependencies?: string[];
  dependencies?: string[];
  files?: { content?: string }[];
}

const FRAMEWORK = new Set(["vue", "react", "react-dom"]);

function importedPackages(source: string): string[] {
  const specs: string[] = [];
  const fromRe = /^\s*(?:import|export)\s+(?!type\b)[^"';]*?\bfrom\s+["']([^"']+)["']/gm;
  const bareRe = /^\s*import\s+["']([^"']+)["']/gm;
  for (const m of source.matchAll(fromRe)) specs.push(m[1]);
  for (const m of source.matchAll(bareRe)) specs.push(m[1]);
  const pkgs = new Set<string>();
  for (const s of specs) {
    if (s.startsWith(".") || s.startsWith("~") || s.startsWith("@/")) continue;
    const parts = s.split("/");
    const name = s.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
    if (!FRAMEWORK.has(name)) pkgs.add(name);
  }
  return [...pkgs].sort();
}

test.describe("registry", () => {
  test("every component serves valid React and Vue items", async ({ request }) => {
    const res = await request.get("/r/registry.json");
    expect(res.status()).toBe(200);
    const index = (await res.json()) as { items: Item[] };
    const slugs = index.items.map((i) => i.name).filter((n) => n !== "dx-tokens");
    expect(slugs.length).toBeGreaterThan(30);

    const failures: string[] = [];
    for (const slug of slugs) {
      for (const [label, path] of [
        ["react", `/r/${slug}.json`],
        ["vue", `/r/vue/${slug}.json`],
      ] as const) {
        const r = await request.get(path);
        if (r.status() !== 200) {
          failures.push(`${label}/${slug}: HTTP ${r.status()}`);
          continue;
        }
        const item = (await r.json()) as Item;
        const content = item.files?.[0]?.content;
        if (!content || !content.trim()) {
          failures.push(`${label}/${slug}: empty files[0].content`);
          continue;
        }
        if (!(item.registryDependencies ?? []).some((d) => /\/r\/(vue\/)?dx-tokens\.json$/.test(d))) {
          failures.push(`${label}/${slug}: registryDependencies lacks dx-tokens URL`);
        }
        const declared = [...(item.dependencies ?? [])].sort();
        const actual = importedPackages(content);
        if (JSON.stringify(declared) !== JSON.stringify(actual)) {
          failures.push(
            `${label}/${slug}: dependencies [${declared}] != imports [${actual}]`,
          );
        }
      }
    }
    expect(failures, failures.join("\n")).toEqual([]);
  });

  test("dx-tokens item serves css vars", async ({ request }) => {
    for (const p of ["/r/dx-tokens.json", "/r/vue/dx-tokens.json"]) {
      const r = await request.get(p);
      expect(r.status()).toBe(200);
      const j = await r.json();
      expect(Object.keys(j.cssVars?.light ?? {})).toContain("dx-accent");
    }
  });
});
