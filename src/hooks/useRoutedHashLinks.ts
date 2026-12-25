// Routes clicks on same-page hash links through Next's router.
import { useRouter } from 'next/router';
import { useEffect } from 'react';

import { hashOf } from 'lib/pageScroll';

/**
 * A plain "#section" link bypasses the router, so its history entry reuses the previous entry's key and Back
 * has nothing to return to. Pushing it through the router gives each jump an entry of its own.
 */
export default function useRoutedHashLinks() {
  const router = useRouter();

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const isModified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
      if (event.defaultPrevented || event.button !== 0 || isModified || !(event.target instanceof Element)) return;
      const href = event.target.closest('a[href^="#"]')?.getAttribute('href');
      if (!href) return;
      event.preventDefault();
      void router.push(href);

      // A native jump also moves where Tab continues from; keep that.
      const section = document.getElementById(hashOf(href));
      if (!section) return;
      if (!section.hasAttribute('tabindex')) section.setAttribute('tabindex', '-1');
      section.focus({ preventScroll: true });
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [router]);
}
