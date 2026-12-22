import styles from "./portfolio/legal.module.css";

interface LegalPageProps {
  title: string;
  updated: string;
  introduction: string;
  sections: Array<{ title: string; text: string }>;
}

export default function LegalPage({ title, updated, introduction, sections }: LegalPageProps) {
  return (
    <article className={styles.document}>
      <h1>{title}</h1>
      <p className={styles.updated}>Last updated: {updated}</p>
      <p className={styles.introduction}>{introduction}</p>
      {sections.map((section, index) => (
        <section key={section.title}>
          <h2>{index + 1}. {section.title.replace(/^\d+\.\s*/, "")}</h2>
          <p>{section.text}</p>
        </section>
      ))}
    </article>
  );
}
