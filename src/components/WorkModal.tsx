import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Work } from '@/data/works';
import OptimizedImage from './OptimizedImage';

interface WorkModalProps {
  work: Work | null;
  isOpen: boolean;
  onClose: () => void;
  currentIndex: number;
  totalCount: number;
  onPrev?: () => void;
  onNext?: () => void;
}

const categoryLabels: Record<Work['category'], string> = {
  web: 'Web/App',
  uiux: 'UI/UX',
  design: 'Design',
};

const WorkModal = ({
  work,
  isOpen,
  onClose,
  currentIndex,
  totalCount,
  onPrev,
  onNext,
}: WorkModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !scrollContainerRef.current) return;
    scrollContainerRef.current.scrollTop = 0;
  }, [isOpen, work?.id]);

  useEffect(() => {
    if (!isOpen) return;

    const modalEl = modalRef.current;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      const targetTag = (e.target as HTMLElement | null)?.tagName;
      const isEditable = targetTag === 'INPUT' || targetTag === 'TEXTAREA' || targetTag === 'SELECT';
      if (!isEditable && e.key === 'ArrowLeft' && onPrev) {
        e.preventDefault();
        onPrev();
        return;
      }
      if (!isEditable && e.key === 'ArrowRight' && onNext) {
        e.preventDefault();
        onNext();
        return;
      }

      if (e.key !== 'Tab' || !modalEl) return;
      const focusable = modalEl.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
  }, [isOpen, onClose, onPrev, onNext]);

  if (!work) return null;

  const flowSteps = [
    { index: '01', label: 'Context', content: work.flow.context },
    { index: '02', label: 'Objective', content: work.flow.objective },
    { index: '03', label: 'Execution', content: work.flow.execution },
    { index: '04', label: 'Outcome', content: work.flow.outcome },
  ];

  const counterLabel = `${String(currentIndex + 1).padStart(2, '0')} / ${String(totalCount).padStart(2, '0')}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50"
            style={{ background: 'rgba(26, 26, 26, 0.8)', backdropFilter: 'blur(12px)' }}
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="work-modal-title"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-2 sm:inset-6 md:inset-8 lg:inset-y-8 lg:inset-x-14 xl:inset-x-24 z-50 overflow-hidden flex flex-col rounded-2xl"
            style={{ background: 'var(--paper)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-3.5 border-b" style={{ borderColor: 'var(--gray-5)' }}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.15em]" style={{ color: 'var(--gray-3)' }}>
                  {categoryLabels[work.category]}
                </span>
                <span className="font-mono text-[0.65rem]" style={{ color: 'var(--gray-3)' }} aria-hidden="true">
                  /
                </span>
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.1em]" style={{ color: 'var(--gray-3)' }}>
                  {work.period}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {totalCount > 1 && (
                  <span className="hidden sm:inline font-mono text-[0.65rem] tabular-nums" style={{ color: 'var(--gray-3)' }}>
                    {counterLabel}
                  </span>
                )}
                <motion.button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  className="w-11 h-11 flex items-center justify-center rounded-full text-sm flex-shrink-0"
                  style={{ color: 'var(--ink)', background: 'var(--paper-warm)' }}
                >
                  <span aria-hidden="true">✕</span>
                </motion.button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div ref={scrollContainerRef} className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-8 lg:p-9">
              {/* Top Title & Summary Header */}
              <div className="pb-5 sm:pb-6 mb-6 border-b" style={{ borderColor: 'var(--gray-5)' }}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-2">
                  <p className="font-mono text-xs" style={{ color: 'var(--accent-text)' }}>
                    {work.role}
                  </p>
                  {work.highlight && (
                    <span
                      className="font-mono text-[0.65rem] px-2.5 py-0.5 rounded-full border"
                      style={{
                        color: 'var(--ink)',
                        borderColor: 'var(--gray-5)',
                        background: 'var(--paper-warm)',
                      }}
                    >
                      {work.highlight}
                    </span>
                  )}
                </div>
                <h2
                  id="work-modal-title"
                  className="text-2xl sm:text-3xl lg:text-4xl font-medium mb-2.5"
                  style={{ color: 'var(--ink)', letterSpacing: '-0.02em', lineHeight: 1.15 }}
                >
                  {work.title}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed max-w-3xl" style={{ color: 'var(--gray-2)' }}>
                  {work.description}
                </p>
              </div>

              {/* 2-Column Case Study Body: Visual+Actions first in DOM so mobile sees image & CTA before long text */}
              <div className="grid lg:grid-cols-12 gap-7 lg:gap-10 items-start">
                {/* Left Visual + Actions + Tech Column */}
                <div className="lg:col-span-5 lg:sticky lg:top-0 space-y-5">
                  <div className="overflow-hidden rounded-xl" style={{ background: 'var(--paper-warm)' }}>
                    <OptimizedImage
                      key={work.id}
                      asset={work.image}
                      alt={`${work.title} preview`}
                      sizes="(min-width: 1024px) 38vw, 92vw"
                      priority
                      className="w-full"
                      imgClassName="w-full h-auto max-h-[34vh] object-contain mx-auto"
                      fallbackLabel={work.title}
                    />
                  </div>

                  {(work.projectUrl || work.sourceUrl) && (
                    <div className="flex flex-col sm:flex-row gap-3">
                      {work.projectUrl && (
                        <a
                          href={work.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm rounded-full transition-all duration-300 hover:translate-y-[-2px]"
                          style={{
                            background: 'var(--ink)',
                            color: 'var(--paper)',
                          }}
                        >
                          View Project
                          <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                            <path d="M1 13L13 1M13 1H4M13 1V10" />
                          </svg>
                        </a>
                      )}
                      {work.sourceUrl && (
                        <a
                          href={work.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm border rounded-full transition-all duration-300 hover:translate-y-[-2px]"
                          style={{
                            borderColor: 'var(--gray-5)',
                            color: 'var(--ink)',
                          }}
                        >
                          Source Code
                          <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                            <path d="M1 13L13 1M13 1H4M13 1V10" />
                          </svg>
                        </a>
                      )}
                    </div>
                  )}

                  <div>
                    <h3 className="font-mono text-[0.65rem] uppercase tracking-[0.15em] mb-2.5" style={{ color: 'var(--gray-3)' }}>
                      Technologies &amp; Scope
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {work.tags.map((tag) => (
                        <span key={tag} className="tag-pill rounded-full">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Narrative Column */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.15em]" style={{ color: 'var(--ink)' }}>
                      Process &amp; Outcome
                    </h3>
                    <span className="font-mono text-[0.65rem]" style={{ color: 'var(--gray-3)' }}>
                      4 steps
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    {flowSteps.map((step, idx) => (
                      <div
                        key={step.index}
                        className="p-4 sm:p-5 rounded-xl border"
                        style={{
                          background: idx === 3 ? 'var(--paper-warm)' : 'transparent',
                          borderColor: 'var(--gray-5)',
                        }}
                      >
                        <div className="flex items-center gap-2.5 mb-2">
                          <span
                            className="font-mono text-[0.65rem] tabular-nums"
                            style={{ color: 'var(--gray-3)' }}
                          >
                            {step.index}
                          </span>
                          <span className="w-1 h-1 rounded-full" style={{ background: 'var(--accent)' }} aria-hidden="true" />
                          <h4
                            className="font-mono text-xs uppercase tracking-[0.14em]"
                            style={{ color: 'var(--accent-text)' }}
                          >
                            {step.label}
                          </h4>
                        </div>
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--gray-1)' }}>
                          {step.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Prev / Next Bar */}
            {totalCount > 1 && (
              <div
                className="flex items-center justify-between gap-3 px-5 sm:px-8 py-3 border-t"
                style={{ borderColor: 'var(--gray-5)', background: 'var(--paper)' }}
              >
                <button
                  type="button"
                  onClick={onPrev}
                  disabled={!onPrev}
                  aria-disabled={!onPrev}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full font-mono text-xs uppercase tracking-[0.1em] border transition-colors duration-200 disabled:opacity-40"
                  style={{ borderColor: 'var(--gray-5)', color: 'var(--ink)' }}
                >
                  <span aria-hidden="true">←</span>
                  <span>Previous</span>
                </button>

                <span className="font-mono text-[0.65rem] tabular-nums" style={{ color: 'var(--gray-3)' }}>
                  {counterLabel}
                </span>

                <button
                  type="button"
                  onClick={onNext}
                  disabled={!onNext}
                  aria-disabled={!onNext}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full font-mono text-xs uppercase tracking-[0.1em] border transition-colors duration-200 disabled:opacity-40"
                  style={{ borderColor: 'var(--gray-5)', color: 'var(--ink)' }}
                >
                  <span>Next</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default WorkModal;
