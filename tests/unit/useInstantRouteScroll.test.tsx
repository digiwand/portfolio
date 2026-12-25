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

  it('stops listening on unmount', () => {
    const { unmount } = renderHook(() => useInstantRouteScroll());
    unmount();
    expect(handlers.has('routeChangeComplete')).toBe(false);
  });
});
