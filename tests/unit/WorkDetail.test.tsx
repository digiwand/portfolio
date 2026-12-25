import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import WorkDetail from 'components/site/WorkDetail';
import TECH from 'constants/tech';
import { getNextProject, getProject, type WorkProject } from 'constants/work';
import { getStaticPaths, getStaticProps } from '../../src/pages/work/[slug]';

const copper = getProject('copper-crm') as WorkProject;
const metamask = getProject('metamask') as WorkProject;

describe('WorkDetail', () => {
  it('shows the intro, dates and facts', () => {
    render(<WorkDetail project={copper} />);
    expect(screen.getByRole('heading', { level: 1, name: 'Copper CRM' })).toBeInTheDocument();
    expect(screen.getByText(copper.dates)).toBeInTheDocument();
    copper.facts.forEach((fact) => {
      expect(screen.getByText(fact.label).tagName).toBe('DT');
      expect(screen.getByText(fact.value).tagName).toBe('DD');
    });
  });

  it('lists the highlights and links each tool', () => {
    render(<WorkDetail project={copper} />);
    const highlights = screen.getByRole('heading', { name: copper.highlightsHeading }).nextElementSibling as HTMLElement;
    expect(within(highlights).getAllByRole('listitem')).toHaveLength(copper.highlights.length);

    const tools = screen.getByRole('heading', { name: 'Tools' }).nextElementSibling as HTMLElement;
    const links = within(tools).getAllByRole('link');
    expect(links).toHaveLength(copper.techKeys.length);
    expect(links[0]).toHaveAttribute('href', TECH[copper.techKeys[0]].href);
    expect(links[0]).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('shows a Screens section only when the project has screenshots', () => {
    const { unmount } = render(<WorkDetail project={copper} />);
    expect(screen.getByRole('heading', { name: 'Screens' })).toBeInTheDocument();
    unmount();

    render(<WorkDetail project={metamask} />);
    expect(screen.queryByRole('heading', { name: 'Screens' })).not.toBeInTheDocument();
  });

  it('shows Results only when results are written', () => {
    const { unmount } = render(<WorkDetail project={copper} />);
    expect(screen.queryByRole('heading', { name: 'Results' })).not.toBeInTheDocument();
    unmount();

    render(<WorkDetail project={{ ...copper, results: 'Shipped on time.' }} />);
    expect(screen.getByRole('heading', { name: 'Results' })).toBeInTheDocument();
    expect(screen.getByText('Shipped on time.')).toBeInTheDocument();
  });

  it('links the project site when there is one', () => {
    render(<WorkDetail project={getProject('tide-timers') as WorkProject} />);
    expect(screen.getByRole('link', { name: 'Open Tide Timers' })).toHaveAttribute('href', 'https://tide.ariella.dev');
  });

  it('links back to all work and on to the next project', () => {
    render(<WorkDetail project={copper} />);
    const pager = screen.getByRole('navigation', { name: 'Projects' });
    const next = getNextProject(copper.slug);
    expect(within(pager).getByRole('link', { name: '← All work' })).toHaveAttribute('href', '/#work');
    expect(within(pager).getByRole('link', { name: new RegExp(`${next.name} →$`) }))
      .toHaveAttribute('href', `/work/${next.slug}`);
  });
});

describe('work/[slug] page data', () => {
  it('builds one page per project and no others', async () => {
    const { paths, fallback } = await getStaticPaths({});
    expect(fallback).toBe(false);
    expect(paths).toEqual([
      { params: { slug: 'metamask' } },
      { params: { slug: 'tide-timers' } },
      { params: { slug: 'copper-crm' } },
      { params: { slug: 'wayvia' } },
    ]);
  });

  it('returns 404 for an unknown slug', async () => {
    expect(await getStaticProps({ params: { slug: 'nope' } })).toEqual({ notFound: true });
    expect(await getStaticProps({ params: { slug: 'wayvia' } })).toEqual({ props: { slug: 'wayvia' } });
  });
});
