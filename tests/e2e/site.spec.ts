import { WORK_PROJECTS } from '../../src/constants/work';
import { expect, test } from './fixtures';

test.describe('home page', () => {
  test('shows every section and the security headers', async ({ page }) => {
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    expect(response?.headers()['content-security-policy']).toContain("script-src 'self'");

    await expect(page).toHaveTitle('Ariella Vu · Software engineer');
    await expect(page.getByRole('heading', { name: 'Selected work' })).toBeVisible();
    await expect(page.locator('#about')).toBeAttached();
    await expect(page.getByRole('heading', { name: "Let's talk." })).toBeAttached();
  });

  test('has a panel for every project', async ({ page }) => {
    await page.goto('/');
    const work = page.locator('#work');
    for (const project of WORK_PROJECTS) {
      await expect(work.getByRole('link', { name: new RegExp(project.name) })).toHaveAttribute(
        'href',
        `/work/${project.slug}`,
      );
    }
  });

  test('keeps the chosen theme after a reload', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');
    await expect(html).not.toHaveAttribute('data-theme', 'dark');

    await page.getByRole('button', { name: 'Switch to dark mode' }).click();
    await expect(html).toHaveAttribute('data-theme', 'dark');

    await page.reload();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(page.getByRole('button', { name: 'Switch to light mode' })).toBeVisible();
  });
});

test.describe('navigation', () => {
  test('nav links scroll to their section', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Phones use the menu sheet, covered below.');
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main' });
    await nav.getByRole('link', { name: 'Contact' }).click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.locator('#contact')).toBeInViewport();
  });

  test('the phone menu opens, jumps to a section and closes', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'The menu button only shows on small screens.');
    await page.goto('/');
    await page.getByRole('button', { name: 'Menu' }).click();
    const sheet = page.getByRole('navigation', { name: 'Menu' });
    await sheet.getByRole('link', { name: 'About' }).click();
    await expect(sheet).toBeHidden();
    await expect(page).toHaveURL(/#about$/);
  });

  test('a work panel opens its case study, which links on to the next project', async ({ page }) => {
    const [first, second] = WORK_PROJECTS;
    await page.goto('/');
    await page.locator('#work').getByRole('link', { name: new RegExp(first.name) }).click();

    await expect(page).toHaveURL(`/work/${first.slug}`);
    await expect(page.getByRole('heading', { level: 1, name: first.name })).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Work' }))
      .toHaveAttribute('aria-current', 'location');

    await page.getByRole('navigation', { name: 'Projects' }).getByRole('link', { name: new RegExp(second.name) }).click();
    await expect(page).toHaveURL(`/work/${second.slug}`);
    await expect(page.getByRole('heading', { level: 1, name: second.name })).toBeVisible();
  });

  test('an unknown page shows the 404 page with a way home', async ({ page }) => {
    const response = await page.goto('/work/not-a-project');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'This page wandered off.' })).toBeVisible();
    await page.getByRole('link', { name: 'Head back home →' }).click();
    await expect(page).toHaveURL('/');
  });
});
