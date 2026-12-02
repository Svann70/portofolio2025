import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import type { PortfolioRole } from '@/data/works';

interface RoleWelcomeModalProps {
  isOpen: boolean;
  onSelectRole: (role: PortfolioRole) => void;
}

interface RoleChoice {
  id: PortfolioRole;
  num: string;
  trackLabel: string;
  title: string;
  summary: string;
  countLabel: string;
  cta: string;
}

const roleChoices: RoleChoice[] = [
  {
    id: 'swe',
    num: '01',
    trackLabel: 'Engineering Track',
    title: 'Software Engineer',
    summary: 'Full-stack web apps, Go & Next.js backends, offline-first mobile, and game logic.',
    countLabel: '6 works',
    cta: 'Enter Engineering',
  },
  {
    id: 'uiux',
    num: '02',
    trackLabel: 'Design Track',
    title: 'UI/UX Designer',
    summary: 'Figma design systems, user flows, usability testing, and product redesigns.',
    countLabel: '8 works',
    cta: 'Enter Design',
  },
  {
    id: 'all',
    num: '03',
    trackLabel: 'Complete View',
    title: 'Both Roles',
    summary: 'Full portfolio spanning software engineering builds and UI/UX case studies.',
    countLabel: '14 works',
    cta: 'Enter Full Portfolio',
  },
];

