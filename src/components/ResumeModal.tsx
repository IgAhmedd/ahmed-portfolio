import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  ACHIEVEMENTS_ITEMS,
  CERTIFICATIONS_ITEMS,
  EDUCATION_INFO,
  EXPERIENCE_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div id="print-resume-portal">
      <AnimatePresence>
        {open && (
          <motion.div
            id="resume-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <div
              className="no-print absolute inset-0 bg-black/75 backdrop-blur-xs"
              onClick={onClose}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl"
            >
              {/* Action Toolbar (Hidden when printing) */}
              <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-5 py-3.5">
                <div>
                  <h3
                    id="resume-modal-title"
                    className="font-display text-base font-semibold text-[var(--text-primary)]"
                  >
                    Resume
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">
                    Web view omits phone number.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={PROFILE.resumePdfPath}
                    download="Shaik_Mohammad_Ahmad_Resume.pdf"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] px-3 text-xs font-medium text-[var(--text-primary)] whitespace-nowrap transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download PDF
                  </a>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-[var(--accent-solid)] px-3.5 text-xs font-medium text-[var(--accent-ink)] whitespace-nowrap transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    Print
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close resume modal"
                    className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Printable ATS Resume Sheet (Strictly phone-free) */}
              <div className="overflow-y-auto bg-[var(--bg-muted)] p-4 sm:p-6">
                <article
                  id="resume-print-sheet"
                  className="mx-auto max-w-[780px] rounded-lg border border-black/10 bg-white p-8 text-[#111315] shadow-sm sm:p-10"
                >
                  <header className="border-b border-black/15 pb-4">
                    <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                      {PROFILE.fullName}
                    </h1>
                    <p className="mt-1 text-sm font-medium text-[#059669]">
                      {PROFILE.shortTitle}
                    </p>
                    <p className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#4B5563]">
                      <span>{PROFILE.location}</span>
                      <span>·</span>
                      <span>{PROFILE.email}</span>
                      <span>·</span>
                      <span>github.com/{PROFILE.githubHandle}</span>
                      <span>·</span>
                      <span>{PROFILE.linkedinDisplay}</span>
                    </p>
                  </header>

                  <section className="mt-5">
                    <h2 className="font-display text-xs font-bold tracking-wider text-[#111315] uppercase">
                      Professional Summary
                    </h2>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#374151]">
                      B.Tech student in AI &amp; Data Science with a foundation in SQL, relational
                      databases, Power BI, and Python, plus 6-month web development internship
                      experience at Gao Tek Inc. Eager to learn Microsoft Power Apps, Power
                      Automate, Dataverse, and Fabric and apply them to real business solutions.
                    </p>
                  </section>

                  <section className="mt-5">
                    <h2 className="font-display text-xs font-bold tracking-wider text-[#111315] uppercase">
                      Internship &amp; Practical Experience
                    </h2>
                    <div className="mt-2 space-y-2.5">
                      {EXPERIENCE_ITEMS.slice(0, 2).map((item) => (
                        <div key={item.id}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2 text-[12.5px]">
                            <p className="font-semibold text-[#111315]">
                              {item.role} — {item.organization}
                            </p>
                            <span className="text-[11px] text-[#4B5563] tabular-nums">
                              {item.period}
                            </span>
                          </div>
                          <ul className="mt-1 list-disc pl-4 text-[12px] leading-relaxed text-[#374151]">
                            {item.highlights.map((h) => (
                              <li key={h}>{h}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="mt-5">
                    <h2 className="font-display text-xs font-bold tracking-wider text-[#111315] uppercase">
                      Education
                    </h2>
                    <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2 text-[12.5px]">
                      <p className="font-semibold text-[#111315]">{EDUCATION_INFO.degree}</p>
                      <span className="text-[11px] text-[#4B5563] tabular-nums">
                        Expected {EDUCATION_INFO.expectedGraduation}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#374151]">{EDUCATION_INFO.institution}</p>
                    <p className="text-[12px] text-[#525860]">
                      Relevant Coursework: {EDUCATION_INFO.coursework}
                    </p>
                  </section>

                  <section className="mt-5">
                    <h2 className="font-display text-xs font-bold tracking-wider text-[#111315] uppercase">
                      Technical Skills
                    </h2>
                    <div className="mt-1.5 space-y-1 text-[12px] leading-relaxed text-[#374151]">
                      {SKILL_CATEGORIES.map((category) => (
                        <p key={category.id}>
                          <span className="font-semibold text-[#111315]">{category.title}: </span>
                          {category.items.map((item) => item.name).join(', ')}
                        </p>
                      ))}
                    </div>
                  </section>

                  <section className="mt-5">
                    <h2 className="font-display text-xs font-bold tracking-wider text-[#111315] uppercase">
                      Certifications
                    </h2>
                    <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[12px] text-[#374151]">
                      {CERTIFICATIONS_ITEMS.map((cert) => (
                        <li key={cert.id}>
                          <span className="font-medium text-[#111315]">{cert.title}</span> —{' '}
                          {cert.issuer} ({cert.focus})
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="mt-5">
                    <h2 className="font-display text-xs font-bold tracking-wider text-[#111315] uppercase">
                      Selected Projects
                    </h2>
                    <div className="mt-1.5 space-y-2.5">
                      {PROJECTS.slice(0, 4).map((project) => (
                        <div key={project.id}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="text-[12.5px] font-semibold text-[#111315]">
                              {project.title}
                              {project.label ? ` — ${project.label}` : ''}
                            </h3>
                            <span className="text-[10.5px] text-[#4B5563]">
                              {project.githubUrl.replace('https://', '')}
                            </span>
                          </div>
                          <p className="text-[12px] leading-relaxed text-[#374151]">
                            {project.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="mt-5">
                    <h2 className="font-display text-xs font-bold tracking-wider text-[#111315] uppercase">
                      Achievements &amp; Extracurriculars
                    </h2>
                    <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[12px] text-[#374151]">
                      {ACHIEVEMENTS_ITEMS.map((item) => (
                        <li key={item.id}>{item.description}</li>
                      ))}
                    </ul>
                  </section>
                </article>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body,
  );
}
