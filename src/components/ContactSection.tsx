import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const temp = document.createElement('input');
      temp.value = PROFILE.email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="contact" className="py-18 sm:py-22">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display border-b border-[var(--border-hairline)] pb-5 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            <span className="mr-2.5 font-mono text-sm font-normal text-[var(--accent)] tabular-nums">
              08.
            </span>
            Contact
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal delay={0.05} className="lg:col-span-5">
            <p className="text-[15px] leading-[1.7] text-[var(--text-secondary)]">
              {PROFILE.availability}. Reach out directly by email or connect on LinkedIn and GitHub.
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[var(--accent-solid)] px-4.5 text-sm font-medium text-[var(--accent-ink)] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email Me
            </a>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <dl className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              <div className="flex items-center justify-between gap-3 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-[11px] text-[var(--text-muted)]">Email</dt>
                    <dd className="truncate text-sm font-medium text-[var(--text-primary)]">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="transition-colors hover:text-[var(--accent)]"
                      >
                        {PROFILE.email}
                      </a>
                    </dd>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Github className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-[11px] text-[var(--text-muted)]">GitHub</dt>
                    <dd className="truncate text-sm font-medium text-[var(--text-primary)]">
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-[var(--accent)]"
                      >
                        github.com/{PROFILE.githubHandle}
                      </a>
                    </dd>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
              </div>

              <div className="flex items-center justify-between gap-3 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Linkedin className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-[11px] text-[var(--text-muted)]">LinkedIn</dt>
                    <dd className="truncate text-sm font-medium text-[var(--text-primary)]">
                      <a
                        href={PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-[var(--accent)]"
                      >
                        {PROFILE.linkedinDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
              </div>

              <div className="flex items-center gap-3 py-4">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                <div>
                  <dt className="text-[11px] text-[var(--text-muted)]">Location</dt>
                  <dd className="text-sm font-medium text-[var(--text-primary)]">
                    {PROFILE.location}
                  </dd>
                </div>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
