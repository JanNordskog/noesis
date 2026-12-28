import type { Metadata } from "next";
import { alternates } from "./languages";
import { OG_LOCALES, site } from "./site";

/**
 * Metadata for one page. Next.js replaces `openGraph` and `twitter` as a whole instead of merging
 * them with the layout, so a page that sets only some fields loses the rest, and a page that sets
 * none shares the front page's title and address. Every page therefore goes through here.
 */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  absolute = false,
  ownImage = false,
  modified,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** Leave the site name out of the title. */
  absolute?: boolean;
  /** The folder has its own opengraph-image file. */
  ownImage?: boolean;
  modified?: string;
}): Metadata {
  const links = alternates(path);
  const social = {
    title,
    description,
    url: links.canonical,
    siteName: site.name,
    locale: site.locale,
    alternateLocale: OG_LOCALES.filter((l) => l !== site.locale),
    ...(ownImage
      ? {}
      : { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }] }),
  };
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: links,
    openGraph: type === "article" ? { ...social, type, modifiedTime: modified } : { ...social, type },
    twitter: { card: "summary_large_image", title, description },
  };
}
