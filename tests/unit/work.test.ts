import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import TECH from 'constants/tech';
import {
  WORK_PROJECTS, getNextProject, getProject, highlightText,
} from 'constants/work';

describe('work data', () => {
  it('has unique, URL-safe slugs', () => {
    const slugs = WORK_PROJECTS.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((slug) => expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
  });

  it.each(WORK_PROJECTS)('$name lists only tools that exist in TECH', (project) => {
    project.techKeys.forEach((key) => expect(TECH).toHaveProperty(key));
  });

  it.each(WORK_PROJECTS)('$name has the copy its pages need', (project) => {
    expect(project.name).not.toBe('');
    expect(project.summary).not.toBe('');
    expect(project.intro).not.toBe('');
    expect(project.facts.length).toBeGreaterThan(0);
    expect(project.highlights.length).toBeGreaterThan(0);
  });

  it.each(WORK_PROJECTS)('$name screenshots exist in public/ and have alt text', (project) => {
    project.images.forEach((image) => {
      expect(image.alt.trim()).not.toBe('');
      expect(existsSync(join(process.cwd(), 'public', image.src))).toBe(true);
    });
  });

  it('finds a project by slug', () => {
    expect(getProject('copper-crm')?.name).toBe('Copper CRM');
    expect(getProject('missing')).toBeUndefined();
  });

  it('orders "Next" through every project and wraps back to the first', () => {
    const last = WORK_PROJECTS[WORK_PROJECTS.length - 1];
    expect(getNextProject(WORK_PROJECTS[0].slug)).toBe(WORK_PROJECTS[1]);
    expect(getNextProject(last.slug)).toBe(WORK_PROJECTS[0]);
  });

  it('reads a highlight as plain text, with or without its link', () => {
    expect(highlightText('Fixed a bug')).toBe('Fixed a bug');
    expect(highlightText({ text: 'Built safeguards,', link: { label: 'see the write-up', href: 'https://example.com' } }))
      .toBe('Built safeguards, see the write-up');
  });

  it.each(WORK_PROJECTS)('$name links highlight evidence over https', (project) => {
    project.highlights.forEach((item) => {
      if (typeof item !== 'string') expect(item.link.href).toMatch(/^https:\/\//);
    });
  });
});
