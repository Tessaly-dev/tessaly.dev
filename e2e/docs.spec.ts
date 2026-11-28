import { expect, test } from '@playwright/test';

// Each docs screenshot ships in a light and a dark version, and only the one
// for the current theme shows.
for (const scheme of ['light', 'dark'] as const) {
  test(`docs screenshots follow the ${scheme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto('/docs/home-and-board/');
    // The hidden one is left out of the accessibility tree.
    const shown = page.getByRole('img', { name: 'The Board tab with a column for each stage' });
    await expect(shown).toHaveCount(1);
    await shown.scrollIntoViewIfNeeded();
    await expect(shown).toHaveJSProperty('complete', true);
    expect(await shown.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    expect(await shown.getAttribute('src')).toContain(`board-${scheme}`);
  });
}

test('the updates page is in the sidebar and links to the changelog', async ({ page }) => {
  await page.goto('/docs/');
  await page.getByRole('link', { name: 'Updates', exact: true }).first().click();
  await expect(page).toHaveURL(/\/docs\/updates\/$/);
  await expect(page.getByRole('heading', { name: 'Turn it off' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'changelog' }).first()).toHaveAttribute('href', 'https://tessaly.dev/changelog/');
});
