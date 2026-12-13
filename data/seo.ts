import type { Metadata } from "next";
import { site } from "./profile.ts";

/** Link preview image, rendered at build time by app/og.png/route.tsx. */
export const shareImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${site.name}, ${site.role}`,
  type: "image/png",
};

/**
 * Metadata for an inner page. Next.js replaces (not merges) the layout's
 * openGraph and twitter objects when a page sets its own, so each page needs
 * the full set, image included; otherwise links to /work share the home
 * page's title and url and show no preview image.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  /** Short page title; the layout template appends the site name. */
  title: string;
  description: string;
  /** Route path starting with "/", e.g. "/work". */
  path: string;
}): Metadata {
  if (!path.startsWith("/")) throw new Error(`path must start with "/": ${path}`);
  const fullTitle = `${title} · ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title: fullTitle,
      description,
      locale: "en_GB",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage],
    },
  };
}
