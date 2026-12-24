import { useRouter } from 'next/router';
import { useEffect } from 'react';

import { getPageScroller, hashOf } from 'lib/pageScroll';

/**
 * The page scrolls inside .site-scroll, not the window, so Next's own scroll-to-top on navigation
 * doesn't reach it, and the layout stays mounted between pages, keeping the old offset. After each
 * route change this jumps the container to the top, or to the linked section when the URL has a hash,
 * with smooth scrolling paused so it lands instantly. Same-page hash links (like "See my work") fire
 * hashChange events, not routeChange, so they still scroll smoothly.
 */
export default function useInstantRouteScroll() {
  const router = useRouter();

  useEffect(() => {
    const jump = (url: string) => {
      const scroller = getPageScroller();
      if (!scroller) return;
      scroller.style.scrollBehavior = 'auto';
      const target = hashOf(url) ? document.getElementById(hashOf(url)) : null;
      if (target) target.scrollIntoView();
      else scroller.scrollTop = 0;
      requestAnimationFrame(() => scroller.style.removeProperty('scroll-behavior'));
    };

    router.events.on('routeChangeComplete', jump);
    return () => router.events.off('routeChangeComplete', jump);
  }, [router.events]);
}
