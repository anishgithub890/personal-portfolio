import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/portfolio-content";
import { SITE_URL } from "@/lib/site";

const pages = ["", "/work", "/experience", "/stack", "/about", "/cv", "/contact", "/terms", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...getProjects().map(({ slug }) => `/work/${slug}`)].map((path) => ({ url: `${SITE_URL}${path}` }));
}
