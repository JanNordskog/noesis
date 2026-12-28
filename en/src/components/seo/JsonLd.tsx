import { alternates } from "@/lib/languages";
import { site, SITE_URL } from "@/lib/site";

/** Renders a <script type="application/ld+json"> block. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const LANG = "en";
/** One publisher for all language editions. */
const ROOT = "https://noesistest.no";
const ORG_ID = `${ROOT}/#organization`;
const publisher = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: site.name,
  url: `${ROOT}/`,
  logo: { "@type": "ImageObject", url: `${ROOT}/logo.png`, width: 512, height: 512 },
};

/**
 * Site name for Google. It is read only from the front page of a host, never from a folder, so
 * the editions at /sv and /da leave it out.
 */
export function websiteLd() {
  if (new URL(SITE_URL).pathname !== "/") return null;
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: site.name,
    alternateName: [site.shortName, site.domain],
    url: `${SITE_URL}/`,
    description: site.description,
    inLanguage: LANG,
    publisher: { "@id": ORG_ID },
  };
}

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    ...publisher,
    alternateName: site.shortName,
    email: "hei@norprog.no",
    parentOrganization: { "@type": "Organization", name: "Norprog", url: "https://norprog.no" },
  };
}

export function articleLd({
  title,
  description,
  path,
  published,
  modified,
  citation,
}: {
  title: string;
  description: string;
  path: string;
  published: string;
  modified: string;
  citation?: string[];
}) {
  const url = alternates(path).canonical;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    mainEntityOfPage: url,
    image: `${SITE_URL}/opengraph-image`,
    datePublished: published,
    dateModified: modified,
    inLanguage: LANG,
    author: { "@type": "Organization", "@id": ORG_ID, name: site.name, url: alternates("/about").canonical },
    publisher,
    ...(citation ? { citation } : {}),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

export function quizLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Quiz",
    name: `${site.name} Free IQ Test`,
    description: site.description,
    url: `${SITE_URL}/test`,
    educationalLevel: "all",
    isAccessibleForFree: true,
    inLanguage: "en",
    about: { "@type": "Thing", name: "Intelligence quotient (IQ)" },
  };
}

export function breadcrumbLd(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: alternates(c.path).canonical,
    })),
  };
}
