// Restores the page scroller's position across navigations.
import { useRouter } from 'next/router';
import { useEffect } from 'react';

import { getPageScroller, hashOf } from 'lib/pageScroll';

/**
 * The page scrolls inside .site-scroll, not the window, so Next's own scroll handling on navigation
 * doesn't reach it, and the layout stays mounted between pages, keeping the old offset. After each
 * route change this jumps the container, with smooth scrolling paused so it lands instantly: back
 * where it was for a history entry seen before (Back/Forward), otherwise to the linked section when
 * the URL has a hash, otherwise to the top. Same-page hash links (like "See my work") fire hashChange
 * events, not routeChange: Next scrolls to the section itself, smoothly, and only Back/Forward and "#top"
 * need handling here.
 */
export default function useInstantRouteScroll() {
  const router = useRouter();

  useEffect(() => {
    // Next gives each history entry a key. It already holds the destination's key by the time a
    // Back/Forward change starts, so the key of the page being left is remembered here.
    const readKey = (): string => window.history.state?.key ?? '';
    const positions = new Map<string, number>();
    let currentKey = readKey();

    const save = () => {
      const scroller = getPageScroller();
      if (scroller) positions.set(currentKey, scroller.scrollTop);
    };
    const remember = () => {
      currentKey = readKey();
    };
    const restore = (scroller: HTMLElement, top: number) => {
      scroller.style.scrollBehavior = 'auto';
      scroller.scrollTop = top;
      requestAnimationFrame(() => scroller.style.removeProperty('scroll-behavior'));
    };
    const jumpWithinPage = (url: string) => {
      const leftKey = currentKey;
      remember();
      const scroller = getPageScroller();
      if (!scroller) return;
      // Clicking the link for the current hash keeps its key; that is a fresh jump, not Back/Forward.
      const saved = currentKey === leftKey ? undefined : positions.get(currentKey);
      const hash = hashOf(url);
      if (saved !== undefined) restore(scroller, saved);
      else if (hash === '' || hash === 'top') scroller.scrollTop = 0;
    };
    const jump = (url: string) => {
      remember();
      const scroller = getPageScroller();
      if (!scroller) return;
      scroller.style.scrollBehavior = 'auto';
      const saved = positions.get(currentKey);
      const target = hashOf(url) ? document.getElementById(hashOf(url)) : null;
      if (saved !== undefined) scroller.scrollTop = saved;
      else if (target) target.scrollIntoView();
      else scroller.scrollTop = 0;
      requestAnimationFrame(() => scroller.style.removeProperty('scroll-behavior'));
    };

    router.events.on('routeChangeStart', save);
    router.events.on('routeChangeComplete', jump);
    router.events.on('hashChangeStart', save);
    router.events.on('hashChangeComplete', jumpWithinPage);
    return () => {
      router.events.off('routeChangeStart', save);
      router.events.off('routeChangeComplete', jump);
      router.events.off('hashChangeStart', save);
      router.events.off('hashChangeComplete', jumpWithinPage);
    };
  }, [router.events]);
}
