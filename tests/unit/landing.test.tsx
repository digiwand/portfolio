import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import About from 'components/site/About';
import Hero from 'components/site/Hero';
import SelectedWork from 'components/site/SelectedWork';
import SiteFooter from 'components/site/SiteFooter';
import SOCIAL from 'constants/social';
import { WORK_PROJECTS } from 'constants/work';

describe('Hero', () => {
  it('reads the split-letter headline as one sentence', () => {
    render(<Hero />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveAccessibleName('Secure systems, performant solutions.');
  });

  it('gives every headline letter its own place in the load wave', () => {
    const { container } = render(<Hero />);
    const letters = [...container.querySelectorAll<HTMLElement>('.iris-letter')];
    expect(letters.map((letter) => letter.textContent).join('')).toBe('Secure systems,performant solutions.');
    expect(letters.map((letter) => Number(letter.style.getPropertyValue('--n'))))
      .toEqual(letters.map((_, index) => index));
  });

  it('links to the work and contact sections and opens Tide Timers safely', () => {
    render(<Hero />);
    expect(screen.getByRole('link', { name: 'See my work' })).toHaveAttribute('href', '#work');
    expect(screen.getByRole('link', { name: 'Get in touch' })).toHaveAttribute('href', '#contact');
    const tide = screen.getByRole('link', { name: 'Tide Timers' });
    expect(tide).toHaveAttribute('href', 'https://tide.ariella.dev');
    expect(tide).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('shows a card for each project that has one, at most three', () => {
    const { container } = render(<Hero />);
    const expected = WORK_PROJECTS.filter((project) => project.heroCard).slice(0, 3);
    const cards = [...container.querySelectorAll('.hero-card')];
    expect(cards.map((card) => card.getAttribute('href'))).toEqual(expected.map((project) => `/work/${project.slug}`));
  });
});

describe('SelectedWork', () => {
  it('links a panel to every work page', () => {
    render(<SelectedWork />);
    const section = screen.getByRole('region', { name: 'Selected work' });
    const links = within(section).getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual(WORK_PROJECTS.map((project) => `/work/${project.slug}`));
  });
});

describe('About', () => {
  it('has a labelled section with the About heading', () => {
    render(<About />);
    expect(screen.getByRole('region', { name: /Remote since 2018/ })).toBeInTheDocument();
  });
});

describe('SiteFooter', () => {
  it('links the source and three social profiles in new tabs', () => {
    render(<SiteFooter />);
    expect(screen.getByRole('link', { name: 'Open source' })).toHaveAttribute('href', 'https://github.com/digiwand/portfolio');
    const social = screen.getByRole('navigation', { name: 'Social' });
    const links = within(social).getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href')))
      .toEqual([SOCIAL.linkedin.url, SOCIAL.github.url, SOCIAL.stackoverflow.url]);
    links.forEach((link) => expect(link).toHaveAttribute('rel', 'noopener noreferrer'));
  });

  it('shows the current year', () => {
    render(<SiteFooter />);
    expect(screen.getByText(new RegExp(`© ${new Date().getFullYear()} Ariella Vu`))).toBeInTheDocument();
  });
});
