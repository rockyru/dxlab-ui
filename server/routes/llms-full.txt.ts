import { uiComponents } from "../../app/data/uiLibrary";
import { SITE_URL } from "../../app/utils/seoSchema";

export default defineEventHandler((event) => {
  setHeader(event, "Content-Type", "text/markdown; charset=utf-8");

  const sections = [
    "# DXLAB UI — Full Reference (llms-full.txt)",
    "",
    `> DXLAB UI is a themed registry for the shadcn and shadcn-vue CLIs, not a replacement for shadcn/ui. It lists ${uiComponents.length} items as Vue 3 (built on Reka UI) and React (built on Radix) source, installed from ${SITE_URL}/r/[name].json. One shared dx-tokens theme item provides light and dark CSS variables in a signal-orange palette. Source is generated from the real component files, and the copied code is yours to edit. Concise index: ${SITE_URL}/llms.txt.`,
    "",
    ...uiComponents.flatMap((comp) => [
      `## ${comp.title} (<${comp.tag}>)`,
      `- **URL:** ${SITE_URL}/${comp.slug}`,
      `- **Category:** ${comp.category}`,
      `- **Source Path:** ${comp.fileName}`,
      `- **Description:** ${comp.description}`,
      "",
    ]),
  ];

  return sections.join("\n") + "\n";
});
