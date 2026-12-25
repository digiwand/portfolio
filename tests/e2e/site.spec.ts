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
    // Its name flips between Menu and Close menu, so it's found by the menu it controls.
    const menuButton = page.locator('button[aria-controls="site-menu"]');
    await menuButton.click();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    const sheet = page.getByRole('navigation', { name: 'Menu' });
    await sheet.getByRole('link', { name: 'About' }).click();
    // The menu stays mounted to animate out, so it is checked by its state rather than by being removed.
    await expect(page.locator('.menu-layer')).toHaveAttribute('data-open', 'false');
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await expect(page).toHaveURL(/#about$/);
  });

  test('a work panel opens its work page, which links on to the next project', async ({ page }) => {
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

  test('a new page opens at the top, and "All work" lands on Selected work', async ({ page }) => {
    const [first, second] = WORK_PROJECTS;
    const scroller = page.locator('#site-scroll');
    await page.goto(`/work/${first.slug}`);
    const pager = page.getByRole('navigation', { name: 'Projects' });
    await pager.scrollIntoViewIfNeeded();
    expect(await scroller.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);

    await pager.getByRole('link', { name: new RegExp(second.name) }).click();
    await expect(page).toHaveURL(`/work/${second.slug}`);
    await expect.poll(() => scroller.evaluate((element) => element.scrollTop)).toBe(0);

    await page.getByRole('navigation', { name: 'Projects' }).getByRole('link', { name: '← All work' }).click();
    await expect(page).toHaveURL(/\/#work$/);
    await expect(page.getByRole('heading', { name: 'Selected work' })).toBeInViewport();
  });

  test('the bar attaches once the page container scrolls', async ({ page }) => {
    await page.goto('/');
    const wrap = page.locator('.site-header-wrap');
    await expect(wrap).toHaveAttribute('data-attached', 'false');
    await page.locator('#site-scroll').evaluate((element) => element.scrollTo({ top: 400, behavior: 'instant' }));
    await expect(wrap).toHaveAttribute('data-attached', 'true');
  });

  test('an unknown page shows the 404 page with a way home', async ({ page }) => {
    const response = await page.goto('/work/not-a-project');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'This page wandered off.' })).toBeVisible();
    await page.getByRole('link', { name: 'Head back home →' }).click();
    await expect(page).toHaveURL('/');
  });
});

test.describe('contact form', () => {
  test('the Timeline dropdown works with the keyboard', async ({ page }) => {
    await page.goto('/#contact');
    await page.getByRole('button', { name: 'A project' }).click();
    const timeline = page.getByRole('combobox', { name: 'Timeline' });
    await expect(timeline).toHaveText('In the next month');

    await timeline.focus();
    await page.keyboard.press('ArrowDown');
    await expect(timeline).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('End');
    await page.keyboard.press('Enter');
    await expect(timeline).toHaveAttribute('aria-expanded', 'false');
    await expect(timeline).toHaveText('Just exploring');
  });
});