const RoleWelcomeModal = ({ isOpen, onSelectRole }: RoleWelcomeModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const firstBtnRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<number | null>(null);
  const [selectingRole, setSelectingRole] = useState<PortfolioRole | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setSelectingRole(null);
    }
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [isOpen]);

  const handleChoose = useCallback(
    (nextRole: PortfolioRole) => {
      if (selectingRole !== null) return;
      if (shouldReduceMotion) {
        onSelectRole(nextRole);
        return;
      }

      setSelectingRole(nextRole);
      timerRef.current = window.setTimeout(() => {
        onSelectRole(nextRole);
      }, 150);
    },
    [onSelectRole, selectingRole, shouldReduceMotion]
  );

  useEffect(() => {
    if (!isOpen) return;
    firstBtnRef.current?.focus({ preventScroll: true });
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleChoose('all');
        return;
      }

      if (e.key !== 'Tab' || !modalRef.current) return;
      const focusable = modalRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleChoose, isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="role-welcome-title"
          initial={shouldReduceMotion ? { opacity: 0 } : { y: 0, opacity: 1 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0, transition: { duration: 0.15 } }
              : {
                  y: '-100%',
                  transition: { duration: 0.52, ease: [0.76, 0, 0.24, 1] },
                }
          }
          className="fixed inset-0 z-[60] flex flex-col justify-between overflow-y-auto px-5 py-5 sm:px-8 sm:py-8 lg:px-14 lg:py-10 border-b"
          style={{ background: '#f6f3ee', borderColor: '#d8d4ce' }}
        >
          {/* Opening Orange Shutter */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? { opacity: 0 } : { y: 0 }}
            animate={shouldReduceMotion ? { opacity: 0 } : { y: '-100%' }}
            transition={
              shouldReduceMotion
                ? { duration: 0.01 }
                : { duration: 0.65, delay: 0.45, ease: [0.76, 0, 0.24, 1] }
            }
            className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center px-6"
            style={{ background: '#c85a3a' }}
          >
            <div className="flex flex-col items-center gap-4 text-center">
              <span
                className="font-serif italic text-3xl sm:text-5xl tracking-[-0.02em]"
                style={{ color: '#ffffff' }}
              >
                Ivander Daniel.
              </span>
              <motion.div
                initial={shouldReduceMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="w-28 h-[2px] origin-left rounded-full"
                style={{ background: '#f6f3ee' }}
              />
            </div>
          </motion.div>

          {/* Decorative architectural hairline rings (desktop atmosphere) */}
          <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
            <motion.svg
              className="hidden md:block absolute -top-24 -right-24 w-[420px] h-[420px] opacity-35"
              viewBox="0 0 200 200"
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
            >
              <circle
                cx="100"
                cy="100"
                r="88"
                fill="none"
                stroke="#d8d4ce"
                strokeWidth="0.6"
                strokeDasharray="3 7"
              />
            </motion.svg>
          </div>

          {/* Top Bar */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-w-5xl w-full mx-auto flex items-center justify-between gap-4"
          >
            <div>
              <span className="text-xs sm:text-sm font-medium" style={{ color: 'var(--gray-2)' }}>
                Ivander Daniel Napitupulu · Portfolio
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleChoose('all')}
              aria-label="Skip role selection and view full portfolio"
              className="min-h-[44px] px-4 py-2 rounded-full text-xs font-medium border inline-flex items-center gap-2 transition-colors hover:bg-[var(--paper-warm)]"
              style={{ borderColor: 'var(--gray-5)', color: 'var(--ink)' }}
            >
              <span>Skip</span>
              <span aria-hidden="true">✕</span>
            </button>
          </motion.div>

          {/* Center Selection Stage */}
          <div className="relative z-10 max-w-5xl w-full mx-auto my-auto py-4 sm:py-8">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
              className="mb-5 sm:mb-8"
            >
              <div className="flex items-center gap-3 mb-2 sm:mb-3">
                <motion.div
                  initial={shouldReduceMotion ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.55, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
                  className="rule-accent origin-left"
                />
                <span className="text-xs font-semibold tracking-wide" style={{ color: 'var(--accent-text)' }}>
                  Welcome
                </span>
              </div>

              <div className="overflow-hidden mb-2 sm:mb-3">
                <motion.h2
                  id="role-welcome-title"
                  initial={shouldReduceMotion ? false : { y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.65, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
                  className="font-serif italic text-3xl sm:text-5xl lg:text-6xl leading-[1.08]"
                  style={{ color: 'var(--ink)', letterSpacing: '-0.02em' }}
                >
                  Which role are you reviewing?
                </motion.h2>
              </div>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-base max-w-xl"
                style={{ color: 'var(--gray-2)' }}
              >
                Select a perspective to unlock the curated view of projects, experience, and skills.
              </motion.p>
            </motion.div>

            {/* 3 Equal Animated Role Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-4">
              {roleChoices.map((choice, idx) => {
                const isSelected = selectingRole === choice.id;
                const isDimmed = selectingRole !== null && !isSelected;

                return (
                  <motion.button
                    key={choice.id}
                    ref={idx === 0 ? firstBtnRef : undefined}
                    type="button"
                    aria-label={`Select ${choice.title} (${choice.countLabel})`}
                    onClick={() => handleChoose(choice.id)}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 44, scale: 0.97 }}
                    animate={{
                      opacity: isDimmed ? 0.4 : 1,
                      y: 0,
                      scale: isSelected ? 0.99 : 1,
                    }}
                    transition={{
                      duration: 0.58,
                      delay: selectingRole ? 0 : 0.72 + idx * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={shouldReduceMotion || selectingRole ? undefined : { y: -4 }}
                    className="group relative text-left rounded-2xl border p-4 sm:p-6 transition-colors duration-200 flex md:flex-col justify-between items-center md:items-stretch gap-4 overflow-hidden min-h-[76px] md:min-h-[215px]"
                    style={{
                      background: isSelected ? '#9e4226' : '#ede8df',
                      borderColor: isSelected ? '#9e4226' : '#d8d4ce',
                      color: isSelected ? '#ffffff' : '#1a1a1a',
                    }}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1 md:mb-3">
                        <span
                          className="text-xs font-semibold"
                          style={{ color: isSelected ? '#ffffff' : '#9e4226' }}
                        >
                          {choice.num} · {choice.trackLabel}
                        </span>
                        <span
                          className="hidden sm:inline-block text-[11px] font-medium px-2.5 py-0.5 rounded-full border"
                          style={{
                            borderColor: isSelected ? 'rgba(255, 255, 255, 0.35)' : '#d8d4ce',
                            color: isSelected ? '#ffffff' : '#5c5c5c',
                          }}
                        >
                          {choice.countLabel}
                        </span>
                      </div>

                      <h3
                        className="text-base sm:text-xl lg:text-2xl font-semibold md:mb-2"
                        style={{ color: isSelected ? '#ffffff' : '#1a1a1a', letterSpacing: '-0.015em' }}
                      >
                        {choice.title}
                      </h3>

                      <p
                        className="text-xs sm:text-sm leading-snug sm:leading-relaxed line-clamp-2 md:line-clamp-none"
                        style={{ color: isSelected ? '#f6f3ee' : '#4a4a4a' }}
                      >
                        {choice.summary}
                      </p>
                    </div>

                    <div className="flex-shrink-0 flex items-center justify-between md:mt-5 md:pt-4 md:border-t"
                      style={{ borderColor: isSelected ? 'rgba(255, 255, 255, 0.25)' : '#d8d4ce' }}
                    >
                      <span
                        className="hidden md:inline text-xs font-semibold"
                        style={{ color: isSelected ? '#ffffff' : '#1a1a1a' }}
                      >
                        {isSelected ? 'Opening view...' : choice.cta}
                      </span>
                      <span
                        aria-hidden="true"
                        className="w-9 h-9 rounded-full border flex items-center justify-center text-sm transition-transform duration-300 group-hover:translate-x-1"
                        style={{
                          borderColor: isSelected ? 'rgba(255, 255, 255, 0.4)' : '#d8d4ce',
                          background: isSelected ? '#1a1a1a' : '#f6f3ee',
                          color: isSelected ? '#f6f3ee' : '#1a1a1a',
                        }}
                      >
                        →
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Bottom Bar */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-w-5xl w-full mx-auto pt-3 sm:pt-4 border-t flex items-center justify-between gap-2"
            style={{ borderColor: 'var(--gray-5)' }}
          >
            <p className="text-xs" style={{ color: 'var(--gray-3)' }}>
              <span className="sm:hidden">Switchable anytime</span>
              <span className="hidden sm:inline">You can switch roles anytime from the header or hero bar.</span>
            </p>
            <a
              href="/IvanderDanielN-CV-2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-2 text-xs font-semibold"
              style={{ color: 'var(--accent-text)' }}
            >
              <span>Open CV (PDF)</span>
              <svg width="11" height="11" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M1 13L13 1M13 1H4M13 1V10" />
              </svg>
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default RoleWelcomeModal;
