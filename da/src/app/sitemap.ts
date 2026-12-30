import type { MetadataRoute } from "next";
import { alternates } from "@/lib/languages";
import { QUOTIENT_KEYS, pathFor } from "@/lib/quotient-score";

/** Update when page content changes. */
const LAST_MODIFIED = "2026-12-30";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/" },
    { path: "/test" },
    { path: "/hurtigtest" },
    { path: "/practice" },
    { path: "/iq-skala" },
    { path: "/syv-intelligenser" },
    ...QUOTIENT_KEYS.map((key) => ({ path: pathFor(key) })),
    { path: "/how-it-works" },
    { path: "/methodology" },
    { path: "/faq" },
    { path: "/noesis-vs-mensa" },
    { path: "/om" },
    { path: "/privacy" },
  ];
  return routes.map((r) => ({
    url: alternates(r.path).canonical,
    alternates: { languages: alternates(r.path).languages },
    lastModified: LAST_MODIFIED,
  }));
}
