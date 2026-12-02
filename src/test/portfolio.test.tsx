import { describe, it, expect, beforeAll, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import WorksSection from '@/components/WorksSection';
import About from '@/components/About';
import Index from '@/pages/Index';
import { works, profileImage } from '@/data/works';
import OptimizedImage from '@/components/OptimizedImage';

vi.mock('@/components/LiquidEther', () => ({
  default: () => <div data-testid="liquid-ether-mock" aria-hidden="true" />,
}));

beforeAll(() => {
  class MockObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  Object.defineProperty(window, 'IntersectionObserver', {
    writable: true,
    value: MockObserver,
  });
  Object.defineProperty(window, 'ResizeObserver', {
    writable: true,
    value: MockObserver,
  });
});

beforeEach(() => {
  window.sessionStorage.clear();
  window.history.replaceState(null, '', '/');
});

describe('Portfolio HRD role selector, case study flow, and image optimization', () => {
  it('shows entry role selector on initial visit with 3 choices and tailors portfolio on pick', async () => {
    render(
      <MemoryRouter>
        <Index />
      </MemoryRouter>
    );

    const welcomeDialog = screen.getByRole('dialog');
    expect(within(welcomeDialog).getByText('Which role are you reviewing?')).toBeInTheDocument();
    const sweChoice = within(welcomeDialog).getByRole('button', { name: /Select Software Engineer/i });
    expect(sweChoice).toBeInTheDocument();
    expect(within(welcomeDialog).getByRole('button', { name: /Select UI\/UX Designer/i })).toBeInTheDocument();
    expect(within(welcomeDialog).getByRole('button', { name: /Select Both Roles/i })).toBeInTheDocument();

    fireEvent.click(sweChoice);

    await waitFor(
      () => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      },
      { timeout: 2500 }
    );

    expect(window.location.search).toBe('?role=swe');
    expect(document.documentElement).toHaveAttribute('data-role', 'swe');
    expect(screen.getByText('Showing 6 of 14 projects')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View Engineering Works' })).toBeInTheDocument();

    const heroRoleGroup = within(screen.getByRole('group', { name: 'Select HRD role perspective' }));
    fireEvent.click(heroRoleGroup.getByRole('button', { name: 'UI/UX Designer' }));

    expect(window.location.search).toBe('?role=uiux');
    expect(document.documentElement).toHaveAttribute('data-role', 'uiux');
    expect(screen.getByText('Showing 8 of 14 projects')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View Design Case Studies' })).toBeInTheDocument();

    fireEvent.click(heroRoleGroup.getByRole('button', { name: 'Both Roles' }));
    expect(window.location.search).toBe('');
    expect(document.documentElement).toHaveAttribute('data-role', 'all');
    expect(screen.getByText('Showing 6 of 14 projects')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View Selected Works' })).toBeInTheDocument();
  });

  it('defines complete 4-part narrative flow and tracks for all 14 works', () => {
    expect(works.length).toBe(14);
    expect(works.filter((w) => w.featured).length).toBe(6);

    for (const work of works) {
      expect(work.tracks.length).toBeGreaterThan(0);
      expect(work.flow.context.trim().length).toBeGreaterThan(20);
      expect(work.flow.objective.trim().length).toBeGreaterThan(20);
      expect(work.flow.execution.trim().length).toBeGreaterThan(20);
      expect(work.flow.outcome.trim().length).toBeGreaterThan(20);
      expect(work.image.width).toBeGreaterThan(0);
      expect(work.image.height).toBeGreaterThan(0);
    }
  });

  it('defaults to Highlights, filters cleanly, updates URL hash, supports Next/Prev, and closes via Escape', async () => {
    render(<WorksSection />);

    const filterGroup = within(screen.getByRole('group', { name: 'Filter projects by category' }));
    expect(filterGroup.getByRole('button', { name: /^Highlights/i })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Showing 6 of 14 projects')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /View all 14 projects/i }));
    expect(filterGroup.getByRole('button', { name: /^All/i })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Showing 14 of 14 projects')).toBeInTheDocument();

    const uiuxFilter = filterGroup.getByRole('button', { name: /^UI\/UX & Design/i });
    fireEvent.click(uiuxFilter);
    expect(uiuxFilter).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Showing 8 of 14 projects')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Satu Cakrawala' })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Read case study for Satu Cakrawala/i }));

    expect(window.location.hash).toBe('#work=0c');
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText('Process & Outcome')).toBeInTheDocument();
    expect(within(dialog).getByText('Context')).toBeInTheDocument();
    expect(within(dialog).getByText('Objective')).toBeInTheDocument();
    expect(within(dialog).getByText('Execution')).toBeInTheDocument();
    expect(within(dialog).getByText('Outcome')).toBeInTheDocument();
    expect(screen.queryByText(/\bSTAR\b/)).not.toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole('button', { name: /Next/i }));
    await waitFor(() => {
      expect(within(dialog).getByRole('heading', { name: 'SILATIPE Website Redesign' })).toBeInTheDocument();
    });
    expect(window.location.hash).toBe('#work=0d');

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    expect(window.location.hash).toBe('#works');
  });

  it('renders responsive AVIF/WebP picture sources, dimensions, loading hints, and error fallback', () => {
    const { container, rerender } = render(
      <OptimizedImage
        asset={profileImage}
        alt="Profile preview"
        sizes="176px"
      />
    );

    const sources = container.querySelectorAll('source');
    expect(sources.length).toBe(2);
    expect(sources[0]).toHaveAttribute('type', 'image/avif');
    expect(sources[1]).toHaveAttribute('type', 'image/webp');

    const img = screen.getByAltText('Profile preview');
    expect(img).toHaveAttribute('width', String(profileImage.width));
    expect(img).toHaveAttribute('height', String(profileImage.height));
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img).toHaveAttribute('decoding', 'async');
    expect(img).toHaveAttribute('fetchpriority', 'auto');

    rerender(
      <OptimizedImage
        asset={profileImage}
        alt="Priority preview"
        sizes="600px"
        priority
        fallbackLabel="Profile fallback"
      />
    );

    const eagerImg = screen.getByAltText('Priority preview');
    expect(eagerImg).toHaveAttribute('loading', 'eager');
    expect(eagerImg).toHaveAttribute('fetchpriority', 'high');

    fireEvent.error(eagerImg);
    expect(screen.getByText('Image unavailable')).toBeInTheDocument();
    expect(screen.getByText('Profile fallback')).toBeInTheDocument();
  });

  it('displays updated project count, GPA, and portrait optimization in About', () => {
    render(<About role="uiux" />);
    expect(screen.getByText('14')).toBeInTheDocument();
    expect(screen.getByText('UI/UX Design')).toBeInTheDocument();
    expect(screen.getByText(/GPA 3\.96 \/ 4\.00/i)).toBeInTheDocument();
    const portrait = screen.getByAltText('Ivander Daniel');
    expect(portrait).toHaveAttribute('loading', 'lazy');
    expect(portrait).toHaveAttribute('width', '384');
    expect(portrait).toHaveAttribute('height', '513');
  });
});
