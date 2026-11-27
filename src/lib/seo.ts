import type { Metadata } from "next";
import { profile } from "@/content/profile";

export const TITLE_SUFFIX = `${profile.identity.shortName}, Principal & Education Leader`;

interface PageMeta {
  /** Page name used in "{Page} | …" pattern. Omit for the home page. */
  title?: string;
  description: string;
  path: `/${string}`;
}

export function buildMetadata({ title, description, path }: PageMeta): Metadata {
  const fullTitle = title ? `${title} | ${TITLE_SUFFIX}` : TITLE_SUFFIX;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: path === "/about" ? "profile" : "website",
      url: path,
      title: fullTitle,
      description,
      siteName: profile.identity.shortName,
      locale: profile.site.locale.replace("-", "_"),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
