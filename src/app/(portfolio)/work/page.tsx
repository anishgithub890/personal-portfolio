import PageHeader from "@/components/portfolio/PageHeader";
import ProjectList from "@/components/portfolio/ProjectList";
import ui from "@/components/portfolio/ui.module.css";
import { getProjects } from "@/lib/portfolio-content";
import { pageMetadata } from "@/lib/site";
import type { ProjectGroup } from "@/types/portfolio-content";

const summary = "SaaS products, AI platforms, and public engineering projects.";

export const metadata = pageMetadata("Work", summary, "/work");

const groups: Array<{ id: ProjectGroup; title: string }> = [
  { id: "ai-home", title: "AI Home platform" },
  { id: "business", title: "Business systems" },
  { id: "open-source", title: "Open source" },
];

export default function WorkPage() {
  return (
    <>
      <PageHeader title="Work" summary={summary} />
      {groups.map(({ id, title }) => (
        <section key={id} className={ui.section} aria-labelledby={id}>
          <div className={ui.sectionHeader}><h2 id={id}>{title}</h2></div>
          <ProjectList projects={getProjects().filter(({ group }) => group === id)} />
        </section>
      ))}
    </>
  );
}
