import Image from "next/image";
import {
  ArrowRight,
  Code2,
  Cpu,
  Database,
  Mail,
  ServerCog,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { CountUp, HoverLift, Reveal, SkillMeter } from "@/components/MotionPrimitives";
import { getAllContent, getAboutContent, getExperienceContent, getHeroContent, getSkillsContent } from "@/lib/portfolio-content";

const monthYear = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatDuration(startDate: string, endDate: string, current: boolean) {
  const formatDate = (date: string) =>
    date.length === 7 ? monthYear.format(new Date(date)) : date;

  return `${formatDate(startDate)} - ${current ? "Present" : formatDate(endDate)}`;
}

function formatCategoryLabel(category: string) {
  const labels: Record<string, string> = {
    aiIot: "AI & IoT",
    devops: "DevOps",
  };

  return labels[category] ?? category.replace(/([a-z])([A-Z])/g, "$1 $2");
}

export default function Home() {
  const hero = getHeroContent();
  const about = getAboutContent();
  const skills = getSkillsContent();
  const experience = getExperienceContent();

  const featuredExperience = experience.jobs.slice(0, 4);
  const serviceCards = Object.values(about.services);
  const capabilityIcons = [Code2, ServerCog, Database, Cpu];

  return (
    <div className="relative overflow-x-hidden">
      <div aria-hidden="true" className="portfolio-splash pointer-events-none fixed inset-0 z-[80] hidden place-items-center bg-background motion-safe:grid">
        <div className="grid justify-items-center gap-4">
          {/* <span className="grid h-16 w-16 place-items-center rounded-full border border-primary/50 bg-primary/10 text-2xl font-semibold text-primary">
            {hero.name[0]}
          </span> */}
          <p className="font-[Georgia,serif] text-[32px] font-bold italic leading-none text-foreground">Anish</p>
          <div className="h-px w-24 overflow-hidden bg-white/15">
            <div className="portfolio-splash-line h-full bg-primary" />
          </div>
        </div>
      </div>
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(115deg,rgba(47,224,177,0.08),transparent_24%,rgba(255,255,255,0.04)_58%,transparent_76%)] [mask-image:linear-gradient(to_bottom,transparent,black_240px)]" />
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-14 max-[359px]:pt-12 sm:px-6 md:px-8 md:pb-16 lg:pt-12">
        <section id="home" className="hero-shell relative overflow-hidden max-[359px]:py-4 lg:flex lg:min-h-[calc(100svh-3rem)] lg:flex-col">
          <div className="relative grid gap-6 max-[359px]:gap-4 sm:gap-8 lg:my-auto lg:grid-cols-[1.35fr_1fr] lg:items-center xl:gap-12">
            <div>
              <p className="section-kicker mb-5 max-[359px]:mb-3 max-[359px]:text-[10px] max-[359px]:tracking-[0.03em]">
                Independent thinking. End-to-end engineering.
              </p>

              <h1 className="text-balance text-4xl font-semibold leading-none text-white sm:text-6xl lg:text-5xl xl:text-7xl">
                {hero.name}
                <span className="mt-4 block text-xl font-normal leading-tight text-white/75 sm:text-2xl xl:text-3xl">
                  {hero.title}
                </span>
              </h1>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground max-[359px]:hidden sm:text-lg">
                {hero.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2 max-[359px]:mt-4 sm:gap-3">
                <Button asChild size="lg" className="rounded-full px-5">
                  <a href="#projects">
                    View Work
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full px-5">
                  <a href="#contact">Get In Touch</a>
                </Button>
              </div>

              <dl className="mt-6 grid max-w-md grid-cols-[1.5fr_1fr] gap-3 max-[359px]:mt-4">
                {about.stats.slice(0, 2).map((stat) => (
                  <div key={stat.label} className="metric-card flex flex-col">
                    <dt className="text-sm leading-snug text-muted-foreground">{stat.label}</dt>
                    <dd className="-order-1 mb-1 text-3xl font-semibold tabular-nums text-white">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="w-full min-w-0 max-w-lg lg:max-w-md lg:justify-self-end">
              <div className="mb-3 flex items-start gap-3 px-1 max-[359px]:mb-2">
                <span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-primary shadow-[0_0_18px_rgba(47,224,177,0.9)]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-white">Currently building</p>
                  <p className="text-xs text-muted-foreground">
                    CASABOT - AI HOME, privacy-first automation, and intelligent workflows
                  </p>
                </div>
              </div>
              <article className="grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-3 rounded-[26px] border border-white/10 bg-white/[0.03] p-3 max-[359px]:grid-cols-1 max-[359px]:gap-y-1 max-[359px]:py-2 sm:gap-4 sm:p-4 lg:grid-cols-1">
                <div className="relative h-24 w-20 overflow-hidden rounded-xl max-[359px]:hidden sm:h-32 sm:w-28 lg:h-64 lg:w-full">
                  <Image
                    src="/thumbnail_profile.png"
                    alt="Anish Mahato portrait"
                    fill
                    priority
                    className="object-cover object-[center_53%]"
                    sizes="(min-width: 1024px) 416px, (min-width: 640px) 112px, 80px"
                  />
                </div>
                <div className="min-w-0 lg:px-1 lg:pb-1">
                  <p className="text-xl font-semibold tabular-nums text-primary sm:text-2xl" aria-label="From 3.7 seconds to about 0.6 seconds">
                    3.7s → ~0.6s
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    Peak guest acknowledgement time for the hotel concierge in a 2,000-request simulation.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <Reveal id="experience" className="section-card mt-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker">Experience</p>
              <h2 className="section-title mt-4">{experience.title}</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-muted-foreground">
              {experience.subtitle}
            </p>
          </div>

          <div className="mt-8 space-y-5">
            {featuredExperience.map((job, index) => (
              <HoverLift
                key={`${job.company}-${job.position}-${index}`}
                className="experience-card"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-xl font-semibold text-white">
                        {job.position}
                      </h3>
                      {job.current && (
                        <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-white/82">{job.company}</p>
                    <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
                      <span className="pill">{job.location}</span>
                      <span className="pill">
                        {formatDuration(
                          job.startDate,
                          job.endDate,
                          job.current,
                        )}
                      </span>
                    </div>
                  </div>
                  <div className="max-w-sm text-sm leading-7 text-muted-foreground">
                    {job.description}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {job.technologies.slice(0, 8).map((tech) => (
                    <span key={tech} className="pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {job.achievements.map((achievement, achievementIndex) => (
                      <div
                        key={achievementIndex}
                        className="rounded-2xl border border-white/8 bg-white/[0.02] px-4 py-3 text-sm leading-7 text-muted-foreground"
                      >
                        {achievement}
                      </div>
                    ))}
                </div>
              </HoverLift>
            ))}
          </div>
        </Reveal>

        <Reveal id="projects" className="section-card mt-8">
          <p className="section-kicker">Selected Work</p>
          <h2 className="section-title mt-4">Products and public engineering projects</h2>
          <div className="mt-10 divide-y divide-white/10">
            {getAllContent().projects.map((project, index) => (
              <article key={project.name} className="grid min-w-0 gap-5 py-8 lg:grid-cols-[3rem_1fr_1.2fr]">
                <span className="font-mono text-sm text-primary">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="max-w-sm text-xl font-medium tracking-tight text-white">{project.name}</h3>
                <div>
                {project.description && <p className="mt-3 text-sm leading-7 text-muted-foreground">{project.description}</p>}
                {project.bullets.length > 0 && <ul className="mt-3 list-disc space-y-2 pl-4 text-sm leading-7 text-muted-foreground">{project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-white"
                  >
                    View on GitHub
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal id="skills" className="section-card mt-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker">Capabilities</p>
              <h2 className="section-title mt-4">{skills.title}</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-muted-foreground">
              {skills.subtitle}
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
            {Object.entries(skills.categories).map(([category, items]) => (
              <HoverLift key={category} className="skill-card">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="text-lg font-semibold capitalize text-white">
                    {formatCategoryLabel(category)}
                  </h3>
                  <span className="font-[var(--font-ibm-plex-mono)] text-xs uppercase tracking-[0.24em] text-primary/80">
                    {items.length} tools
                  </span>
                </div>
                <div className="space-y-4">
                  {items.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                        <span className="text-white">{skill.name}</span>
                        <CountUp
                          value={skill.proficiency}
                          suffix="%"
                          className="text-muted-foreground"
                        />
                      </div>
                      <div className="h-2 rounded-full bg-white/8">
                        <SkillMeter value={skill.proficiency} />
                      </div>
                    </div>
                  ))}
                </div>
              </HoverLift>
            ))}
          </div>

          <div className="mt-8 rounded-[26px] border border-white/10 bg-black/20 p-5">
            <p className="text-sm uppercase tracking-[0.22em] text-muted-foreground">
              Additional Tools
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {skills.otherSkills.map((skill) => (
                <span key={skill} className="pill text-white/80">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <section
          id="about"
          className="mt-8 grid gap-8 xl:grid-cols-[1.05fr_0.95fr]"
        >
          <Reveal className="section-card">
            <p className="section-kicker">About</p>
            <h2 className="section-title mt-4">{about.title}</h2>
            <div className="mt-6 space-y-5 text-base leading-8 text-muted-foreground">
              <p>{about.personalInfo.whoIAm}</p>
              <p>{about.personalInfo.journey}</p>
              <p>{about.personalInfo.personal}</p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="section-card">
            <p className="section-kicker">What I Do</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {serviceCards.map((service, index) => {
                const Icon = capabilityIcons[index % capabilityIcons.length];
                return (
                  <HoverLift key={service.title} className="feature-card">
                    <Icon className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {service.technologies}
                    </p>
                  </HoverLift>
                );
              })}
            </div>
            <div className="mt-6 rounded-[24px] border border-white/10 bg-black/25 p-5">
              <p className="text-sm uppercase tracking-[0.22em] text-muted-foreground">
                Education
              </p>
              <div className="mt-4 space-y-4">
                {about.education.map((item) => (
                  <div
                    key={`${item.degree}-${item.institution}`}
                    className="rounded-2xl border border-white/8 bg-white/[0.02] p-4"
                  >
                    <p className="font-medium text-white">{item.degree}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {item.institution}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {item.field}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <Reveal className="section-card mt-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="section-kicker">Operating Principles</p>
              <h2 className="section-title mt-4">
                How I build products that hold up in production.
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 lg:max-w-3xl">
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4">
                <p className="text-sm font-medium text-white">
                  Product clarity
                </p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  Ship interfaces that make complex workflows easier to
                  understand, operate, and trust.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4">
                <p className="text-sm font-medium text-white">
                  Reliable systems
                </p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  Design APIs, data flows, and deployments with security,
                  observability, and recovery in mind.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4">
                <p className="text-sm font-medium text-white">Calm execution</p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  Move across frontend, backend, cloud, QA, and product UX
                  without losing delivery focus.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <section id="contact" className="mt-8">
          <Contact />
        </section>

        <Reveal className="mt-8">
          <div className="section-card flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="section-kicker">Engineering Partnership</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">
                From complex requirements to systems people depend on.
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
                I take ownership across product interfaces, AI services, and
                cloud infrastructure, connecting architecture decisions to
                tested releases and production operations. Let’s build software
                that earns trust in everyday use.
              </p>
            </div>
            <Button asChild size="lg" className="rounded-full px-7">
              <a href="mailto:anishgithub890@gmail.com">
                <Mail className="h-4 w-4" />
                Start a Conversation
              </a>
            </Button>
          </div>
        </Reveal>
      </div>

      <Footer />
    </div>
  );
}
