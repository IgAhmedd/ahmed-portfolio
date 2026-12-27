import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

export function Navbar({ activeSection, theme, onToggleTheme, onOpenResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full backdrop-blur-md transition-colors duration-200 ${
          scrolled
            ? 'border-b border-[var(--border-hairline)] bg-[var(--bg-nav)] shadow-[0_1px_2px_rgba(15,23,42,0.05)]'
            : 'border-b border-transparent bg-[var(--bg-nav)]'
        }`}
      >
        <div className="mx-auto flex h-15 max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#home"
            aria-label={`${PROFILE.fullName} — Home`}
            className="font-display inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm font-semibold tracking-tight text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {PROFILE.monogram}
          </a>

          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 460, damping: 38 }}
                      className="absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-[var(--accent)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="hidden sm:inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md bg-[var(--accent-solid)] px-3.5 text-[13px] font-medium text-[var(--accent-ink)] whitespace-nowrap transition-colors hover:bg-[var(--accent-hover)]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="inline-flex xl:hidden h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              id="mobile-navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 flex h-full w-full max-w-xs flex-col border-l border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-5 shadow-2xl"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-display text-sm font-semibold text-[var(--text-primary)]">
                  {PROFILE.fullName}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-1 flex-col gap-1 overflow-y-auto">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[44px] items-center justify-between rounded-md px-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[var(--bg-muted)] text-[var(--accent)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="text-xs font-mono">Current</span>}
                    </a>
                  );
                })}
              </div>

              <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[var(--accent-solid)] px-4 text-sm font-medium text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Resume
                </button>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
