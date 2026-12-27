import { AnimatePresence, motion } from 'framer-motion';
import { Check, ExternalLink, Github, X } from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="absolute inset-0 bg-black/65 backdrop-blur-xs"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] px-6 py-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span className="font-mono text-[var(--accent)] tabular-nums">
                    {project.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                  {project.label && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[var(--accent)]">{project.label}</span>
                    </>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display mt-1.5 text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl"
                >
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                    {project.subtitle}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body (Clean Details, No Image) */}
            <div className="space-y-6 overflow-y-auto p-6">
              <div>
                <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                  Overview
                </h4>
                <p className="mt-2 text-[14.5px] leading-[1.7] text-[var(--text-secondary)]">
                  {project.description}
                </p>
              </div>

              {project.features && project.features.length > 0 && (
                <div>
                  <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    Key Features
                  </h4>
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[13.5px] text-[var(--text-secondary)]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.technologies && project.technologies.length > 0 && (
                <div>
                  <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    Technologies
                  </h4>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                    {project.technologies.join(' · ')}
                  </p>
                </div>
              )}

              {project.note && (
                <p className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-muted)] p-4 text-[13px] leading-relaxed text-[var(--text-muted)]">
                  {project.note}
                </p>
              )}
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[var(--border-hairline)] px-6 py-4">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[38px] rounded-md px-3.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
              >
                Close
              </button>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                View on GitHub
              </a>

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[var(--accent-solid)] px-4 text-xs font-medium text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Open Live Demo
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
