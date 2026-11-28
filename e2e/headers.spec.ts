import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

// The preview server does not read public/_headers, so this test adds the
// headers from its "/*" block to every response, as Cloudflare does. Then it
// checks that the pages and docs search run without breaking the CSP.
function headersForAllPaths(): Record<string, string> {
  const headers: Record<string, string> = {};
  let inAll = false;
  for (const line of readFileSync('public/_headers', 'utf8').split('\n')) {
    if (line.trim() === '' || line.startsWith('#')) continue;
    if (!line.startsWith(' ')) {
      inAll = line.trim() === '/*';
      continue;
    }
    if (inAll) {
      const i = line.indexOf(':');
      headers[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
  }
  return headers;
}

test('the headers file sets a strict CSP and the usual security headers', () => {
  const h = headersForAllPaths();
  expect(h['Content-Security-Policy']).toContain("default-src 'self'");
  expect(h['Content-Security-Policy']).toContain("frame-ancestors 'none'");
  expect(h['Content-Security-Policy']).not.toMatch(/https?:/);
  expect(h['Strict-Transport-Security']).toContain('max-age=');
  expect(h['X-Content-Type-Options']).toBe('nosniff');
  expect(h['Referrer-Policy']).toBeTruthy();
});

test('pages and docs search run under the CSP', async ({ page }) => {
  const extra = headersForAllPaths();
  await page.route('**/*', async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, headers: { ...response.headers(), ...extra } });
  });
  const violations: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error' && /Content Security Policy/i.test(m.text())) violations.push(m.text());
  });
  page.on('pageerror', (e) => violations.push(e.message));

  for (const path of ['/', '/roadmap/', '/docs/', '/docs/install/']) {
    await page.goto(path, { waitUntil: 'networkidle' });
  }
  // Pagefind loads its index and WebAssembly when you search.
  await page.getByRole('button', { name: 'Search' }).first().click();
  await page.getByRole('dialog', { name: 'Search' }).getByRole('textbox', { name: 'Search' }).fill('passkey');
  await expect(page.locator('.pagefind-ui__result').first()).toBeVisible();
  // Theme and sidebar state come from Starlight's inline scripts.
  await expect(page.locator('html')).toHaveAttribute('data-theme', /light|dark/);
  expect(violations).toEqual([]);
  // Search keeps fetching index chunks after the checks pass. Stop routing
  // so a fetch still in flight when the page closes does not fail the test.
  await page.unrouteAll({ behavior: 'ignoreErrors' });
});
