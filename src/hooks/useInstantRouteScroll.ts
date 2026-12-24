import { useRouter } from 'next/router';
import { useEffect } from 'react';

/**
 * The site scrolls smoothly for in-page links (html { scroll-behavior: smooth }), but a new page
 * should open at the top instantly. Next scrolls to the top after each route change, so turn smooth
 * scrolling off from the start of a route change until the frame after it completes.
 * Hash-only changes (like "See my work") fire hashChange events, not routeChange, so they stay smooth.
 */
export default function useInstantRouteScroll() {
  const router = useRouter();

  useEffect(() => {
    const root = document.documentElement;
    const makeInstant = () => { root.style.scrollBehavior = 'auto'; };
    const restore = () => requestAnimationFrame(() => { root.style.removeProperty('scroll-behavior'); });

    router.events.on('routeChangeStart', makeInstant);
    router.events.on('routeChangeComplete', restore);
    router.events.on('routeChangeError', restore);
    return () => {
      router.events.off('routeChangeStart', makeInstant);
      router.events.off('routeChangeComplete', restore);
      router.events.off('routeChangeError', restore);
    };
  }, [router.events]);
}
