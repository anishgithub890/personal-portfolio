import { BriefcaseBusiness, Code2, FileText, Layers3, LayoutGrid, Mail, UserRound, type LucideIcon } from "lucide-react";
import { getProjects, getSkillsContent } from "@/lib/portfolio-content";
import type { SearchEntry } from "@/lib/portfolio-routes";

interface NavigationItem {
  href: string;
  label: string;
  Icon: LucideIcon;
}

export const navigation: NavigationItem[] = [
  { href: "/", label: "Overview", Icon: LayoutGrid },
  { href: "/work", label: "Work", Icon: Layers3 },
  { href: "/experience", label: "Experience", Icon: BriefcaseBusiness },
  { href: "/stack", label: "Stack", Icon: Code2 },
  { href: "/about", label: "About", Icon: UserRound },
  { href: "/cv", label: "CV", Icon: FileText },
  { href: "/contact", label: "Contact", Icon: Mail },
];

const { categories, otherSkills } = getSkillsContent();

const pageKeywords: Record<string, string> = {
  "/": "home introduction",
  "/work": "projects case studies",
  "/experience": "jobs employment career casabot chaturvedi channakya",
  "/stack": ["skills", ...Object.values(categories).flat().map(({ name }) => name), ...otherSkills].join(" "),
  "/about": "background education",
  "/cv": "resume download print pdf",
  "/contact": "email whatsapp phone hire message",
};

export const searchable: SearchEntry[] = [
  ...navigation.map(({ href, label }) => ({ href, label, keywords: pageKeywords[href] ?? "" })),
  ...getProjects().map((project) => ({
    href: `/work/${project.slug}`,
    label: project.name,
    keywords: [project.organization, project.description, ...project.scope, ...project.bullets].join(" "),
  })),
];

export function isCurrent(pathname: string, href: string): boolean {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}
