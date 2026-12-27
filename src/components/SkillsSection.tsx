import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { TechIcon } from './TechIcon';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-[var(--border-hairline)] py-18 sm:py-22"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display border-b border-[var(--border-hairline)] pb-5 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            <span className="mr-2.5 font-mono text-sm font-normal text-[var(--accent)] tabular-nums">
              02.
            </span>
            Skills
          </h2>
        </Reveal>

        <dl className="divide-y divide-[var(--border-hairline)]">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 0.04}>
              <div className="grid grid-cols-1 gap-3 py-5 md:grid-cols-12 md:items-center md:gap-8">
                <dt className="font-display text-sm font-semibold text-[var(--text-primary)] md:col-span-4">
                  {category.title}
                </dt>
                <dd className="flex flex-wrap items-center gap-x-6 gap-y-2.5 md:col-span-8">
                  {category.items.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)]"
                    >
                      <TechIcon
                        iconKey={skill.iconKey}
                        className="h-4 w-4 shrink-0 text-[var(--accent)]"
                      />
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
