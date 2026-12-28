import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} – Gratis IQ-test`,
    short_name: site.shortName,
    description: site.description,
    lang: "da",
    start_url: "/da",
    display: "standalone",
    background_color: "#fbf8f1",
    theme_color: "#6c4df0",
    icons: [
      { src: "/da/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/da/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/da/logo.png", sizes: "512x512", type: "image/png" },
    ],
    categories: ["education", "games"],
  };
}
