import { expect, test } from '@playwright/test';

test('the landing page shows Tessaly and says there is no release yet', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Run coding agents side by side');
  await expect(page.getByRole('note')).toContainText('No release yet');
  // Homebrew comes first among the install methods.
  await expect(page.locator('#install h3').first()).toContainText('Homebrew');
  await expect(page.getByRole('img', { name: /The Tessaly Home tab/ })).toBeVisible();
});

test('the landing page loads nothing from other sites', async ({ page }) => {
  const others: string[] = [];
  page.on('request', (r) => {
    if (new URL(r.url()).origin !== 'http://127.0.0.1:4321') others.push(r.url());
  });
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.getByRole('img', { name: /The Tessaly Home tab/ }).scrollIntoViewIfNeeded();
  await page.waitForLoadState('networkidle');
  expect(others).toEqual([]);
});

test('every link on the landing page to this site works', async ({ page, request }) => {
  await page.goto('/');
  const hrefs = await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''));
  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of new Set(hrefs)) {
    expect((await request.get(href)).status(), href).toBe(200);
  }
  for (const id of await page.locator('a[href^="#"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')))) {
    await expect(page.locator(id ?? '')).toHaveCount(1);
  }
});

test('the landing page fits a phone screen in light and dark mode', async ({ browser }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    const page = await browser.newPage({ viewport: { width: 360, height: 740 }, colorScheme });
    await page.goto('/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, colorScheme).toBeLessThanOrEqual(0);
    await page.close();
  }
});

test('planned features are marked Coming soon and link nowhere', async ({ page }) => {
  await page.goto('/');
  const soon = page.locator('#features li.soon');
  await expect(soon).toHaveCount(6);
  for (const card of await soon.all()) {
    await expect(card.getByText('Coming soon')).toBeVisible();
    await expect(card.locator('a')).toHaveCount(0);
  }
  // Shipped cards carry no tag.
  await expect(page.locator('#features li.card:not(.soon)').getByText('Coming soon')).toHaveCount(0);
});
