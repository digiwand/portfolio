import { afterEach, describe, expect, it } from 'vitest';

import { PAGE_SCROLL_ID, getPageScroller, hashOf } from 'lib/pageScroll';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('pageScroll', () => {
  it('finds the page scroll container once it is in the document', () => {
    expect(getPageScroller()).toBeNull();
    const scroller = document.createElement('div');
    scroller.id = PAGE_SCROLL_ID;
    document.body.append(scroller);
    expect(getPageScroller()).toBe(scroller);
  });

  it.each([
    ['/#work', 'work'],
    ['/work/metamask', ''],
    ['/#', ''],
    ['/#caf%C3%A9', 'café'],
  ])('reads the hash of %s as "%s"', (url, hash) => {
    expect(hashOf(url)).toBe(hash);
  });
});
