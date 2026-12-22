import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import ConciergeDiagram from "@/components/portfolio/ConciergeDiagram";
import PageHeader from "@/components/portfolio/PageHeader";
import ResponseTime from "@/components/portfolio/ResponseTime";
import ui from "@/components/portfolio/ui.module.css";
import { getProject, getProjects } from "@/lib/portfolio-content";
import { getAdjacent } from "@/lib/portfolio-routes";
import { pageMetadata } from "@/lib/site";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams(): Array<{ slug: string }> {
  return getProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? pageMetadata(project.name, project.description, `/work/${project.slug}`) : {};
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { previous, next } = getAdjacent(getProjects(), slug);

  return (
    <>
      <PageHeader title={project.name} summary={project.description} back={{ href: "/work", label: "All work" }}>
        {(project.organization || project.link) && (
          <div className={ui.headerMeta}>
            {project.organization && <span>Built at <Link href="/experience">{project.organization}</Link></span>}
            {project.link && (
              <a className={ui.button} href={project.link} target="_blank" rel="noreferrer">
                <Github size={16} aria-hidden="true" /> {project.linkLabel ?? "View on GitHub"} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </PageHeader>

      {slug === "concierge" && (
        <div className={ui.block}>
          <ConciergeDiagram title="Guest request lifecycle" />
          <ResponseTime />
        </div>
      )}

      {project.bullets.length > 0 && (
        <section className={ui.split} aria-labelledby="built-title">
          <h2 id="built-title">What I did</h2>
          <ul className={ui.prose}>{project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
        </section>
      )}

      <section className={ui.split} aria-labelledby="scope-title">
        <h2 id="scope-title">What it covers</h2>
        <ul className={ui.tiles}>{project.scope.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <nav className={ui.pager} aria-label="More projects">
        {previous && <Link href={`/work/${previous.slug}`} rel="prev"><small><ArrowLeft size={14} aria-hidden="true" /> Previous</small>{previous.name}</Link>}
        {next && <Link href={`/work/${next.slug}`} rel="next"><small>Next <ArrowRight size={14} aria-hidden="true" /></small>{next.name}</Link>}
      </nav>
    </>
  );
}
