import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/types/portfolio-content";
import ui from "./ui.module.css";

interface ProjectListProps {
  projects: Project[];
  headingLevel?: "h2" | "h3";
}

export default function ProjectList({ projects, headingLevel: Heading = "h3" }: ProjectListProps) {
  return (
    <ul className={ui.projectList}>
      {projects.map(({ slug, name, description, organization, scope }) => (
        <li key={slug}>
          <div>
            <Heading><Link href={`/work/${slug}`}>{name}</Link></Heading>
            <p>{description}</p>
          </div>
          <p className={ui.projectMeta}>
            {organization && <strong>{organization}</strong>}
            {scope.slice(0, 3).join(", ")}
          </p>
          <ArrowRight size={18} aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}
