/**
 * The site scrolls inside one fixed container (.site-scroll) instead of the window, so the fixed navbar
 * can sit over the top of the scrollbar like the original site. Code that used window scrolling reads
 * this element instead.
 */
export const PAGE_SCROLL_ID = 'site-scroll';

/** The page's scroll container, or null before it mounts or outside the site layout. */
export function getPageScroller(): HTMLElement | null {
  return typeof document === 'undefined' ? null : document.getElementById(PAGE_SCROLL_ID);
}

/** The fragment of a URL without its "#", or '' when there is none. */
export function hashOf(url: string): string {
  const index = url.indexOf('#');
  return index < 0 ? '' : decodeURIComponent(url.slice(index + 1));
}
