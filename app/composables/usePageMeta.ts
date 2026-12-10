import {
  AUTHOR_NAME,
  formatSeoDescription,
  formatSeoTitle,
  ORG_ID,
  PERSON_ID,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
  wrapJsonLdGraph,
  type JsonLdNode,
} from "~/utils/seoSchema";

export interface PageMetaOptions {
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedAt?: string;
  modifiedAt?: string;
  section?: string;
  tags?: string[];
  schemaNodes?: JsonLdNode[];
  noindex?: boolean;
}

// Branded 1200x630 PNG share card. PNG is used because Facebook and other
// scrapers handle it more reliably than WebP.
export const DEFAULT_SOCIAL_IMAGE = "social/og-default.png";

interface ResolvedSocialImage {
  url: string;
  type: "image/png" | "image/jpeg" | "image/webp";
  width: number;
  height: number;
}

// Keys without an extension point at the commissioned .webp art. Share cards
// (tools/social/*, social/*) are 1200x630; editorial art is 1600x905.
export function resolveSocialImage(key: string): ResolvedSocialImage {
  const isCard = key.startsWith("social/") || key.startsWith("tools/social/");
  const size = isCard
    ? { width: 1200, height: 630 }
    : { width: 1600, height: 905 };
  if (key.startsWith("http")) {
    return { url: key, type: "image/png", ...size };
  }
  const hasExt = /\.(png|jpe?g|webp)$/i.test(key);
  const file = hasExt ? key : `${key}.webp`;
  const ext = file.split(".").pop()!.toLowerCase();
  const type: ResolvedSocialImage["type"] =
    ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg";
  return { url: `${SITE_URL}/images/${file}`, type, ...size };
}

export function resolveToolSocialImage(slug: string): string {
  const socialMap: Record<string, string> = {
    "ai-context-builder": "tools/social/ai-context-builder",
    "project-quotation-generator": "tools/social/project-quotation-generator",
    "developer-rate-calculator": "tools/social/developer-rate-calculator",
    "database-schema-designer": "tools/social/database-schema-visualizer",
    "http-curl-studio": "tools/social/api-playground",
  };
  return socialMap[slug] ?? "tools/workbench";
}

export function usePageMeta(
  title: string,
  description: string,
  imageOrOptions: string | PageMetaOptions = DEFAULT_SOCIAL_IMAGE,
  extraOptions?: PageMetaOptions,
) {
  const opts: PageMetaOptions =
    typeof imageOrOptions === "string"
      ? { image: imageOrOptions, ...extraOptions }
      : imageOrOptions;

  const imageKey = opts.image || DEFAULT_SOCIAL_IMAGE;
  const path = useRoute().path.replace(/\/$/, "") || "/";
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const fullTitle = formatSeoTitle(title, path);
  const metaDescription = formatSeoDescription(description);
  const image = resolveSocialImage(imageKey);
  const imageUrl = image.url;
  const imageAlt = opts.imageAlt || `${title} — ${SITE_NAME}`;
  const ogType = opts.type ?? "website";
  const robotsValue = opts.noindex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  useSeoMeta({
    title: fullTitle,
    description: metaDescription,
    author: AUTHOR_NAME,
    creator: AUTHOR_NAME,
    publisher: SITE_NAME,
    robots: robotsValue,
    ogSiteName: SITE_NAME,
    ogLocale: "en_US",
    ogTitle: fullTitle,
    ogDescription: metaDescription,
    ogType,
    ogUrl: url,
    ogImage: imageUrl,
    ogImageAlt: imageAlt,
    ogImageSecureUrl: imageUrl,
    ogImageType: image.type,
    ogImageWidth: image.width,
    ogImageHeight: image.height,
    twitterCard: "summary_large_image",
    twitterTitle: fullTitle,
    twitterDescription: metaDescription,
    twitterImage: imageUrl,
    twitterImageAlt: imageAlt,
    ...(ogType === "article"
      ? {
          articleAuthor: [AUTHOR_NAME],
          ...(opts.publishedAt ? { articlePublishedTime: opts.publishedAt } : {}),
          ...(opts.modifiedAt || opts.publishedAt
            ? { articleModifiedTime: opts.modifiedAt ?? opts.publishedAt }
            : {}),
          ...(opts.section ? { articleSection: opts.section } : {}),
          ...(opts.tags?.length ? { articleTag: opts.tags } : {}),
        }
      : {}),
  });

  const webPageNode: JsonLdNode = {
    "@type": path === "/about" ? "AboutPage" : "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: fullTitle,
    description: metaDescription,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    author: { "@id": PERSON_ID },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: imageUrl,
    },
    ...(opts.publishedAt ? { datePublished: opts.publishedAt } : {}),
    ...(opts.modifiedAt || opts.publishedAt
      ? { dateModified: opts.modifiedAt ?? opts.publishedAt }
      : {}),
  };

  const jsonLdPayload = wrapJsonLdGraph([
    webPageNode,
    ...(opts.schemaNodes ?? []),
  ]);

  useHead({
    meta: [{ name: "googlebot", content: robotsValue }],
    link: [
      { rel: "canonical", href: url },
      { rel: "alternate", hreflang: "en", href: url },
      { rel: "alternate", hreflang: "x-default", href: url },
    ],
    script: [
      {
        key: "dxlab-jsonld",
        type: "application/ld+json",
        innerHTML: JSON.stringify(jsonLdPayload),
      },
    ],
  });
}
