import { ArrowUpRight } from 'lucide-react';
import {
  ABOUT_FACTS,
  ABOUT_PARAGRAPHS,
  ACHIEVEMENTS_ITEMS,
  CERTIFICATIONS_ITEMS,
  EDUCATION_INFO,
  EXPERIENCE_ITEMS,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[var(--border-hairline)] py-18 sm:py-22"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display border-b border-[var(--border-hairline)] pb-5 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            <span className="mr-2.5 font-mono text-sm font-normal text-[var(--accent)] tabular-nums">
              01.
            </span>
            About
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal delay={0.05} className="space-y-4 text-[15px] leading-[1.75] text-[var(--text-secondary)] lg:col-span-7">
            {ABOUT_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 lg:self-start">
            <dl className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {ABOUT_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-4 py-3.5"
                >
                  <dt className="text-xs font-medium text-[var(--text-muted)]">
                    {fact.label}
                  </dt>
                  <dd className="text-right text-sm font-medium text-[var(--text-primary)] tabular-nums">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

interface CredentialsSectionsProps {
  onOpenResume: () => void;
}

export function CredentialsSections({ onOpenResume }: CredentialsSectionsProps) {
  return (
    <>
      {/* Experience */}
      <section
        id="experience"
        className="border-b border-[var(--border-hairline)] py-18 sm:py-22"
      >
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                <span className="mr-2.5 font-mono text-sm font-normal text-[var(--accent)] tabular-nums">
                  04.
                </span>
                Experience
              </h2>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] transition-opacity hover:opacity-75"
              >
                Open Resume
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="divide-y divide-[var(--border-hairline)]">
            {EXPERIENCE_ITEMS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <article className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-4">
                    <p className="text-sm font-medium text-[var(--text-primary)] tabular-nums">
                      {item.period}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      {item.type}
                    </p>
                  </div>

                  <div className="md:col-span-8">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[var(--accent)]">
                      {item.organization}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.summary}
                    </p>
                    <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-[var(--text-secondary)]">
                      {item.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                    {item.linkUrl && item.linkLabel && (
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] transition-opacity hover:opacity-75"
                      >
                        {item.linkLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section
        id="education"
        className="border-b border-[var(--border-hairline)] py-18 sm:py-22"
      >
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display border-b border-[var(--border-hairline)] pb-5 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              <span className="mr-2.5 font-mono text-sm font-normal text-[var(--accent)] tabular-nums">
                05.
              </span>
              Education
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-4">
                <p className="text-sm font-medium text-[var(--text-primary)] tabular-nums">
                  Expected {EDUCATION_INFO.expectedGraduation}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  {EDUCATION_INFO.status}
                </p>
              </div>

              <div className="md:col-span-8">
                <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {EDUCATION_INFO.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                  {EDUCATION_INFO.institution}
                </p>
                <p className="mt-0.5 text-sm text-[var(--text-muted)]">
                  {EDUCATION_INFO.location}
                </p>
                <p className="mt-3 text-sm text-[var(--text-secondary)]">
                  <span className="font-medium text-[var(--text-primary)]">
                    Relevant Coursework:{' '}
                  </span>
                  {EDUCATION_INFO.coursework}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Certifications */}
      <section
        id="certifications"
        className="border-b border-[var(--border-hairline)] py-18 sm:py-22"
      >
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display border-b border-[var(--border-hairline)] pb-5 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              <span className="mr-2.5 font-mono text-sm font-normal text-[var(--accent)] tabular-nums">
                06.
              </span>
              Certifications
            </h2>
          </Reveal>

          <ul className="divide-y divide-[var(--border-hairline)]">
            {CERTIFICATIONS_ITEMS.map((cert, idx) => (
              <Reveal key={cert.id} delay={idx * 0.04}>
                <li className="flex flex-col justify-between gap-1.5 py-4.5 transition-colors duration-200 hover:bg-[var(--bg-row-hover)] sm:-mx-2 sm:flex-row sm:items-baseline sm:gap-6 sm:rounded-md sm:px-2">
                  <div className="min-w-0">
                    <p className="text-[15px] font-medium text-[var(--text-primary)]">
                      {cert.title}
                    </p>
                    <p className="mt-0.5 text-sm text-[var(--text-muted)]">
                      {cert.focus}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-[var(--accent)] whitespace-nowrap">
                    {cert.issuer}
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Achievements & Extracurriculars */}
      <section
        id="achievements"
        className="border-b border-[var(--border-hairline)] py-18 sm:py-22"
      >
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display border-b border-[var(--border-hairline)] pb-5 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              <span className="mr-2.5 font-mono text-sm font-normal text-[var(--accent)] tabular-nums">
                07.
              </span>
              Achievements &amp; Extracurriculars
            </h2>
          </Reveal>

          <ul className="divide-y divide-[var(--border-hairline)]">
            {ACHIEVEMENTS_ITEMS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.04}>
                <li className="grid grid-cols-1 gap-2 py-5 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-4">
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      {item.context}
                    </span>
                  </div>
                  <div className="md:col-span-8">
                    <p className="text-[15px] font-medium text-[var(--text-primary)]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
