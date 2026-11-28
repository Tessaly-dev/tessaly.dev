import { expect, test } from '@playwright/test';

test('the roadmap lists each release and never shows a date', async ({ page }) => {
  await page.goto('/roadmap/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('What Tessaly does today');
  for (const lane of ['Works today', 'Planned for v1.0', 'Planned for v1.1', 'Later']) {
    await expect(page.getByRole('heading', { level: 2, name: new RegExp(`^${lane.replace('.', '\\.')}`) })).toBeVisible();
  }
  const text = (await page.locator('main').innerText()).toLowerCase();
  expect(text).not.toMatch(/\b20\d\d\b|\bq[1-4]\b|january|february|march|april|june|july|august|september|october|november|december/);
});

test('only shipped roadmap items link to the docs', async ({ page }) => {
  await page.goto('/roadmap/');
  await expect(page.locator('.lane-today .item a')).toHaveCount(await page.locator('.lane-today .item').count());
  await expect(page.locator('.lane:not(.lane-today) .item a')).toHaveCount(0);
});

test('the roadmap shows how to request and build a feature', async ({ page }) => {
  await page.goto('/roadmap/');
  await expect(page.getByRole('link', { name: 'Request a feature on GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/tessaly-dev/tessaly/issues/new?template=feature_request.yml',
  );
  await expect(page.getByRole('link', { name: 'feature@tessaly.dev' })).toHaveAttribute('href', 'mailto:feature@tessaly.dev');
  await expect(page.getByRole('link', { name: 'Read the contributing guide' })).toHaveAttribute(
    'href',
    'https://github.com/tessaly-dev/tessaly/blob/main/CONTRIBUTING.md',
  );
});

test('the landing page and the nav link to the roadmap', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#features').getByRole('link', { name: 'See the full roadmap' })).toHaveAttribute('href', '/roadmap/');
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Roadmap' }).click();
  await expect(page).toHaveURL(/\/roadmap\/$/);
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Roadmap' })).toHaveAttribute('aria-current', 'page');
});

test('every link on the roadmap to this site works', async ({ page, request }) => {
  await page.goto('/roadmap/');
  const hrefs = await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''));
  for (const href of new Set(hrefs)) {
    const [path, hash] = href.split('#');
    expect((await request.get(path)).status(), href).toBe(200);
    if (hash) {
      await page.goto(href);
      await expect(page.locator(`[id="${hash}"]`), href).toHaveCount(1);
    }
  }
});

test('the roadmap fits a phone screen in light and dark mode', async ({ browser }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    const page = await browser.newPage({ viewport: { width: 360, height: 740 }, colorScheme });
    await page.goto('/roadmap/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, colorScheme).toBeLessThanOrEqual(0);
    await page.close();
  }
});
