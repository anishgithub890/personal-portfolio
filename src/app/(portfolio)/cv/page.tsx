import PrintButton from "@/components/portfolio/PrintButton";
import styles from "@/components/portfolio/cv.module.css";
import { getAllContent } from "@/lib/portfolio-content";
import { formatPeriod, pageMetadata, SITE_URL } from "@/lib/site";
import { SKILL_LABELS } from "@/lib/skill-labels";

const { about, experience, footer, hero, projects, skills } = getAllContent();
const concierge = projects[0];

export const metadata = pageMetadata("CV", about.personalInfo.whoIAm, "/cv");

export default function CvPage() {
  return (
    <article className={styles.cv}>
      <header>
        <div>
          <h1>{hero.name}</h1>
          <p>{hero.title}</p>
          <ul className={styles.contact}>
            <li>{experience.jobs[0].location}</li>
            <li><a href={`mailto:${footer.contact.email}`}>{footer.contact.email}</a></li>
            <li><a href={footer.social.linkedin}>LinkedIn</a></li>
            <li><a href={footer.social.github}>GitHub</a></li>
            <li><a href={SITE_URL}>{SITE_URL.replace("https://", "")}</a></li>
          </ul>
        </div>
        <div className={styles.print}><PrintButton /></div>
      </header>

      <section><h2>Summary</h2><p>{about.personalInfo.whoIAm}</p></section>

      <section>
        <h2>Experience</h2>
        {experience.jobs.map((job) => (
          <div key={job.company} className={styles.job}>
            <h3>{job.company}</h3>
            <p className={styles.meta}>{job.position}, {job.location} <span>{formatPeriod(job.startDate, job.endDate, job.current)}</span></p>
            <ul>{job.achievements.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </section>

      <section>
        <h2>Selected project</h2>
        <h3>{concierge.organization} {concierge.name}</h3>
        <ul>{concierge.bullets.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <section>
        <h2>Skills</h2>
        <dl>
          {Object.entries(skills.categories).map(([category, items]) => (
            <div key={category}><dt>{SKILL_LABELS[category] ?? category}</dt><dd>{items.map(({ name }) => name).join(", ")}</dd></div>
          ))}
        </dl>
      </section>

      <section>
        <h2>Education</h2>
        {about.education.map(({ institution, degree, field }) => (
          <div key={institution} className={styles.job}>
            <h3>{institution}</h3>
            <p className={styles.meta}>{degree} <span>{field.replace(" - ", " – ")}</span></p>
          </div>
        ))}
      </section>
    </article>
  );
}
