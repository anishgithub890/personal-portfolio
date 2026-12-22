import type { Metadata } from "next";
import { getFooterContent, getHeroContent } from "@/lib/portfolio-content";

export const SITE_URL = getFooterContent().contact.portfolio;

const SOCIAL_IMAGE = "/opengraph-image";

const monthYear = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });

export function formatPeriod(startDate: string, endDate: string, current: boolean): string {
  const start = monthYear.format(new Date(startDate));
  return `${start} – ${current ? "Present" : monthYear.format(new Date(endDate))}`;
}

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | ${getHeroContent().name}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", title: fullTitle, description, url: path, siteName: `${getHeroContent().name} Portfolio`, images: [SOCIAL_IMAGE] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [SOCIAL_IMAGE] },
  };
}
