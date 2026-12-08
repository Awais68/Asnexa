import type { Metadata } from "next";
import { SITE_URL } from "./site-url.ts";

export const siteConfig = {
  url: SITE_URL,
  name: "Awais Niaz",
  brand: "Awais Niaz | Full-Stack & Agentic AI Engineer",
  ogImage: "/og.png",
  twitterHandle: "@AwaisNiaz1709",
  ga4Id: process.env.NEXT_PUBLIC_GA_ID || "",
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || "",
  bingVerification: process.env.NEXT_PUBLIC_BING_VERIFICATION || "",
};

/** Must match the root layout's title template ("%s | AsNexa Technologies"). */
const TITLE_BRAND = "AsNexa Technologies";

const OG_IMAGE = `${SITE_URL}${siteConfig.ogImage}`;

export type PageMetadataInput = {
  /** Page-specific part only; the root layout template appends the brand. */
  title: string;
  /** Use `title` verbatim, skipping the template (home page). */
  absoluteTitle?: boolean;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  ogImage?: string;
  publishedTime?: string;
};

export function buildPageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  type = "website",
  ogImage = OG_IMAGE,
  publishedTime,
}: PageMetadataInput): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  // og:title / twitter:title don't go through the title template, so they
  // get the same full string the <title> ends up with.
  const fullTitle = absoluteTitle ? title : `${title} | ${TITLE_BRAND}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: siteConfig.brand }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
      creator: siteConfig.twitterHandle,
    },
  };
}

export const isAnalyticsEnabled =
  process.env.NODE_ENV === "production" && Boolean(siteConfig.ga4Id);

export function buildVerification() {
  const verification: {
    google?: string;
    other?: Record<string, string>;
  } = {};
  if (siteConfig.googleVerification) {
    verification.google = siteConfig.googleVerification;
  }
  if (siteConfig.bingVerification) {
    verification.other = { "msvalidate.01": siteConfig.bingVerification };
  }
  return verification;
}
