import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { ErrorBoundary } from "@/components/providers/error-boundary";
import { ContactForm } from "@/components/resume/contact-form";
import { GithubPresence } from "@/components/resume/github-presence";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { formatBirthDate, getAge, pluralYears } from "@/lib/age";
import { cn } from "@/lib/cn";
import {
  about,
  career,
  careerSummary,
  contacts,
  education,
  experience,
  languages,
  profile,
  projects,
  skills,
} from "@/lib/resume";
import type { GithubProfile } from "@/lib/types";

type ResumeViewProps = {
  githubProfile: GithubProfile | null;
};

const groupTitle = "text-[0.92rem] font-bold uppercase tracking-wide";

export function ResumeView({ githubProfile }: ResumeViewProps) {
  const age = getAge(profile.birthDate);

  return (
    <main className="mx-auto my-10 w-[min(1080px,calc(100%-2.5rem))] border border-line bg-paper px-6 py-8 sm:px-10 sm:py-12 md:my-14">
      <Reveal>
        <header className="mb-10 grid items-end gap-x-14 gap-y-6 border-b border-line pb-8 md:grid-cols-[17.5rem_minmax(0,1fr)]">
          <Image
            src="/photo.jpg"
            alt={`${profile.name[0]} ${profile.name[1]}`}
            width={640}
            height={640}
            priority
            sizes="(min-width: 768px) 13rem, 7rem"
            className="aspect-square w-28 object-cover md:w-52"
          />
          <div>
            <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.28em] md:text-right">
              {profile.role}
            </p>
            <h1 className="font-display text-[clamp(2.8rem,8vw,4.6rem)] font-medium uppercase leading-[0.95] tracking-[-0.03em]">
              {profile.name[0]}
              <br />
              {profile.name[1]}
            </h1>
            <p className="mt-5 font-semibold">{profile.stack}</p>
            <p className="mt-1 text-[0.86rem] text-muted">
              {profile.location} · Дата рождения: {formatBirthDate(profile.birthDate)} ({age}{" "}
              {pluralYears(age)})
            </p>
          </div>
        </header>
      </Reveal>

      <div className="grid gap-x-14 md:grid-cols-[17.5rem_minmax(0,1fr)]">
        <aside>
          <Reveal>
            <Section id="about" title="О себе" className="mt-0">
              <p>
                <RichText text={about} />
              </p>
            </Section>
          </Reveal>

          <Reveal delay={0.06}>
            <Section id="contacts" title="Контакты">
              <ul className="grid gap-2">
                {contacts.map((contact) => (
                  <li key={contact.kind} className="grid grid-cols-[1.6rem_1fr] items-baseline gap-2">
                    <span className="text-[0.72rem] font-bold tracking-wider" aria-hidden>
                      {contact.label}
                    </span>
                    <TextLink
                      href={contact.href}
                      external={contact.kind === "telegram"}
                      className="break-all"
                    >
                      {contact.value}
                    </TextLink>
                  </li>
                ))}
              </ul>
              <ErrorBoundary>
                <GithubPresence initialProfile={githubProfile} />
              </ErrorBoundary>
            </Section>
          </Reveal>

          <Reveal delay={0.1}>
            <Section id="skills" title="Навыки">
              <dl className="grid gap-4">
                {skills.map((group) => (
                  <div key={group.title}>
                    <dt className={cn("mb-1", groupTitle)}>{group.title}</dt>
                    <dd className="text-muted">{group.items}</dd>
                  </div>
                ))}
              </dl>
            </Section>
          </Reveal>

          <Reveal delay={0.14}>
            <Section id="education" title="Образование">
              <h3 className={cn("mb-1", groupTitle)}>{education.title}</h3>
              <p className="text-muted">{education.text}</p>
            </Section>
          </Reveal>

          <Reveal delay={0.18}>
            <Section
              id="languages"
              title="Языки"
              className="mb-10 border-b border-line pb-10 md:mb-0 md:border-b-0 md:pb-0"
            >
              <ul className="grid gap-1">
                {languages.map((language) => (
                  <li key={language.title}>
                    <span className="font-semibold">{language.title}</span>
                    <span className="text-muted"> — {language.text}</span>
                  </li>
                ))}
              </ul>
            </Section>
          </Reveal>
        </aside>

        <div>
          <Reveal>
            <Section id="career" title="Карьерный рост" meta={careerSummary} className="mt-0">
              <ol className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
                {career.map((step, index) => {
                  const current = index === career.length - 1;

                  return (
                    <li
                      key={step.level}
                      aria-current={current ? "step" : undefined}
                      className={cn("p-4", current ? "bg-ink text-paper" : "bg-paper")}
                    >
                      <p
                        className={cn(
                          "text-[0.72rem] font-semibold tracking-wider",
                          current ? "text-paper/60" : "text-muted",
                        )}
                      >
                        {step.year}
                      </p>
                      <p className="mt-6 font-display text-[1.35rem] font-medium uppercase leading-none tracking-[-0.02em]">
                        {step.level}
                      </p>
                      <p className="mt-2 text-[0.8rem] font-bold">{step.role}</p>
                      <p className={cn("text-[0.8rem]", current ? "text-paper/60" : "text-muted")}>
                        {step.companies}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </Section>
          </Reveal>

          <Reveal>
            <Section id="experience" title="Опыт работы">
              <div className="grid">
                {experience.map((job, index) => (
                  <article
                    key={`${job.title}-${job.employments[0]?.details.join()}`}
                    className={index === 0 ? undefined : "mt-7 border-t border-line pt-7"}
                  >
                    <h3 className={cn("mb-1.5", groupTitle)}>{job.title}</h3>
                    <ul className="grid gap-0.5 text-[0.86rem] text-muted">
                      {job.employments.map((employment) => (
                        <li key={`${employment.company}-${employment.details.join()}`}>
                          <span className="font-semibold text-ink">{employment.company}</span>
                          {employment.link ? (
                            <>
                              {" ("}
                              <TextLink href={employment.link.href} external>
                                {employment.link.host}
                              </TextLink>
                              {")"}
                            </>
                          ) : null}
                          {` · ${employment.details.join(" · ")}`}
                        </li>
                      ))}
                    </ul>
                    <BulletList title="Задачи" items={job.tasks} marker="dash" />
                    <BulletList title="Достижения" items={job.achievements} marker="diamond" />
                  </article>
                ))}
              </div>
            </Section>
          </Reveal>

          <Reveal>
            <Section id="projects" title="Проекты">
              <dl className="border-t border-line">
                {projects.map((project) => (
                  <div
                    key={project.href}
                    className="grid gap-x-6 gap-y-0.5 border-b border-line py-3 sm:grid-cols-[9rem_minmax(0,1fr)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:translate-x-1"
                  >
                    <dt className="font-bold">{project.name}</dt>
                    <dd>
                      {project.description} ·{" "}
                      <TextLink href={project.href} external className="text-muted">
                        {project.host}
                      </TextLink>
                    </dd>
                  </div>
                ))}
              </dl>
            </Section>
          </Reveal>

          <Reveal>
            <Section id="contact" title="Написать" className="print:hidden">
              <ContactForm />
            </Section>
          </Reveal>
        </div>
      </div>
    </main>
  );
}

const markers = {
  dash: "before:top-[0.7em] before:h-px before:w-1.5",
  diamond: "before:top-[0.6em] before:size-[0.3rem] before:rotate-45",
} as const;

type BulletListProps = {
  title: string;
  items: string[];
  marker: keyof typeof markers;
};

function BulletList({ title, items, marker }: BulletListProps) {
  return (
    <div className="mt-4">
      <h4 className="mb-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-muted">
        {title}
      </h4>
      <ul className="grid gap-2">
        {items.map((item) => (
          <li
            key={item}
            className={cn("relative pl-4 before:absolute before:left-0 before:bg-ink", markers[marker])}
          >
            <RichText text={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}
