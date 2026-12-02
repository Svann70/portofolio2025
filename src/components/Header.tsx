import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import type { PortfolioRole } from '@/data/works';

const navItems = [
  { label: 'Work', href: '#works' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const roleOptions: Array<{ id: PortfolioRole; shortLabel: string; label: string }> = [
  { id: 'all', shortLabel: 'All', label: 'Full Portfolio' },
  { id: 'swe', shortLabel: 'Engineer', label: 'Software Engineer' },
  { id: 'uiux', shortLabel: 'Designer', label: 'UI/UX Designer' },
];

interface HeaderProps {
  role?: PortfolioRole;
  onRoleChange?: (role: PortfolioRole) => void;
  isRevealed?: boolean;
}

const Header = ({ role = 'all', onRoleChange, isRevealed = true }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  return (
    <motion.header
      initial={shouldReduceMotion ? false : { y: -48, opacity: 0 }}
      animate={isRevealed || shouldReduceMotion ? { y: 0, opacity: 1 } : { y: -48, opacity: 0 }}
      transition={{ duration: 0.7, delay: isRevealed ? 0.15 : 0, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 safe-area-inset-top"
      style={{
        background: isScrolled ? 'var(--paper-translucent)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        transition: 'all 0.5s ease',
      }}
    >
      <div className="px-6 sm:px-8 lg:px-12 xl:px-16 relative z-50">
        <nav className="flex items-center justify-between h-16 sm:h-20 gap-4">
          {/* Logo */}
          <a href="#" className="relative group flex-shrink-0">
            <span
              className="font-serif text-2xl sm:text-3xl italic"
              style={{ color: 'var(--ink)', letterSpacing: '-0.02em' }}
            >
              Portfolio
            </span>
            <span
              className="absolute -top-1 -right-3 w-1.5 h-1.5 rounded-full"
              style={{ background: 'var(--accent)' }}
            />
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <ul className="flex items-center gap-6 lg:gap-8">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.label}
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={item.href}
                    className="link-underline text-sm font-medium"
                    style={{ color: 'var(--gray-2)' }}
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            {onRoleChange && (
              <div
                role="group"
                aria-label="Switch portfolio role perspective"
                className="hidden lg:inline-flex items-center p-1 rounded-full border gap-1"
                style={{ borderColor: 'var(--gray-5)', background: 'var(--paper-warm)' }}
              >
                {roleOptions.map((opt) => {
                  const active = role === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onRoleChange(opt.id)}
                      className="px-3 py-1 rounded-full text-xs font-medium transition-colors"
                      style={{
                        background: active ? 'var(--ink)' : 'transparent',
                        color: active ? 'var(--paper)' : 'var(--gray-2)',
                      }}
                    >
                      {opt.shortLabel}
                    </button>
                  );
                })}
              </div>
            )}

            <a
              href="/IvanderDanielN-CV-2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full border transition-colors duration-200 hover:bg-[var(--paper-warm)]"
              style={{ borderColor: 'var(--gray-5)', color: 'var(--ink)' }}
            >
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden relative z-50 w-11 h-11 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            <motion.span
              className="block w-5 h-[1.5px]"
              style={{ background: 'var(--ink)' }}
              animate={isMobileMenuOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="block w-5 h-[1.5px]"
              style={{ background: 'var(--ink)' }}
              animate={isMobileMenuOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col items-start justify-center px-8 overflow-y-auto"
            style={{ background: 'var(--paper)' }}
          >
            <div className="space-y-5 w-full max-w-sm">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    document.body.style.overflow = '';
                    setIsMobileMenuOpen(false);
                  }}
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -30, opacity: 0 }}
                  transition={{ delay: 0.06 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  <span className="font-serif italic text-4xl" style={{ color: 'var(--ink)' }}>
                    {item.label}
                  </span>
                </motion.a>
              ))}

              {onRoleChange && (
                <div className="pt-4 border-t" style={{ borderColor: 'var(--gray-5)' }}>
                  <p className="text-xs font-medium mb-2.5" style={{ color: 'var(--gray-3)' }}>
                    Viewing perspective
                  </p>
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Switch mobile portfolio perspective">
                    {roleOptions.map((opt) => {
                      const active = role === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            onRoleChange(opt.id);
                            document.body.style.overflow = '';
                            setIsMobileMenuOpen(false);
                          }}
                          className="min-h-[44px] px-4 py-2 rounded-full text-xs font-medium border transition-colors"
                          style={{
                            borderColor: active ? 'var(--ink)' : 'var(--gray-5)',
                            background: active ? 'var(--ink)' : 'var(--paper-warm)',
                            color: active ? 'var(--paper)' : 'var(--ink)',
                          }}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <a
                href="/IvanderDanielN-CV-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  document.body.style.overflow = '';
                  setIsMobileMenuOpen(false);
                }}
                className="inline-flex items-center gap-2 pt-2 min-h-[44px] text-sm font-semibold"
                style={{ color: 'var(--accent-text)' }}
              >
                <span>Resume (PDF)</span>
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M1 13L13 1M13 1H4M13 1V10" />
                </svg>
              </a>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="mt-10 flex items-center gap-5"
            >
              <a href="mailto:ivanderdaniel79@gmail.com"
                className="text-xs font-medium py-2" style={{ color: 'var(--gray-3)' }}>Email</a>
              <a href="https://github.com/Svann70" target="_blank" rel="noopener noreferrer"
                className="text-xs font-medium py-2" style={{ color: 'var(--gray-3)' }}>Github</a>
              <a href="https://www.linkedin.com/in/ivander-daniel-napitupulu-04a465275/" target="_blank" rel="noopener noreferrer"
                className="text-xs font-medium py-2" style={{ color: 'var(--gray-3)' }}>LinkedIn</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
