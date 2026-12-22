import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Update when page content changes. */
const LAST_MODIFIED = "2026-12-22";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1, freq: "weekly" as const },
    { path: "/test", priority: 0.9, freq: "weekly" as const },
    { path: "/hurtigtest", other: "/quick-test", priority: 0.9, freq: "weekly" as const },
    { path: "/practice", priority: 0.8, freq: "weekly" as const },
    { path: "/iq-skala", other: "/iq-scale", priority: 0.8, freq: "monthly" as const },
    { path: "/how-it-works", priority: 0.7, freq: "monthly" as const },
    { path: "/methodology", priority: 0.6, freq: "monthly" as const },
    { path: "/faq", priority: 0.7, freq: "monthly" as const },
    { path: "/noesis-vs-mensa", priority: 0.6, freq: "monthly" as const },
    { path: "/privacy", priority: 0.3, freq: "yearly" as const },
  ];
  return routes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    alternates: {
      languages: {
        nb: `${SITE_URL}${r.path}`,
        en: `https://en.noesistest.no${"other" in r ? r.other : r.path}`,
      },
    },
    lastModified: LAST_MODIFIED,
    changeFrequency: r.freq,
    priority: r.priority,
  }));
}
