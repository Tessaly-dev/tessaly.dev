import { expect, test } from '@playwright/test';
import { releases } from '../src/data/changelog';

test('the changelog lists each release, newest first, with a link to its GitHub release', async ({ page }) => {
  await page.goto('/changelog/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('What’s new in Tessaly');
  const headings = page.locator('.release-head h2');
  await expect(headings).toHaveCount(releases.length);
  for (const [i, release] of releases.entries()) {
    await expect(headings.nth(i)).toContainText(release.version);
    await expect(page.locator(`[id="${release.version}"]`).getByRole('link', { name: 'Release notes and downloads' })).toHaveAttribute(
      'href',
      `https://github.com/tessaly-dev/tessaly/releases/tag/${release.version}`,
    );
  }
});

test('release dates are in order and every entry has something to show', () => {
  const dates = releases.map((r) => r.date);
  expect([...dates].sort().reverse()).toEqual(dates);
  for (const r of releases) {
    expect(r.date, r.version).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(r.features.length + r.fixes.length, r.version).toBeGreaterThan(0);
  }
});

test('every link on the changelog to this site works', async ({ page, request }) => {
  await page.goto('/changelog/');
  const hrefs = await page.locator('main a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''));
  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of new Set(hrefs)) {
    const [path, hash] = href.split('#');
    expect((await request.get(path)).status(), href).toBe(200);
    if (hash) {
      await page.goto(href);
      await expect(page.locator(`[id="${hash}"]`), href).toHaveCount(1);
    }
  }
});

test('the nav links to the changelog', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Changelog' }).click();
  await expect(page).toHaveURL(/\/changelog\/$/);
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Changelog' })).toHaveAttribute('aria-current', 'page');
});

test('the changelog fits a phone screen in light and dark mode', async ({ browser }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    const page = await browser.newPage({ viewport: { width: 360, height: 740 }, colorScheme });
    await page.goto('/changelog/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, colorScheme).toBeLessThanOrEqual(0);
    await page.close();
  }
});
