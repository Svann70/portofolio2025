import { useCallback, useEffect, useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import WorksSection from '@/components/WorksSection';
import Experience from '@/components/Experience';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import RoleWelcomeModal from '@/components/RoleWelcomeModal';
import type { PortfolioRole } from '@/data/works';

const ROLE_STORAGE_KEY = 'portfolio_role';

const parseRoleParam = (): PortfolioRole | null => {
  if (typeof window === 'undefined') return null;
  const param = new URLSearchParams(window.location.search).get('role');
  if (param === 'swe' || param === 'uiux' || param === 'all') return param;
  return null;
};

const getStoredRole = (): PortfolioRole | null => {
  if (typeof window === 'undefined') return null;
  try {
    const saved = window.sessionStorage.getItem(ROLE_STORAGE_KEY);
    if (saved === 'swe' || saved === 'uiux' || saved === 'all') return saved;
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return null;
};

const Index = () => {
  const [role, setRole] = useState<PortfolioRole>(() => parseRoleParam() || getStoredRole() || 'all');
  const [showRolePrompt, setShowRolePrompt] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const hasDeepWorkHash = window.location.hash.startsWith('#work=');
    return !hasDeepWorkHash && !parseRoleParam();
  });

  const activeThemeRole: PortfolioRole = showRolePrompt ? 'all' : role;

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-role', activeThemeRole);
    }
  }, [activeThemeRole]);

  useEffect(() => {
    const onPopState = () => {
      const paramRole = parseRoleParam();
      if (paramRole) setRole(paramRole);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleRoleSelect = useCallback((nextRole: PortfolioRole) => {
    setRole(nextRole);
    setShowRolePrompt(false);

    try {
      window.sessionStorage.setItem(ROLE_STORAGE_KEY, nextRole);
    } catch {
      // Ignore storage access errors
    }

    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (nextRole === 'all') {
        url.searchParams.delete('role');
      } else {
        url.searchParams.set('role', nextRole);
      }
      window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    }
  }, []);

  return (
    <div className="min-h-screen" data-role={activeThemeRole} style={{ background: 'var(--paper)' }}>
      <RoleWelcomeModal isOpen={showRolePrompt} onSelectRole={handleRoleSelect} />
      <Header role={role} onRoleChange={handleRoleSelect} isRevealed={!showRolePrompt} />

      <div>
        <main>
          <Hero role={role} onRoleChange={handleRoleSelect} isRevealed={!showRolePrompt} />
          <WorksSection role={role} />
          <Experience role={role} />
          <About role={role} />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
