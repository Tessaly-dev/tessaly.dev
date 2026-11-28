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
