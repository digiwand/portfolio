import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  afterEach, beforeEach, describe, expect, it, vi,
} from 'vitest';

import Header from 'components/site/Header';
import { ThemeProvider } from 'theme/ThemeProvider';

type ObserverCallback = (entries: Partial<IntersectionObserverEntry>[]) => void;

let observerCallback: ObserverCallback | null = null;
const observed: Element[] = [];

class FakeIntersectionObserver {
  constructor(callback: ObserverCallback) {
    observerCallback = callback;
  }

  observe(element: Element) { observed.push(element); }

  disconnect() { observed.length = 0; }
}

/** Reports which section elements are crossing the middle of the viewport. */
function setSectionsInView(ids: string[]) {
  act(() => {
    observerCallback?.(observed.map((target) => ({ target, isIntersecting: ids.includes(target.id) })));
  });
}

function renderHeader(props: Parameters<typeof Header>[0] = {}) {
  return render(
    <ThemeProvider>
      <Header {...props} />
      <section id="work" />
      <section id="about" />
      <section id="contact" />
    </ThemeProvider>,
  );
}

const mainNav = () => screen.getByRole('navigation', { name: 'Main' });

beforeEach(() => {
  observerCallback = null;
  observed.length = 0;
  vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);
});

afterEach(() => {
  vi.unstubAllGlobals();
  window.scrollY = 0;
});

describe('Header', () => {
  it('links to the home page sections', () => {
    renderHeader();
    const nav = mainNav();
    expect(within(nav).getByRole('link', { name: 'Work' })).toHaveAttribute('href', '#work');
    expect(within(nav).getByRole('link', { name: 'About' })).toHaveAttribute('href', '#about');
    expect(within(nav).getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact');
    expect(within(nav).getByRole('link', { name: 'Download résumé' })).toHaveAttribute('href', '/Resume-Ariella-Vu.pdf');
  });

  it('points section links back to the home page from other pages', () => {
    renderHeader({ sectionBase: '/' });
    expect(within(mainNav()).getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/#work');
  });

  it('marks the section in view as the current location', () => {
    renderHeader();
    const link = (name: string) => within(mainNav()).getByRole('link', { name });

    expect(link('Work')).not.toHaveAttribute('aria-current');
    setSectionsInView(['about']);
    expect(link('About')).toHaveAttribute('aria-current', 'location');
    expect(link('Work')).not.toHaveAttribute('aria-current');

    setSectionsInView(['contact']);
    expect(link('Contact')).toHaveAttribute('aria-current', 'location');
    expect(link('About')).not.toHaveAttribute('aria-current');

    setSectionsInView([]);
    expect(link('Contact')).not.toHaveAttribute('aria-current');
  });

  it('marks a fixed section on pages without sections to watch', () => {
    renderHeader({ staticActiveId: 'work' });
    expect(observed).toHaveLength(0);
    expect(within(mainNav()).getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'location');
  });

  it('switches between light and dark mode', async () => {
    const user = userEvent.setup();
    renderHeader();
    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    await user.click(screen.getByRole('button', { name: 'Switch to light mode' }));
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('opens and closes the menu sheet', async () => {
    const user = userEvent.setup();
    renderHeader();
    const menuButton = screen.getByRole('button', { name: 'Menu' });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    const sheet = screen.getByRole('navigation', { name: 'Menu' });
    await user.click(within(sheet).getByRole('link', { name: 'About' }));
    expect(screen.queryByRole('navigation', { name: 'Menu' })).not.toBeInTheDocument();
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  });

  it('attaches the bar after scrolling past 40px and detaches only near the top', () => {
    const { container } = renderHeader();
    const wrap = container.querySelector('.site-header-wrap');
    const scrollTo = (y: number) => act(() => {
      window.scrollY = y;
      window.dispatchEvent(new Event('scroll'));
    });

    expect(wrap).toHaveAttribute('data-attached', 'false');
    scrollTo(30);
    expect(wrap).toHaveAttribute('data-attached', 'false');
    scrollTo(41);
    expect(wrap).toHaveAttribute('data-attached', 'true');
    scrollTo(20);
    expect(wrap).toHaveAttribute('data-attached', 'true');
    scrollTo(5);
    expect(wrap).toHaveAttribute('data-attached', 'false');
  });
});
