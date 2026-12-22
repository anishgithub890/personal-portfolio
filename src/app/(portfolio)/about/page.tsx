import Image from "next/image";
import PageHeader from "@/components/portfolio/PageHeader";
import ui from "@/components/portfolio/ui.module.css";
import { getAboutContent, getHeroContent } from "@/lib/portfolio-content";
import { pageMetadata } from "@/lib/site";

const about = getAboutContent();
const { name } = getHeroContent();

export const metadata = pageMetadata("About", about.personalInfo.whoIAm, "/about");

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About" summary={about.subtitle} />
      <section className={ui.split} aria-label="Background">
        <Image className={ui.portrait} src="/anish-portrait.jpg" alt={`Portrait of ${name}`} width={800} height={1000} sizes="240px" />
        <div className={ui.bio}>
          <p>{about.personalInfo.whoIAm}</p>
          <p>{about.personalInfo.journey}</p>
          <p>{about.personalInfo.personal}</p>
          <dl className={ui.stats}>
            {about.stats.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className={ui.split} aria-labelledby="focus-title">
        <h2 id="focus-title">What I work on</h2>
        <dl className={ui.definitions}>
          {Object.values(about.services).map(({ title, technologies }) => <div key={title}><dt>{title}</dt><dd>{technologies}</dd></div>)}
        </dl>
      </section>
      <section className={ui.split} aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <dl className={ui.definitions}>
          {about.education.map(({ institution, degree, field }) => <div key={institution}><dt>{institution}</dt><dd>{degree}<br />{field.replace(" - ", " – ")}</dd></div>)}
        </dl>
      </section>
    </>
  );
}
