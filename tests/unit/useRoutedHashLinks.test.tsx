import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  beforeEach, describe, expect, it, vi,
} from 'vitest';

import useRoutedHashLinks from 'hooks/useRoutedHashLinks';

const push = vi.fn(() => Promise.resolve(true));
vi.mock('next/router', () => ({ useRouter: () => ({ push }) }));

function Page() {
  useRoutedHashLinks();
  return (
    <>
      <a href="#about">About</a>
      <a href="https://example.com">Elsewhere</a>
      <section id="about">About me</section>
    </>
  );
}

beforeEach(() => {
  push.mockClear();
});

describe('useRoutedHashLinks', () => {
  it('sends same-page hash links through the router and moves focus to the section', async () => {
    const user = userEvent.setup();
    render(<Page />);
    await user.click(screen.getByRole('link', { name: 'About' }));

    expect(push).toHaveBeenCalledWith('#about');
    const section = screen.getByText('About me');
    expect(section).toHaveAttribute('tabindex', '-1');
    expect(section).toHaveFocus();
  });

  it('leaves modified clicks and links that leave the page alone', async () => {
    const user = userEvent.setup();
    render(<Page />);
    await user.keyboard('{Meta>}');
    await user.click(screen.getByRole('link', { name: 'About' }));
    await user.keyboard('{/Meta}');
    // jsdom can't navigate, so stop the other link's default action after the hook has seen the click.
    const stopNavigation = (event: MouseEvent) => event.preventDefault();
    window.addEventListener('click', stopNavigation);
    await user.click(screen.getByRole('link', { name: 'Elsewhere' }));
    window.removeEventListener('click', stopNavigation);

    expect(push).not.toHaveBeenCalled();
  });
});
