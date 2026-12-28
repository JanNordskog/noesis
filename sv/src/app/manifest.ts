import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} – Gratis IQ-test`,
    short_name: site.shortName,
    description: site.description,
    lang: "sv",
    start_url: "/sv",
    display: "standalone",
    background_color: "#fbf8f1",
    theme_color: "#6c4df0",
    icons: [
      { src: "/sv/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/sv/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/sv/logo.png", sizes: "512x512", type: "image/png" },
    ],
    categories: ["education", "games"],
  };
}
