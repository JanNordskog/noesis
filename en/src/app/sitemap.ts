import type { MetadataRoute } from "next";
import { alternates } from "@/lib/languages";
import { QUOTIENT_KEYS, pathFor } from "@/lib/quotient-score";

/** Update when page content changes. */
const LAST_MODIFIED = "2026-12-28";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1, freq: "weekly" as const },
    { path: "/test", priority: 0.9, freq: "weekly" as const },
    { path: "/quick-test", priority: 0.9, freq: "weekly" as const },
    { path: "/practice", priority: 0.8, freq: "weekly" as const },
    { path: "/iq-scale", priority: 0.8, freq: "monthly" as const },
    { path: "/seven-intelligences", priority: 0.8, freq: "monthly" as const },
    ...QUOTIENT_KEYS.map((key) => ({ path: pathFor(key), priority: 0.8, freq: "monthly" as const })),
    { path: "/how-it-works", priority: 0.7, freq: "monthly" as const },
    { path: "/methodology", priority: 0.6, freq: "monthly" as const },
    { path: "/faq", priority: 0.7, freq: "monthly" as const },
    { path: "/noesis-vs-mensa", priority: 0.6, freq: "monthly" as const },
    { path: "/privacy", priority: 0.3, freq: "yearly" as const },
  ];
  return routes.map((r) => ({
    url: alternates(r.path).canonical,
    alternates: { languages: alternates(r.path).languages },
    lastModified: LAST_MODIFIED,
    changeFrequency: r.freq,
    priority: r.priority,
  }));
}
