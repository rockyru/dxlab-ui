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
        "A themed shadcn registry for Vue 3 and React: components, charts, agentic blocks and one signal-orange token theme.",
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

export function buildFaqSchema(
  entries: readonly (readonly [string, string])[],
): JsonLdNode {
  return {
    "@type": "FAQPage",
    mainEntity: entries.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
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

export function buildToolAppSchema(tool: {
  slug: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  imageUrl: string;
}): JsonLdNode {
  const isBusiness = tool.category === "Freelancing";
  return {
    "@type": "WebApplication",
    "@id": `${SITE_URL}/tools/${tool.slug}#app`,
    name: tool.title,
    url: `${SITE_URL}/tools/${tool.slug}`,
    description: tool.description,
    image: tool.imageUrl,
    applicationCategory: isBusiness
      ? "BusinessApplication"
      : "DeveloperApplication",
    operatingSystem: "Any (Web Browser)",
    browserRequirements: "Requires JavaScript in any modern browser",
    isAccessibleForFree: true,
    inLanguage: "en",
    featureList: tool.tags.join(", "),
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function buildTutorialArticleSchema(input: {
  slug: string;
  title: string;
  summary: string;
  track: string;
  level: string;
  publishedAt: string;
  readMinutes: number;
  wordCount: number;
  checklist: string[];
  imageUrl: string;
  basePath?: "/learn" | "/case-studies";
}): JsonLdNode[] {
  const basePath = input.basePath ?? "/learn";
  const pageUrl = `${SITE_URL}${basePath}/${input.slug}`;
  const isBusiness = input.track === "Small Business";

  const nodes: JsonLdNode[] = [
    {
      "@type": basePath === "/learn" ? ["TechArticle", "LearningResource"] : "Article",
      "@id": `${pageUrl}#article`,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
      },
      headline: input.title,
      name: input.title,
      description: input.summary,
      image: [input.imageUrl],
      datePublished: input.publishedAt,
      dateModified: input.publishedAt,
      inLanguage: "en",
      isAccessibleForFree: true,
      author: { "@id": PERSON_ID },
      publisher: { "@id": ORG_ID },
      isPartOf: { "@id": WEBSITE_ID },
      articleSection: input.track,
      ...(basePath === "/learn"
        ? {
            educationalLevel: input.level,
            learningResourceType: "Playbook & Checklist",
            audience: {
              "@type": "Audience",
              audienceType: isBusiness
                ? "Small business owners and founders"
                : "Developers, vibe coders, and technical founders",
            },
          }
        : {}),
      timeRequired: `PT${Math.max(1, input.readMinutes)}M`,
      wordCount: input.wordCount,
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [".learn-article-head h1", ".learn-article-summary"],
      },
    },
  ];

  if (input.checklist.length >= 2) {
    nodes.push({
      "@type": "HowTo",
      "@id": `${pageUrl}#checklist`,
      name: isBusiness
        ? `${input.title} — Weekly Action Plan`
        : `${input.title} — Production Verification Checklist`,
      description: input.summary,
      totalTime: `PT${Math.max(5, input.checklist.length * 3)}M`,
      step: input.checklist.map((stepText, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: stepText,
        text: stepText,
        url: `${pageUrl}#before-you-ship`,
      })),
    });
  }

  return nodes;
}

export function buildLabProjectSchema(project: {
  slug: string;
  name: string;
  title: string;
  category: string;
  description: string;
  technology: string;
  imageUrl: string;
  url?: string;
  repo?: string;
}): JsonLdNode {
  const pageUrl = `${SITE_URL}/labs/${project.slug}`;
  if (project.repo) {
    return {
      "@type": "SoftwareSourceCode",
      "@id": `${pageUrl}#project`,
      name: project.name,
      headline: project.title,
      description: project.description,
      url: pageUrl,
      codeRepository: project.repo,
      programmingLanguage: project.technology,
      image: project.imageUrl,
      author: { "@id": PERSON_ID },
      publisher: { "@id": ORG_ID },
      isPartOf: { "@id": WEBSITE_ID },
      ...(project.url ? { targetProduct: project.url } : {}),
    };
  }

  return {
    "@type": "CreativeWork",
    "@id": `${pageUrl}#project`,
    name: project.name,
    headline: project.title,
    description: project.description,
    genre: project.category,
    url: pageUrl,
    image: project.imageUrl,
    author: { "@id": PERSON_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function cleanDirectivesForLlm(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  let inDirective: string | null = null;

  for (const line of lines) {
    const openMatch = line.match(/^:::(compare|prompt|tip|note)(?:\s+(.*))?$/);
    if (!inDirective && openMatch) {
      inDirective = openMatch[1] ?? "note";
      const label = (openMatch[2] ?? "").trim();
      if (inDirective === "compare") {
        out.push("#### Comparison: Common Trap vs. Recommended Fix");
      } else if (inDirective === "prompt") {
        out.push(`#### Copy-Ready AI Prompt${label ? `: ${label}` : ""}`);
      } else if (inDirective === "tip") {
        out.push(`> **Tip${label ? ` — ${label}` : ""}:**`);
      } else {
        out.push(`> **Note${label ? ` — ${label}` : ""}:**`);
      }
      continue;
    }

    if (inDirective && line.trim() === ":::") {
      inDirective = null;
      out.push("");
      continue;
    }

    out.push(line);
  }

  return out.join("\n").trim();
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
