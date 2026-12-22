import PageHeader from "@/components/portfolio/PageHeader";
import ui from "@/components/portfolio/ui.module.css";
import { getExperienceContent } from "@/lib/portfolio-content";
import { formatPeriod, pageMetadata } from "@/lib/site";

const experience = getExperienceContent();

export const metadata = pageMetadata("Experience", experience.subtitle, "/experience");

export default function ExperiencePage() {
  return (
    <>
      <PageHeader title="Experience" summary={experience.subtitle} />
      {experience.jobs.map((job) => (
        <article key={job.company} className={ui.split}>
          <header className={ui.jobHeader}>
            <h2>{job.company}</h2>
            <p>{job.position}</p>
            <p>{formatPeriod(job.startDate, job.endDate, job.current)}<br />{job.location}</p>
          </header>
          <div>
            <p className={ui.lead}>{job.description}</p>
            <ul className={ui.prose}>{job.achievements.map((item) => <li key={item}>{item}</li>)}</ul>
            <ul className={ui.tags} aria-label="Technologies">{job.technologies.map((name) => <li key={name}>{name}</li>)}</ul>
          </div>
        </article>
      ))}
    </>
  );
}
