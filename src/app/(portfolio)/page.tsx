import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import ConciergeDiagram from "@/components/portfolio/ConciergeDiagram";
import LegacyHashRedirect from "@/components/portfolio/LegacyHashRedirect";
import PortraitTilt from "@/components/portfolio/PortraitTilt";
import ProjectList from "@/components/portfolio/ProjectList";
import ResponseTime from "@/components/portfolio/ResponseTime";
import ui from "@/components/portfolio/ui.module.css";
import styles from "@/components/portfolio/home.module.css";
import { getAllContent } from "@/lib/portfolio-content";
import { formatPeriod, SITE_URL } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const { about, contact, experience, footer, hero, projects } = getAllContent();
const [currentJob] = experience.jobs;
const years = about.stats.find(({ label }) => label === "Years of Experience")?.value;
const moreWork = projects.filter(({ featured, slug }) => featured && slug !== "concierge");

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: hero.name,
  jobTitle: currentJob.position,
  description: about.personalInfo.whoIAm,
  url: SITE_URL,
  image: `${SITE_URL}/anish-portrait.jpg`,
  sameAs: [footer.social.github, footer.social.linkedin],
};

export default function OverviewPage() {
  return (
    <>
      <LegacyHashRedirect />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }} />

      <section className={styles.intro} aria-labelledby="intro-title">
        <div className={styles.introText}>
          <h1 id="intro-title">{hero.description}</h1>
          <p>{about.personalInfo.whoIAm}</p>
          <div className={ui.actions}>
            <Link href="/work" className={ui.primary}>See my work <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href="/contact" className={ui.button}><Mail size={16} aria-hidden="true" /> Get in touch</Link>
          </div>
        </div>
        <div className={styles.titleBlock}>
          <PortraitTilt>
            <Image src="/anish-portrait.jpg" alt={`Portrait of ${hero.name}`} width={800} height={1000} priority sizes="(max-width: 760px) 116px, 300px" />
          </PortraitTilt>
          <dl>
            <div data-wide><dt>Name</dt><dd>{hero.name}</dd></div>
            <div data-wide><dt>Role</dt><dd>{currentJob.position}, CASABOT</dd></div>
            <div><dt>Based in</dt><dd>{currentJob.location}</dd></div>
            <div><dt>Experience</dt><dd>{years} years</dd></div>
          </dl>
        </div>
      </section>

      <div className={styles.feature}>
        <div className={ui.sectionHeader}>
          <div>
            <h2>How a hotel request gets done</h2>
            <p>The voice and chat concierge I built for the CASABOT AI Home platform, one request at a time.</p>
          </div>
          <Link href="/work/concierge">Read the case study <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
        <ConciergeDiagram title="Hotel Voice and Chat Concierge" />
        <ResponseTime />
      </div>

      <section className={ui.section} aria-labelledby="work-title">
        <div className={ui.sectionHeader}>
          <h2 id="work-title">More work</h2>
          <Link href="/work">All {projects.length} projects <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
        <ProjectList projects={moreWork} />
      </section>

      <section className={ui.section} aria-labelledby="experience-title">
        <div className={ui.sectionHeader}>
          <h2 id="experience-title">Experience</h2>
          <Link href="/experience">Full history <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
        <ol className={styles.jobs}>
          {experience.jobs.map((job) => (
            <li key={job.company}>
              <span>{formatPeriod(job.startDate, job.endDate, job.current)}</span>
              <div><h3>{job.company}</h3><p>{job.position}. {job.description}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.closing} aria-labelledby="closing-title">
        <div><h2 id="closing-title">Have something to build?</h2><p>{contact.subtitle}</p></div>
        <div className={ui.actions}>
          <Link href="/contact" className={ui.primary}><Mail size={16} aria-hidden="true" /> Send a message</Link>
          <Link href="/cv" className={ui.button}>View my CV</Link>
        </div>
      </section>
    </>
  );
}
