// SPDX-License-Identifier: Apache-2.0
const { chromium } = require('@playwright/test');
const { spawn, execFileSync } = require('node:child_process');
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
// Usage: node scripts/capture-screenshots.cjs <path to tess binary>
// Runs tess serve with a demo repo and two fake agents, then saves light and
// dark screenshots of the Home tab into src/assets/screenshots/.
const bin = process.argv[2];
if (!bin) { console.error("Usage: node scripts/capture-screenshots.cjs <path to tess>"); process.exit(2); }
const out = path.resolve(__dirname, '../src/assets/screenshots');
(async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'tess-shot-'));
  const home = path.join(root, 'home'); fs.mkdirSync(home, { mode: 0o700 });
  const agent = path.join(root, 'agent.sh');
  fs.writeFileSync(agent, `#!/bin/sh
echo "Task: $1"
echo
echo "Reading src/auth/session.ts"
echo "Reading src/auth/login.ts"
echo "Found it: the session cookie is set before the redirect."
echo "Editing src/auth/login.ts"
echo "Running npm test -- auth"
echo "  PASS  src/auth/login.test.ts (12 tests)"
echo
echo "Done. Should I also add a test for an expired session? (y/n)"
exec cat
`, { mode: 0o755 });
  const busy = path.join(root, 'busy.sh');
  fs.writeFileSync(busy, `#!/bin/sh
echo "Task: $1"; i=0; while true; do i=$((i+1)); echo "Checking package $i of 84"; sleep 1; done
`, { mode: 0o755 });
  fs.writeFileSync(path.join(home, 'config.toml'),
    `[agents.agent]\ncommand = ["${agent}", "{prompt}"]\n[agents.busy]\ncommand = ["${busy}", "{prompt}"]\n`, { mode: 0o600 });
  const repo = path.join(root, 'web-app'); fs.mkdirSync(repo);
  const git = (...a) => execFileSync('git', ['-c', 'user.name=Demo', '-c', 'user.email=demo@example.com', ...a], { cwd: repo });
  git('init', '-q'); git('commit', '-q', '--allow-empty', '-m', 'first');
  const port = 47999, url = `http://127.0.0.1:${port}`;
  const proc = spawn(bin, ['serve', '--port', String(port)], { env: { ...process.env, TESSALY_HOME: home }, stdio: 'ignore' });
  for (let i = 0; i < 100; i++) { try { if ((await fetch(url + '/healthz')).ok) break; } catch {} await new Promise(r => setTimeout(r, 100)); }
  const token = fs.readFileSync(path.join(home, 'token'), 'utf8').trim();
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 760 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto(`${url}/#token=${token}`);
  await page.getByRole('button', { name: 'Sign out' }).waitFor();
  await page.getByRole('tab', { name: 'Repositories' }).click();
  await page.getByLabel('Repository folder').fill(repo);
  await page.getByRole('button', { name: 'Add repository' }).click();
  await page.getByRole('listitem').filter({ hasText: repo }).waitFor();
  await page.getByRole('tab', { name: 'Home' }).click();
  const make = async (name, agentName, prompt, stop) => {
    const nb = page.getByRole('button', { name: 'New workspace' });
    if (await nb.isVisible()) await nb.click();
    await page.getByLabel('Workspace name').fill(name);
    await page.getByRole('button', { name: 'Create workspace' }).click();
    const d = page.getByRole('region', { name: 'Workspace' });
    await d.getByRole('heading', { name }).waitFor();
    if (!agentName) return;
    const sel = d.getByLabel('Agent'); if (await sel.count()) await sel.selectOption(agentName);
    await d.getByLabel('Prompt').fill(prompt);
    await d.getByRole('button', { name: 'Start agent' }).click();
    await page.waitForTimeout(1500);
    if (stop) { await d.getByRole('button', { name: 'Stop agent' }).click(); await page.waitForTimeout(800); }
  };
  await make('write-docs');
  await make('add-dark-mode', 'agent', 'add a dark mode toggle', true);
  await make('update-deps', 'busy', 'update dependencies');
  await make('fix-login', 'agent', 'fix the login redirect loop');
  await page.waitForTimeout(7000);
  await page.getByRole('region', { name: 'Needs your input' }).getByText('fix-login').click();
  await page.waitForTimeout(1500);
  await page.mouse.move(0, 0);
  await page.screenshot({ path: path.join(out, 'home-light.png') });
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(out, 'home-dark.png') });
  await browser.close(); proc.kill('SIGTERM');
})().catch(e => { console.error(e); process.exit(1); });
