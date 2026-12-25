import { renderHook } from '@testing-library/react';
import {
  afterEach, beforeEach, describe, expect, it, vi,
} from 'vitest';

import useInstantRouteScroll from 'hooks/useInstantRouteScroll';
import { PAGE_SCROLL_ID } from 'lib/pageScroll';

type Handler = (url: string) => void;
const handlers = new Map<string, Handler>();
const events = {
  on: vi.fn((name: string, handler: Handler) => { handlers.set(name, handler); }),
  off: vi.fn((name: string) => { handlers.delete(name); }),
};

vi.mock('next/router', () => ({ useRouter: () => ({ events }) }));

let scroller: HTMLDivElement;

beforeEach(() => {
  handlers.clear();
  scroller = document.createElement('div');
  scroller.id = PAGE_SCROLL_ID;
  scroller.scrollTop = 500;
  document.body.append(scroller);
  vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
    callback(0);
    return 0;
  });
});

afterEach(() => {
  document.body.innerHTML = '';
});

describe('useInstantRouteScroll', () => {
  it('jumps the page container to the top after a route change, then restores smooth scrolling', () => {
    renderHook(() => useInstantRouteScroll());
    const scrollBehaviors: string[] = [];
    const setScrollTop = vi.spyOn(scroller, 'scrollTop', 'set').mockImplementation(() => {
      scrollBehaviors.push(scroller.style.scrollBehavior);
    });

    handlers.get('routeChangeComplete')?.('/work/metamask');
    expect(setScrollTop).toHaveBeenCalledWith(0);
    expect(scrollBehaviors).toEqual(['auto']);
    expect(scroller.style.scrollBehavior).toBe('');
  });

  it('lands on the linked section when the new URL has a hash', () => {
    const section = document.createElement('section');
    section.id = 'work';
    section.scrollIntoView = vi.fn();
    document.body.append(section);
    renderHook(() => useInstantRouteScroll());

    handlers.get('routeChangeComplete')?.('/#work');
    expect(section.scrollIntoView).toHaveBeenCalled();
  });

  it('returns to the saved spot on Back or Forward, keyed by history entry', () => {
    // A plain property, so the test can read back what the hook writes.
    Object.defineProperty(scroller, 'scrollTop', { value: 300, writable: true });
    window.history.replaceState({ key: 'home' }, '');
    renderHook(() => useInstantRouteScroll());

    handlers.get('routeChangeStart')?.('/work/metamask');
    window.history.replaceState({ key: 'metamask' }, '');
    handlers.get('routeChangeComplete')?.('/work/metamask');
    expect(scroller.scrollTop).toBe(0);

    scroller.scrollTop = 50;
    handlers.get('routeChangeStart')?.('/');
    window.history.replaceState({ key: 'home' }, '');
    handlers.get('routeChangeComplete')?.('/');
    expect(scroller.scrollTop).toBe(300);
  });

  it('jumps to the top for a same-page link to #top, but leaves other fresh hash jumps to the router', () => {
    Object.defineProperty(scroller, 'scrollTop', { value: 400, writable: true });
    window.history.replaceState({ key: 'home' }, '');
    renderHook(() => useInstantRouteScroll());

    handlers.get('hashChangeStart')?.('/#work');
    window.history.replaceState({ key: 'work' }, '');
    handlers.get('hashChangeComplete')?.('/#work');
    expect(scroller.scrollTop).toBe(400);

    handlers.get('hashChangeStart')?.('/#top');
    window.history.replaceState({ key: 'top' }, '');
    handlers.get('hashChangeComplete')?.('/#top');
    expect(scroller.scrollTop).toBe(0);
  });

  it('stops listening on unmount', () => {
    const { unmount } = renderHook(() => useInstantRouteScroll());
    unmount();
    expect(handlers.size).toBe(0);
  });
});
