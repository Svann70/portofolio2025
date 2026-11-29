import { describe, it, expect, beforeAll, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import WorksSection from '@/components/WorksSection';
import About from '@/components/About';
import { works, profileImage } from '@/data/works';
import OptimizedImage from '@/components/OptimizedImage';

beforeAll(() => {
  class MockIntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  Object.defineProperty(window, 'IntersectionObserver', {
    writable: true,
    value: MockIntersectionObserver,
  });
});

beforeEach(() => {
  window.history.replaceState(null, '', '/');
});

describe('Portfolio case study flow and image optimization', () => {
  it('defines complete 4-part narrative flow for all 14 works without explicit STAR labels', () => {
    expect(works.length).toBe(14);
    expect(works.filter((w) => w.featured).length).toBe(6);

    for (const work of works) {
      expect(work.flow.context.trim().length).toBeGreaterThan(20);
      expect(work.flow.objective.trim().length).toBeGreaterThan(20);
      expect(work.flow.execution.trim().length).toBeGreaterThan(20);
      expect(work.flow.outcome.trim().length).toBeGreaterThan(20);
      expect(work.role.trim().length).toBeGreaterThan(0);
      expect(work.period.trim().length).toBeGreaterThan(0);
      expect(work.image.width).toBeGreaterThan(0);
      expect(work.image.height).toBeGreaterThan(0);
    }
  });

  it('defaults to Highlights for HRD scannability, supports expanding to All, updates URL hash, and supports Next/Prev', async () => {
    render(<WorksSection />);

    const filterGroup = within(screen.getByRole('group', { name: 'Filter projects by category' }));
    expect(filterGroup.getByRole('button', { name: /^Highlights/i })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Showing 6 of 14 projects')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /View all 14 projects/i }));
    expect(filterGroup.getByRole('button', { name: /^All/i })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Showing 14 of 14 projects')).toBeInTheDocument();

    const uiuxFilter = filterGroup.getByRole('button', { name: /^UI\/UX/i });
    fireEvent.click(uiuxFilter);
    expect(uiuxFilter).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Showing 6 of 14 projects')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Satu Cakrawala' })).toBeInTheDocument();
    });

    const trigger = screen.getByRole('button', {
      name: /Read case study for Satu Cakrawala/i,
    });
    fireEvent.click(trigger);

    expect(window.location.hash).toBe('#work=0c');
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText('Process & Outcome')).toBeInTheDocument();
    expect(screen.getByText('Context')).toBeInTheDocument();
    expect(screen.getByText('Objective')).toBeInTheDocument();
    expect(screen.getByText('Execution')).toBeInTheDocument();
    expect(screen.getByText('Outcome')).toBeInTheDocument();
    expect(screen.queryByText(/\bSTAR\b/)).not.toBeInTheDocument();

    const nextBtn = within(dialog).getByRole('button', { name: /Next/i });
    fireEvent.click(nextBtn);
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
    render(<About />);
    expect(screen.getByText('14')).toBeInTheDocument();
    expect(screen.getByText(/GPA 3\.96 \/ 4\.00/i)).toBeInTheDocument();
    const portrait = screen.getByAltText('Ivander Daniel');
    expect(portrait).toHaveAttribute('loading', 'lazy');
    expect(portrait).toHaveAttribute('width', '384');
    expect(portrait).toHaveAttribute('height', '513');
  });
});
