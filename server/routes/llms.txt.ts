import { uiComponents } from "../../app/data/uiLibrary";
import { SITE_URL } from "../../app/utils/seoSchema";

export default defineEventHandler((event) => {
  setHeader(event, "Content-Type", "text/markdown; charset=utf-8");

  const lines = [
    "# DXLAB UI",
    "",
    `> A themed registry for the shadcn and shadcn-vue CLIs: ${uiComponents.length} items as Vue 3 (Reka UI) and React (Radix) source with the same API in both, including agent-ops blocks (tool approval, run timeline, token meter, eval table, agent fleet, run failure). Signal-orange tokens by default; any brand colour via the theme builder. Open source under the MIT license.`,
    "",
    "## Docs",
    "",
    `- [Introduction](${SITE_URL}/): Catalog of components, charts, agentic blocks and app shells.`,
    `- [Installation & CLI](${SITE_URL}/cli): Install items with \`npx shadcn add\` or \`npx shadcn-vue add\`.`,
    `- [Design tokens](${SITE_URL}/tokens): The --dx-* CSS variables for light and dark themes.`,
    `- [React Native & Expo](${SITE_URL}/native): Install the native registry at /r/native/<name>.json with \`npx shadcn add\` or the @dxlab-native namespace.`,
    `- [Native registry index](${SITE_URL}/r/native/registry.json): Machine-readable list of every React Native item.`,
    `- [Registry index](${SITE_URL}/r/registry.json): Machine-readable list of every item.`,
    `- [Full corpus](${SITE_URL}/llms-full.txt): Every item with its description and source path.`,
    "",
    "## Components",
    "",
    ...uiComponents.map(
      (comp) =>
        `- [${comp.title} (<${comp.tag}>)](${SITE_URL}/${comp.slug}) (${comp.category}): ${comp.summary}`,
    ),
    "",
    "## Optional",
    "",
    "- [DXLAB](https://dxlab.cloud): The independent technology lab that maintains DXLAB UI.",
    "- [Source on GitHub](https://github.com/rockyru/dxlab-ui)",
  ];

  return lines.join("\n") + "\n";
});
