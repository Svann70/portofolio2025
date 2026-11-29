import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { categories, works, Work } from '@/data/works';
import OptimizedImage from './OptimizedImage';
import WorkModal from './WorkModal';

const categoryLabelMap: Record<Work['category'], string> = {
  web: 'Web/App',
  uiux: 'UI/UX',
  design: 'Design',
};

const WORK_HASH_PREFIX = '#work=';

const getWorkIdFromHash = (): string | null => {
  if (typeof window === 'undefined') return null;
  const { hash } = window.location;
  if (!hash.startsWith(WORK_HASH_PREFIX)) return null;
  return decodeURIComponent(hash.slice(WORK_HASH_PREFIX.length));
};

const WorksSection = () => {
  const initialHashId = getWorkIdFromHash();
  const initialWork = initialHashId ? works.find((w) => w.id === initialHashId) : undefined;

  const [activeCategory, setActiveCategory] = useState<string>(() =>
    initialWork && !initialWork.featured ? '' : 'featured'
  );
  const [selectedWorkId, setSelectedWorkId] = useState<string | null>(() =>
    initialWork ? initialWork.id : null
  );
  const [isModalOpen, setIsModalOpen] = useState<boolean>(() => Boolean(initialWork));
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredWorks = useMemo(() => {
    if (activeCategory === '') return works;
    if (activeCategory === 'featured') return works.filter((work) => work.featured);
    return works.filter((work) => work.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      '': works.length,
      featured: works.filter((w) => w.featured).length,
    };
    for (const work of works) {
      counts[work.category] = (counts[work.category] || 0) + 1;
    }
    return counts;
  }, []);

  const selectedIndex = useMemo(
    () => (selectedWorkId ? filteredWorks.findIndex((w) => w.id === selectedWorkId) : -1),
    [filteredWorks, selectedWorkId]
  );

  const selectedWork = useMemo(() => {
    if (!selectedWorkId) return null;
    return filteredWorks[selectedIndex] ?? works.find((w) => w.id === selectedWorkId) ?? null;
  }, [filteredWorks, selectedIndex, selectedWorkId]);

  useEffect(() => {
    const handleHashSync = () => {
      const hashId = getWorkIdFromHash();
      const matched = hashId ? works.find((w) => w.id === hashId) : undefined;
      if (matched) {
        if (!matched.featured) {
          setActiveCategory('');
        }
        setSelectedWorkId(matched.id);
        setIsModalOpen(true);
      } else {
        setIsModalOpen(false);
        requestAnimationFrame(() => {
          lastTriggerRef.current?.focus();
        });
      }
    };
    window.addEventListener('hashchange', handleHashSync);
    window.addEventListener('popstate', handleHashSync);
    return () => {
      window.removeEventListener('hashchange', handleHashSync);
      window.removeEventListener('popstate', handleHashSync);
    };
  }, []);

  const syncWorkHash = useCallback((id: string | null) => {
    if (typeof window === 'undefined') return;
    if (id) {
      const nextHash = `${WORK_HASH_PREFIX}${encodeURIComponent(id)}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
    } else if (window.location.hash.startsWith(WORK_HASH_PREFIX)) {
      window.history.pushState(null, '', `${window.location.pathname}${window.location.search}#works`);
    }
  }, []);

  const handleCategoryClick = (id: string) => {
    setActiveCategory((prev) => (prev === id && id !== '' && id !== 'featured' ? 'featured' : id));
  };

  const handleWorkClick = (work: Work, triggerEl: HTMLButtonElement | null) => {
    lastTriggerRef.current = triggerEl;
    setSelectedWorkId(work.id);
    setIsModalOpen(true);
    syncWorkHash(work.id);
  };

  const handleModalClose = useCallback(() => {
    setIsModalOpen(false);
    syncWorkHash(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, [syncWorkHash]);

  const handleNavigateWork = useCallback(
    (direction: 'prev' | 'next') => {
      if (filteredWorks.length === 0) return;
      const currentIdx = selectedIndex >= 0 ? selectedIndex : 0;
      const nextIdx = direction === 'prev' ? currentIdx - 1 : currentIdx + 1;
      if (nextIdx < 0 || nextIdx >= filteredWorks.length) return;
      const nextWork = filteredWorks[nextIdx];
      setSelectedWorkId(nextWork.id);
      syncWorkHash(nextWork.id);
    },
    [filteredWorks, selectedIndex, syncWorkHash]
  );

  return (
    <section id="works" className="py-16 sm:py-28 relative" style={{ background: 'var(--paper)' }}>
      <div className="px-6 sm:px-8 lg:px-12 xl:px-16">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 sm:mb-16"
        >
          <div className="flex items-start justify-between flex-col lg:flex-row gap-6">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="rule-accent" />
              </div>
              <h2
                className="font-serif italic tracking-[-0.02em]"
                style={{
                  fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                  color: 'var(--ink)',
                  lineHeight: 1,
                }}
              >
                Selected<br />
                <span className="font-sans font-light not-italic">Works</span>
              </h2>
            </div>

            {/* Filter */}
            <div className="flex flex-col lg:items-end gap-2 mt-1 lg:mt-6 w-full lg:w-auto">
              <div
                role="group"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-2"
              >
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  const count = categoryCounts[cat.id] || 0;
                  return (
                    <button
                      key={cat.id || 'all'}
                      type="button"
                      aria-pressed={isActive}
                      aria-label={`${cat.label} (${count})`}
                      onClick={() => handleCategoryClick(cat.id)}
                      className={`filter-btn gap-2 ${isActive ? 'active' : ''}`}
                    >
                      <span>{cat.label}</span>{' '}
                      <span
                        aria-hidden="true"
                        className="tabular-nums text-[0.65rem]"
                        style={{ color: isActive ? 'var(--accent-text)' : 'var(--gray-3)' }}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="font-mono text-[0.65rem]" style={{ color: 'var(--gray-3)' }} aria-live="polite">
                Showing {filteredWorks.length} of {works.length} projects
              </p>
            </div>
          </div>
        </motion.div>

        {/* Projects — horizontal list with alternating layout */}
        {filteredWorks.length === 0 ? (
          <div
            className="py-12 px-6 rounded-xl border text-center"
            style={{ background: 'var(--paper-warm)', borderColor: 'var(--gray-5)' }}
          >
            <p className="text-sm" style={{ color: 'var(--gray-2)' }}>
              No projects match this category right now.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('')}
              className="mt-4 filter-btn active"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <motion.div className="space-y-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory || 'all'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-1"
              >
                {filteredWorks.map((work, index) => {
                  const isEven = index % 2 === 0;
                  const formattedIndex = String(index + 1).padStart(2, '0');

                  return (
                    <motion.article
                      key={work.id}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.03, ease: [0.16, 1, 0.3, 1] }}
                      className="project-card group"
                    >
                      {/* Top border */}
                      <div className="h-px w-full" style={{ background: 'var(--gray-5)' }} />

                      <button
                        type="button"
                        onClick={(e) => handleWorkClick(work, e.currentTarget)}
                        className="w-full text-left block py-5 sm:py-7"
                        aria-label={`Read case study for ${work.title}`}
                      >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-8 items-center">
                          {/* Image */}
                          <div className={`${isEven ? 'lg:col-span-4 lg:order-1' : 'lg:col-span-4 lg:order-3'} overflow-hidden`}>
                            <div className="relative aspect-[16/10] overflow-hidden rounded-xl" style={{ background: 'var(--paper-warm)' }}>
                              <OptimizedImage
                                asset={work.image}
                                alt={`${work.title} preview`}
                                sizes="(min-width: 1024px) 32vw, 92vw"
                                className="w-full h-full"
                                imgClassName="w-full h-full object-cover"
                                fallbackLabel={work.title}
                              />
                            </div>
                          </div>

                          {/* Content */}
                          <div className="lg:col-span-6 lg:order-2 flex flex-col justify-center">
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-2">
                              <span
                                className="font-mono text-[0.65rem] tabular-nums"
                                style={{ color: 'var(--gray-3)' }}
                              >
                                {formattedIndex}
                              </span>
                              <span
                                className="inline-block w-1.5 h-1.5 rounded-full"
                                style={{ background: 'var(--accent)' }}
                              />
                              <span className="font-mono text-[0.65rem] uppercase tracking-[0.12em]" style={{ color: 'var(--gray-3)' }}>
                                {categoryLabelMap[work.category]}
                              </span>
                              <span className="font-mono text-[0.65rem]" style={{ color: 'var(--gray-3)' }} aria-hidden="true">
                                /
                              </span>
                              <span className="font-mono text-[0.65rem] uppercase tracking-[0.08em]" style={{ color: 'var(--gray-3)' }}>
                                {work.period}
                              </span>
                              {work.highlight && (
                                <span
                                  className="font-mono text-[0.62rem] font-medium px-2 py-0.5 rounded-full border"
                                  style={{
                                    color: 'var(--accent-text)',
                                    borderColor: 'var(--gray-5)',
                                    background: 'var(--paper-warm)',
                                  }}
                                >
                                  {work.highlight}
                                </span>
                              )}
                            </div>

                            <h3
                              className="text-lg sm:text-xl lg:text-2xl font-medium mb-1 group-hover:translate-x-2 transition-transform duration-500"
                              style={{ color: 'var(--ink)', letterSpacing: '-0.02em' }}
                            >
                              {work.title}
                            </h3>

                            <p className="font-mono text-[0.7rem] mb-2" style={{ color: 'var(--accent-text)' }}>
                              {work.role}
                            </p>

                            <p className="text-sm line-clamp-2 mb-3" style={{ color: 'var(--gray-2)' }}>
                              {work.description}
                            </p>

                            <p className="text-xs line-clamp-2 mb-4" style={{ color: 'var(--gray-3)' }}>
                              <span className="font-mono uppercase tracking-[0.08em] mr-1.5" style={{ color: 'var(--ink)' }}>
                                Outcome:
                              </span>
                              {work.flow.outcome}
                            </p>

                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <div className="flex flex-wrap items-center gap-2">
                                {work.tags.slice(0, 3).map((tag) => (
                                  <span key={tag} className="tag-pill">{tag}</span>
                                ))}
                                {work.tags.length > 3 && (
                                  <span className="font-mono text-[0.65rem]" style={{ color: 'var(--gray-3)', padding: '3px 6px' }}>
                                    +{work.tags.length - 3}
                                  </span>
                                )}
                              </div>

                              <span
                                className="lg:hidden font-mono text-[0.65rem] uppercase tracking-[0.1em] inline-flex items-center gap-1"
                                style={{ color: 'var(--accent-text)' }}
                              >
                                Read case study
                                <svg width="11" height="11" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                                  <path d="M1 13L13 1M13 1H4M13 1V10" />
                                </svg>
                              </span>
                            </div>
                          </div>

                          {/* Action cue */}
                          <div className={`lg:col-span-2 ${isEven ? 'lg:order-3' : 'lg:order-1'} hidden lg:flex items-center ${isEven ? 'justify-end' : 'justify-start'}`}>
                            <div className="flex items-center gap-2.5">
                              <span
                                className="font-mono text-[0.65rem] uppercase tracking-[0.1em] opacity-75 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
                                style={{ color: 'var(--accent-text)' }}
                              >
                                Case study
                              </span>
                              <div
                                className="w-10 h-10 flex items-center justify-center rounded-full border opacity-75 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
                                style={{ borderColor: 'var(--gray-5)', color: 'var(--ink)' }}
                              >
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                                  <path d="M1 13L13 1M13 1H4M13 1V10" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </button>
                    </motion.article>
                  );
                })}
              </motion.div>
            </AnimatePresence>
            {/* Final border */}
            <div className="h-px w-full" style={{ background: 'var(--gray-5)' }} />

            {activeCategory === 'featured' && (
              <div className="pt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setActiveCategory('')}
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-full border font-mono text-xs uppercase tracking-[0.12em] transition-colors duration-200 hover:bg-[var(--paper-warm)]"
                  style={{ borderColor: 'var(--gray-5)', color: 'var(--ink)' }}
                >
                  <span>View all {works.length} projects</span>
                </button>
              </div>
            )}
          </motion.div>
        )}
      </div>

      <WorkModal
        work={selectedWork}
        isOpen={isModalOpen}
        onClose={handleModalClose}
        currentIndex={selectedIndex >= 0 ? selectedIndex : 0}
        totalCount={filteredWorks.length}
        onPrev={selectedIndex > 0 ? () => handleNavigateWork('prev') : undefined}
        onNext={selectedIndex >= 0 && selectedIndex < filteredWorks.length - 1 ? () => handleNavigateWork('next') : undefined}
      />
    </section>
  );
};

export default WorksSection;
