export const SITE_URL = "https://ui.dxlab.cloud";
export const SITE_NAME = "DXLAB";
export const AUTHOR_NAME = "Ruther Bergonia";
export const AUTHOR_URL = "https://rmbergonia.com";
export const ORG_ID = `${SITE_URL}/#organization`;
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export type JsonLdNode = Record<string, unknown>;

export function buildCoreEntityGraph(): JsonLdNode[] {
  return [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      alternateName: "DXLAB Cloud",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/brand/dx.svg`,
      },
      description:
        "Independent technology lab building free browser-native developer tools, open-source engineering software, and plain-English playbooks for builders and small business owners.",
      founder: { "@id": PERSON_ID },
      location: {
        "@type": "Place",
        name: "Philippines",
      },
      sameAs: [
        "https://github.com/rockyru",
        "https://github.com/rockyru/dxlab",
        AUTHOR_URL,
      ],
      knowsAbout: [
        "Software Engineering",
        "AI Agentic Development",
        "Context Engineering",
        "Prompt Engineering",
        "Cloudflare Workers",
        "Web Security",
        "Developer Tools",
        "Small Business Workflow Automation",
      ],
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: AUTHOR_NAME,
      url: AUTHOR_URL,
      jobTitle: "Software Engineer & Founder",
      worksFor: { "@id": ORG_ID },
      sameAs: [AUTHOR_URL, "https://github.com/rockyru"],
      knowsAbout: [
        "Full-Stack Software Engineering",
        "AI Coding Agents",
        "Context Engineering",
        "Cloud Architecture",
        "Design Systems",
      ],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: SITE_NAME,
      description:
        "A shadcn registry for Vue 3 and React: components, charts and agent-ops blocks with the same API in both, themed to your brand colour.",
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
      creator: { "@id": PERSON_ID },
    },
  ];
}

export function wrapJsonLdGraph(nodes: JsonLdNode[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [...buildCoreEntityGraph(), ...nodes],
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[],
): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith("http") ? item.path : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildItemListSchema(options: {
  name: string;
  description: string;
  url: string;
  items: { name: string; url: string; description?: string }[];
}): JsonLdNode {
  return {
    "@type": "ItemList",
    name: options.name,
    description: options.description,
    url: options.url.startsWith("http") ? options.url : `${SITE_URL}${options.url}`,
    numberOfItems: options.items.length,
    itemListElement: options.items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      description: item.description,
      url: item.url.startsWith("http") ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

export function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function clampAtWordBoundary(text: string, maxChars: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxChars) return clean;
  const sliced = clean.slice(0, maxChars - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  const base = lastSpace > maxChars * 0.6 ? sliced.slice(0, lastSpace) : sliced;
  return `${base.replace(/[,;:\s—-]+$/, "")}…`;
}

export function formatSeoTitle(rawTitle: string, path: string): string {
  const trimmed = rawTitle.replace(/\s+/g, " ").trim();
  if (path === "/") {
    return clampAtWordBoundary(`${SITE_NAME} · ${trimmed}`, 64);
  }
  const suffix = ` · ${SITE_NAME}`;
  const candidate = trimmed.endsWith(suffix) ? trimmed : `${trimmed}${suffix}`;
  if (candidate.length <= 64) return candidate;
  const maxBase = 64 - suffix.length;
  return `${clampAtWordBoundary(trimmed, maxBase)}${suffix}`;
}

export function formatSeoDescription(rawDescription: string): string {
  return clampAtWordBoundary(rawDescription, 156);
}
