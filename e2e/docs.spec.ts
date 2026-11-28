import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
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
// Every feature page says which release first had the feature. Pages that
// describe no one feature are left out here.
const noFeature = new Set(['index', 'troubleshooting']);
const docsDir = 'src/content/docs/docs';
const files = readdirSync(docsDir, { recursive: true, encoding: 'utf8' }).filter((f) => /\.mdx?$/.test(f));

test('every feature docs page sets since', () => {
  expect(files.length).toBeGreaterThan(0);
  for (const file of files) {
    if (noFeature.has(file.replace(/\.mdx?$/, ''))) continue;
    const frontmatter = readFileSync(join(docsDir, file), 'utf8').split(/^---$/m)[1] ?? '';
    expect(frontmatter, `${file}: add "since: vX.Y.Z" to the frontmatter`).toMatch(/^since: v\d+\.\d+\.\d+$/m);
  }
});

test('a feature page shows the version it is available since, under its title', async ({ page }) => {
  await page.goto('/docs/workspaces/');
  const note = page.locator('h1 + .since');
  await expect(note).toHaveText('Available since v0.1.0');
  await expect(note.getByRole('link', { name: 'v0.1.0' })).toHaveAttribute('href', '/changelog/');
});

test('a page with no since shows no note', async ({ page }) => {
  await page.goto('/docs/troubleshooting/');
  await expect(page.locator('.since')).toHaveCount(0);
});
