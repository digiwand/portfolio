import type { Page } from '@playwright/test';

import { getProject, type WorkProject } from '../../src/constants/work';
import { expect, test } from './fixtures';

const copper = getProject('copper-crm') as WorkProject;
const [first, second, third] = copper.images;

const viewer = (page: Page) => page.getByRole('dialog', { name: `${copper.name} screenshots` });
const shownImage = (page: Page) => viewer(page).locator('.work-lightbox-shot img');

async function openViewer(page: Page, alt = first.alt) {
  await page.goto(`/work/${copper.slug}`);
  await page.getByRole('button', { name: `${alt}, view larger` }).click();
  await expect(viewer(page)).toBeVisible();
}

test.describe('screenshot viewer', () => {
  test('opens on the clicked thumbnail with its caption, dots and count', async ({ page }) => {
    await openViewer(page, second.alt);
    await expect(shownImage(page)).toHaveAttribute('src', second.src);
    await expect(viewer(page).locator('.work-lightbox-caption')).toHaveText(second.alt);
    await expect(viewer(page).locator('.work-lightbox-count')).toHaveText('02 / 03');
    await expect(viewer(page).getByRole('button', { name: `Show ${second.alt}` })).toHaveAttribute('aria-current', 'true');
    await expect(viewer(page).getByRole('button', { name: /^Show / })).toHaveCount(3);
  });

  test('the arrows step through and wrap around', async ({ page }) => {
    await openViewer(page);
    await viewer(page).getByRole('button', { name: 'Previous screenshot' }).click();
    await expect(shownImage(page)).toHaveAttribute('src', third.src);
    await viewer(page).getByRole('button', { name: 'Next screenshot' }).click();
    await expect(shownImage(page)).toHaveAttribute('src', first.src);
    await expect(viewer(page).locator('.work-lightbox-count')).toHaveText('01 / 03');
  });

  test('a dot jumps to its screenshot', async ({ page }) => {
    await openViewer(page);
    await viewer(page).getByRole('button', { name: `Show ${third.alt}` }).click();
    await expect(shownImage(page)).toHaveAttribute('src', third.src);
  });

  test('the arrow keys step through', async ({ page }) => {
    await openViewer(page);
    await page.keyboard.press('ArrowRight');
    await expect(shownImage(page)).toHaveAttribute('src', second.src);
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await expect(shownImage(page)).toHaveAttribute('src', third.src);
  });

  test('Escape closes it', async ({ page }) => {
    await openViewer(page);
    await page.keyboard.press('Escape');
    await expect(viewer(page)).toBeHidden();
  });

  test('the close button closes it', async ({ page }) => {
    await openViewer(page);
    await viewer(page).getByRole('button', { name: 'Close' }).click();
    await expect(viewer(page)).toBeHidden();
  });

  test('a click on the blurred background closes it, a click on the screenshot does not', async ({ page }) => {
    await openViewer(page);
    await shownImage(page).click();
    await expect(viewer(page)).toBeVisible();

    await viewer(page).click({ position: { x: 8, y: 8 } });
    await expect(viewer(page)).toBeHidden();
  });

  test('gives focus back to the thumbnail when it closes', async ({ page }) => {
    await openViewer(page, third.alt);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button', { name: `${third.alt}, view larger` })).toBeFocused();
  });
});
