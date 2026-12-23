import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const HOME_TITLE = `${siteConfig.siteName} | Podcast host, founder, community builder`;

type PageMeta = { title?: string; description: string; path: string };

/** Shared title, canonical and social tags for every page. */
export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  const fullTitle = title ? `${title} | ${siteConfig.siteName}` : HOME_TITLE;
  const image = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `Portrait of ${siteConfig.siteName}`,
  };
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: siteConfig.siteName,
      locale: "en_GB",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
