// Writes the React Native token module to node_modules/.dxlab/dx-tokens.ts so
// registry/native/tsconfig.json can type-check the components against it.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const { renderNativeTokensSource } = await import("../app/data/nativeTokens.ts");
const out = join(root, "node_modules/.dxlab/dx-tokens.ts");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, renderNativeTokensSource());
