import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Info } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

type ProjectFilter =
  | 'All'
  | 'Full Stack & AI'
  | 'Healthcare'
  | 'Computer Vision'
  | 'Web & Frontend';

const FILTER_OPTIONS: ProjectFilter[] = [
  'All',
  'Full Stack & AI',
  'Healthcare',
  'Computer Vision',
  'Web & Frontend',
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  const flagshipProject = useMemo(
    () => PROJECTS.find((p) => p.flagship) ?? null,
    [],
  );

  const showFlagship =
    flagshipProject &&
    (activeFilter === 'All' || flagshipProject.filterGroup === activeFilter);

  const gridProjects = useMemo(() => {
    const nonFlagship = PROJECTS.filter((p) => !p.flagship);
    if (activeFilter === 'All') return nonFlagship;
    return nonFlagship.filter((p) => p.filterGroup === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="border-b border-[var(--border-hairline)] py-18 sm:py-22"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                <span className="mr-2.5 font-mono text-sm font-normal text-[var(--accent)] tabular-nums">
                  03.
                </span>
                Projects
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)]">
                Six repositories spanning full-stack apps, computer vision, healthcare concepts, and
                frontend layouts.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-muted)] p-1"
            >
              {FILTER_OPTIONS.map((option) => {
                const active = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(option)}
                    className={`relative min-h-[34px] rounded-[5px] px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="projects-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-[5px] bg-[var(--bg-surface)] shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{option}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Flagship Project — Clean Typographic Feature (No Image) */}
        <AnimatePresence mode="wait">
          {showFlagship && flagshipProject && (
            <motion.article
              key="flagship-card"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="card-surface mt-10 rounded-lg p-6 transition-colors duration-200 hover:border-[var(--border-strong)] sm:p-8"
            >
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                    <span className="font-mono font-medium text-[var(--accent)] tabular-nums">
                      {flagshipProject.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[var(--accent)]">
                      {flagshipProject.label}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{flagshipProject.category}</span>
                  </div>

                  <h3 className="font-display mt-3 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-[28px]">
                    {flagshipProject.title}
                  </h3>
                  {flagshipProject.subtitle && (
                    <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                      {flagshipProject.subtitle}
                    </p>
                  )}

                  <p className="mt-4 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
                    {flagshipProject.description}
                  </p>

                  {flagshipProject.technologies && (
                    <p className="mt-5 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                      {flagshipProject.technologies.join(' · ')}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2.5 lg:flex-col lg:items-stretch">
                  {flagshipProject.liveDemoUrl && (
                    <a
                      href={flagshipProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md bg-[var(--accent-solid)] px-4 text-xs font-medium text-[var(--accent-ink)] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)]"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  <a
                    href={flagshipProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 text-xs font-medium text-[var(--text-primary)] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    GitHub
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectProject(flagshipProject)}
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md px-3 text-xs font-medium text-[var(--text-muted)] whitespace-nowrap transition-colors hover:text-[var(--text-primary)]"
                  >
                    <Info className="h-3.5 w-3.5" aria-hidden="true" />
                    Key Features
                  </button>
                </div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>

        {/* Remaining 5 Projects — Simple Clean Grid (No Images) */}
        {gridProjects.length > 0 && (
          <motion.div
            layout
            className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {gridProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="card-surface flex flex-col rounded-lg p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                >
                  <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                    <span className="font-mono text-[var(--accent)] tabular-nums">
                      {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{project.category}</span>
                  </div>

                  <h3 className="font-display mt-3 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>

                  {project.technologies && project.technologies.length > 0 && (
                    <p className="mt-4 font-mono text-[11.5px] leading-relaxed text-[var(--text-muted)]">
                      {project.technologies.join(' · ')}
                    </p>
                  )}

                  <div className="mt-auto pt-5">
                    <div className="flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-3.5">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        GitHub
                      </a>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                      >
                        Details
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
