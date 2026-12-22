import PageHeader from "@/components/portfolio/PageHeader";
import ui from "@/components/portfolio/ui.module.css";
import { getSkillsContent } from "@/lib/portfolio-content";
import { pageMetadata } from "@/lib/site";
import { SKILL_LABELS } from "@/lib/skill-labels";

const EARLIER_PREFIX = "Earlier: ";
const skills = getSkillsContent();

export const metadata = pageMetadata("Stack", skills.subtitle, "/stack");

const rows = [
  ...Object.entries(skills.categories).map(([category, items]) => ({
    title: SKILL_LABELS[category] ?? category,
    items: items.map(({ name }) => name),
  })),
  { title: "Integrations and practices", items: skills.otherSkills.filter((name) => !name.startsWith(EARLIER_PREFIX)) },
  {
    title: "Used earlier",
    items: skills.otherSkills.filter((name) => name.startsWith(EARLIER_PREFIX)).map((name) => name.slice(EARLIER_PREFIX.length)),
  },
];

export default function StackPage() {
  return (
    <>
      <PageHeader title="Stack" summary={skills.subtitle} />
      {rows.map(({ title, items }) => (
        <section key={title} className={ui.split}>
          <h2>{title}</h2>
          <ul className={ui.tags}>{items.map((name) => <li key={name}>{name}</li>)}</ul>
        </section>
      ))}
    </>
  );
}
