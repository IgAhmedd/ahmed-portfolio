import { motion } from 'framer-motion';
import { ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') {
      setIsFlipped(true);
    }
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') {
      setIsFlipped(false);
    }
  };

  const handleToggleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleToggleFlip();
    }
  };

  const handleTap = (event: React.PointerEvent<HTMLDivElement>) => {
    // On touch/pen devices, toggle flip on tap. Mouse hover handles desktop automatically.
    if (event.pointerType !== 'mouse') {
      handleToggleFlip();
    }
  };

  return (
    <section
      id="home"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto max-w-[1160px] px-5 py-16 sm:px-8 sm:py-22 lg:py-28">
        <div className="flex flex-col-reverse items-start gap-10 md:flex-row md:items-center md:justify-between md:gap-12 lg:gap-16">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 flex-1"
          >
            <p className="text-sm font-medium text-[var(--accent)]">
              {PROFILE.title}
            </p>

            <h1
              className="font-display mt-3 text-[clamp(2.1rem,4.2vw,3.45rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]"
              style={{ textWrap: 'balance' }}
            >
              {PROFILE.fullName}
            </h1>

            <p className="font-display mt-3 max-w-xl text-lg font-medium leading-snug text-[var(--text-secondary)] sm:text-xl">
              {PROFILE.headline}
            </p>

            <p className="mt-5 max-w-[56ch] text-[15px] leading-[1.7] text-[var(--text-muted)]">
              {PROFILE.intro}
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[var(--accent-solid)] px-4.5 py-2 text-sm font-medium text-[var(--accent-ink)] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] active:translate-y-0"
              >
                View My Projects
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4.5 py-2 text-sm font-medium text-[var(--text-primary)] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)] active:translate-y-0"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Resume
              </button>

              <a
                href="#contact"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium text-[var(--text-secondary)] whitespace-nowrap transition-colors duration-200 hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
              >
                Contact Me
              </a>
            </div>

            {/* Quiet Links Row */}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-[var(--border-hairline)] pt-5 text-[13px]">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                github.com/{PROFILE.githubHandle}
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {PROFILE.email}
              </a>
            </div>
          </motion.div>

          {/* Right Hover-to-Flip (Desktop) / Tap-to-Flip (Mobile) Portrait Box */}
          <motion.figure
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[260px] shrink-0 sm:max-w-[290px] md:w-[270px] lg:w-[320px]"
          >
            <div style={{ perspective: '1200px' }}>
              <div
                role="button"
                tabIndex={0}
                onPointerEnter={handlePointerEnter}
                onPointerLeave={handlePointerLeave}
                onPointerUp={handleTap}
                onKeyDown={handleKeyDown}
                aria-pressed={isFlipped}
                aria-label={`${PROFILE.fullName} portrait card`}
                className="group block w-full cursor-pointer rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="card-surface relative w-full rounded-lg p-2.5 transition-shadow duration-300 group-hover:shadow-md"
                >
                  {/* Front Side: Portrait Photo */}
                  <div
                    style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                    className="w-full"
                  >
                    <div className="aspect-square w-full overflow-hidden rounded-[6px] bg-[#1B1917]">
                      <img
                        src={PROFILE.portraitPath}
                        alt={`Portrait of ${PROFILE.fullName}`}
                        className="h-full w-full object-cover object-[50%_68%]"
                      />
                    </div>
                  </div>

                  {/* Back Side: Quick Profile Summary */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                    className="absolute inset-2.5 flex flex-col justify-between overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-muted)] p-5"
                  >
                    <div>
                      <p className="font-mono text-[11px] font-medium text-[var(--accent)]">
                        {PROFILE.monogram}
                      </p>
                      <p className="font-display mt-2 text-lg font-semibold leading-snug text-[var(--text-primary)]">
                        {PROFILE.fullName}
                      </p>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        {PROFILE.degree}
                      </p>
                    </div>

                    <dl className="space-y-2 border-t border-[var(--border-hairline)] pt-3.5 text-xs">
                      <div className="flex justify-between gap-2">
                        <dt className="text-[var(--text-muted)]">College</dt>
                        <dd className="text-right font-medium text-[var(--text-primary)]">
                          St. Mary&apos;s, Hyd
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-[var(--text-muted)]">Internship</dt>
                        <dd className="text-right font-medium text-[var(--text-primary)]">
                          Gao Tek Inc (6 mos)
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-[var(--text-muted)]">Graduation</dt>
                        <dd className="font-mono font-medium text-[var(--text-primary)] tabular-nums">
                          {PROFILE.expectedGraduation}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-[var(--text-muted)]">Base</dt>
                        <dd className="font-medium text-[var(--text-primary)]">
                          {PROFILE.shortLocation}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </motion.div>
              </div>
            </div>

            <figcaption className="mt-2.5 flex items-center justify-between gap-2 px-1 text-xs text-[var(--text-muted)]">
              <span className="truncate font-medium text-[var(--text-primary)]">
                {PROFILE.shortLocation}
              </span>
              <span className="shrink-0 font-mono text-[11px] tabular-nums">
                B.Tech ’{PROFILE.expectedGraduation.slice(-2)}
              </span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
