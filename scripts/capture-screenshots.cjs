// SPDX-License-Identifier: Apache-2.0
const { chromium } = require('@playwright/test');
const { spawn, execFileSync } = require('node:child_process');
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');

// Usage: node scripts/capture-screenshots.cjs <path to tess binary>
//
// Runs tess serve on demo data only: a throwaway data folder, a demo repo,
// fake agents, a local bare repo as origin and a fake gh that "opens" a pull
// request and reports checks. Nothing touches your own repos, ~/.tessaly or
// GitHub. Saves light and dark PNGs into src/assets/screenshots/.
const bin = process.argv[2];
if (!bin) { console.error('Usage: node scripts/capture-screenshots.cjs <path to tess>'); process.exit(2); }
const out = path.resolve(__dirname, '../src/assets/screenshots');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// The temp folder name is random, so screenshots show these paths instead.
const SHOWN_ROOT = '/home/you/code';
const SHOWN_BIN = '/usr/local/bin';

function write(file, text, mode = 0o644) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text, { mode });
}

function setup(root) {
  const home = path.join(root, 'home');
  fs.mkdirSync(home, { mode: 0o700 });
  const userHome = path.join(root, 'user');
  // origin looks like GitHub, so Tessaly offers pull requests, but pushes go
  // to a local bare repo.
  write(path.join(userHome, '.gitconfig'), '[user]\n\tname = Demo\n\temail = demo@example.com\n' +
    `[url "${path.join(root, 'origin.git')}"]\n\tpushInsteadOf = https://github.com/demo/web-app.git\n`);

  // A demo agent: prints a short session, edits a file, then waits for you.
  const agent = path.join(root, 'agent.sh');
  write(agent, `#!/bin/sh
echo "Task: $1"
echo
echo "Reading src/auth/session.ts"
echo "Reading src/auth/login.ts"
echo "Found it: the session cookie is set before the redirect."
echo "Editing src/auth/login.ts"
cat > src/auth/login.ts <<'EOF'
import { redirect } from "./redirect";
import { setSession } from "./session";

export async function login(user: string, next: string) {
  const session = await setSession(user);
  // Redirect only once the cookie is set, so the next page sees it.
  await session.saved;
  return redirect(next);
}
EOF
echo "Running npm test -- auth"
echo "  PASS  src/auth/login.test.ts (12 tests)"
echo
echo "Done. Should I also add a test for an expired session? (y/n)"
exec cat
`, 0o755);
  const busy = path.join(root, 'busy.sh');
  write(busy, `#!/bin/sh
echo "Task: $1"; i=0; while true; do i=$((i+1)); echo "Checking package $i of 84"; sleep 1; done
`, 0o755);
  // A chat agent: fakeacp, the scripted ACP agent from the main repo.
  const fakeacp = path.join(root, 'fakeacp');
  execFileSync('go', ['build', '-o', fakeacp, './internal/chat/fakeacp'], { cwd: path.resolve(bin, '../..'), stdio: 'inherit' });
  write(path.join(home, 'config.toml'),
    `[agents.agent]\ncommand = ["${agent}", "{prompt}"]\n[agents.busy]\ncommand = ["${busy}", "{prompt}"]\n` +
    `[agents.gemini]\ncommand = ["${fakeacp}"]\nchat = true\n`, 0o600);

  // A fake gh: "opens" a pull request and reports three checks.
  const fakeBin = path.join(root, 'bin');
  // Fake claude and codex, so Settings lists them as found on this machine.
  // claude-agent-acp makes Claude Code show as a chat agent. Codex has no
  // adapter here, so Settings shows how to install it.
  for (const cli of ['claude', 'claude-agent-acp', 'codex']) write(path.join(fakeBin, cli), '#!/bin/sh\necho "$1"\nexec cat\n', 0o755);
  write(path.join(fakeBin, 'gh'), `#!/bin/sh
case "$1 $2" in
  "pr create") cat >/dev/null; echo "https://github.com/demo/web-app/pull/42" ;;
  "pr view") case "$*" in
    *statusCheckRollup*) echo '{"state":"OPEN","mergeable":"MERGEABLE","headRefOid":"0123456789abcdef0123456789abcdef01234567","statusCheckRollup":[{"__typename":"CheckRun","name":"lint","status":"COMPLETED","conclusion":"SUCCESS","detailsUrl":"https://github.com/demo/web-app/actions/runs/1"},{"__typename":"CheckRun","name":"test (ubuntu)","status":"COMPLETED","conclusion":"FAILURE","detailsUrl":"https://github.com/demo/web-app/actions/runs/2"},{"__typename":"CheckRun","name":"test (macos)","status":"IN_PROGRESS","conclusion":"","detailsUrl":"https://github.com/demo/web-app/actions/runs/3"}]}' ;;
    *) echo "https://github.com/demo/web-app/pull/42" ;;
  esac ;;
  "pr checks") echo '[{"name":"lint","bucket":"pass","link":"https://github.com/demo/web-app/actions/runs/1"},{"name":"test (ubuntu)","bucket":"fail","link":"https://github.com/demo/web-app/actions/runs/2"},{"name":"test (macos)","bucket":"pending","link":"https://github.com/demo/web-app/actions/runs/3"}]'; exit 1 ;;
  *) echo "fake gh: $*" >&2; exit 1 ;;
esac
`, 0o755);

  // The demo repo, with a local bare repo as its origin.
  const code = path.join(root, 'code');
  const repo = path.join(code, 'web-app');
  const origin = path.join(root, 'origin.git');
  const git = (cwd, ...a) => execFileSync('git', ['-c', 'user.name=Demo', '-c', 'user.email=demo@example.com', ...a], { cwd, stdio: 'pipe' });
  fs.mkdirSync(repo, { recursive: true });
  git(root, 'init', '-q', '--bare', origin);
  git(repo, 'init', '-q', '-b', 'main');
  write(path.join(repo, 'src/auth/login.ts'), `import { redirect } from "./redirect";
import { setSession } from "./session";

export async function login(user: string, next: string) {
  setSession(user);
  return redirect(next);
}
`);
  write(path.join(repo, 'README.md'), '# web-app\n');
  git(repo, 'add', '.');
  git(repo, 'commit', '-q', '-m', 'first');
  git(repo, 'remote', 'add', 'origin', 'https://github.com/demo/web-app.git');
  git(repo, 'push', '-q', origin, 'main');
  return { home, userHome, fakeBin, code, repo };
}

(async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'tess-shot-'));
  const { home, userHome, fakeBin, code, repo } = setup(root);
  const port = 47999, url = `http://localhost:${port}`;
  const env = { ...process.env, TESSALY_HOME: home, HOME: userHome, PATH: `${fakeBin}:${process.env.PATH}` };
  const proc = spawn(bin, ['serve', '--port', String(port)], { env, stdio: 'ignore' });
  try {
    for (let i = 0; i < 100; i++) { try { if ((await fetch(url + '/healthz')).ok) break; } catch {} await sleep(100); }
    const token = fs.readFileSync(path.join(home, 'token'), 'utf8').trim();
    const browser = await chromium.launch(process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {});
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 760 }, deviceScaleFactor: 2 });
    const page = await ctx.newPage();

    // shot saves a light and a dark PNG: the whole page, the top `height`
    // pixels of it, or one element with a margin around it.
    const shot = async (name, { el, height } = {}) => {
      await page.mouse.move(0, 0);
      await page.evaluate((pairs) => {
        for (const [from, to] of pairs) {
          const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          for (let n = w.nextNode(); n; n = w.nextNode()) if (n.nodeValue.includes(from)) n.nodeValue = n.nodeValue.split(from).join(to);
          for (const i of document.querySelectorAll('input')) if (i.value.includes(from)) i.value = i.value.split(from).join(to);
        }
      }, [[code, SHOWN_ROOT], [fakeBin, SHOWN_BIN], [root, '/home/you']]);
      for (const scheme of ['light', 'dark']) {
        await page.emulateMedia({ colorScheme: scheme });
        await sleep(400);
        let clip;
        if (el) {
          // Page coordinates, since a full-page clip ignores scrolling.
          const b = await el.evaluate((n) => { const r = n.getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height }; });
          const m = 16;
          clip = { x: Math.max(0, b.x - m), y: Math.max(0, b.y - m), width: b.width + 2 * m, height: b.height + 2 * m };
        } else if (height) {
          clip = { x: 0, y: 0, width: 1280, height };
        }
        await page.screenshot({ path: path.join(out, `${name}-${scheme}.png`), clip, fullPage: Boolean(el) });
      }
      await page.emulateMedia({ colorScheme: 'light' });
    };

    const menu = (name) => page.getByRole('navigation', { name: 'Main menu' }).getByRole('button', { name: new RegExp(`^${name}`) });
    const section = async (name) => {
      await menu('Settings').click();
      await page.getByRole('navigation', { name: 'Settings sections' }).getByRole('button', { name }).click();
    };
    const crumbs = page.getByRole('navigation', { name: 'Breadcrumb' });

    // Sign-in page, before signing in.
    await page.goto(url);
    await page.getByRole('heading', { name: 'Sign in' }).waitFor();
    await shot('sign-in', { height: 480 });

    // First run: nothing set up yet, so Home shows the setup steps.
    await page.goto(`${url}/#token=${token}`);
    await page.getByRole('heading', { name: 'Welcome to Tessaly' }).waitFor();
    // A build from source sees the last release as newer. Keep the notice out.
    await sleep(1000);
    const dismiss = page.getByRole('button', { name: 'Dismiss' });
    if (await dismiss.count()) await dismiss.click();
    await shot('first-run');

    await section('Sign-in and passkeys');
    await page.getByRole('heading', { name: 'Passkeys' }).waitFor();
    await shot('passkeys', { height: 520 });

    await section('Notifications');
    await page.getByRole('button', { name: 'Turn on for this browser' }).waitFor();
    await shot('notifications', { height: 520 });

    // Settings: add claude in one click, so codex still shows as found.
    await section('Agents');
    const agents = page.getByRole('region', { name: 'Agents' });
    await agents.getByRole('button', { name: 'Add Claude Code', exact: true }).click();
    await agents.getByRole('list', { name: 'Agents' }).getByText('claude', { exact: true }).waitFor();
    await shot('agents', { el: agents });

    await menu('Repositories').click();
    await page.getByLabel('Repository folder').fill(repo);
    await page.getByRole('button', { name: 'Add repository' }).click();
    await page.getByRole('listitem').filter({ hasText: repo }).waitFor();
    await page.getByLabel('Repository folder').fill('');
    await shot('repositories', { height: 460 });

    // make creates a workspace. With a task it starts agentName on it.
    const make = async (name, agentName, task, stop) => {
      await page.getByRole('complementary').getByRole('button', { name: 'New workspace' }).click();
      if (task) await page.getByLabel('What should the agent do?').fill(task);
      await page.getByText('More options').click();
      await page.getByLabel('Workspace name').fill(name);
      if (agentName) await page.getByRole('radio', { name: agentName, exact: true }).check();
      await page.getByRole('button', { name: task ? 'Create and start agent' : 'Create without starting' }).click();
      await crumbs.getByText(name, { exact: true }).waitFor();
      if (!task) return;
      await sleep(1500);
      if (stop) { await page.getByRole('button', { name: 'Stop agent' }).click(); await sleep(800); }
    };

    await page.getByRole('complementary').getByRole('button', { name: 'New workspace' }).click();
    await page.getByLabel('What should the agent do?').fill('Fix the login redirect loop after a session expires. Add a test for it.');
    await shot('new-workspace');

    await make('write-docs');
    await make('add-dark-mode', 'agent', 'Add a dark mode toggle to the settings menu.', true);

    // Review the stopped workspace's changes, then open its pull request.
    await page.getByRole('tab', { name: 'Changes' }).click();
    const changes = page.getByRole('region', { name: 'Changes' });
    await changes.getByText('src/auth/login.ts').first().waitFor();
    await shot('changes', { el: changes });
    await page.getByRole('tab', { name: 'Pull request' }).click();
    const ship = page.getByRole('region', { name: 'Pull request' });
    await ship.getByLabel('Description').fill('Adds a dark mode toggle to the settings menu.');
    await shot('open-pull-request', { el: ship });
    await ship.getByRole('button', { name: 'Open pull request' }).click();
    await ship.getByRole('region', { name: 'Checks' }).waitFor({ timeout: 15000 });
    await sleep(500);
    await shot('pull-request-checks', { el: ship });

    await make('update-deps', 'busy', 'Update the dependencies.');
    await make('fix-login', 'agent', 'Fix the login redirect loop after a session expires.');
    await sleep(7000);
    await menu('Home').click();
    await page.getByRole('button', { name: 'Reply: fix-login' }).waitFor();
    await shot('home');

    // The command bar, searching for a workspace, and the shortcut list.
    await page.keyboard.press('Control+k');
    await page.getByRole('combobox').fill('fix');
    await shot('command-bar');
    await page.keyboard.press('Escape');
    await page.keyboard.press('?');
    await page.getByRole('dialog', { name: 'Keyboard shortcuts' }).waitFor();
    await shot('shortcuts');
    await page.keyboard.press('Escape');

    // The workspace that waits for a reply: its terminal and message box.
    await page.getByRole('button', { name: 'Reply: fix-login' }).click();
    await page.getByLabel('Message to agent').waitFor();
    await page.getByRole('group', { name: 'View' }).getByRole('button', { name: 'Terminal' }).click();
    await sleep(1500);
    await shot('workspace');

    // A chat agent: an edit with its diff, then a permission request.
    await make('fix-cookie', 'gemini', 'Please edit the login so the session cookie is cleared.');
    const box = page.getByLabel('Message to gemini');
    await box.fill('Now run the tests, and ask me first.');
    await box.press('Enter');
    const chat = page.getByRole('region', { name: 'Chat with gemini' });
    await chat.getByRole('button', { name: 'Allow once' }).waitFor();
    await sleep(500);
    await shot('chat', { el: chat });

    // Typing a slash offers the agent's commands.
    await chat.getByRole('button', { name: 'Allow once' }).click();
    await chat.getByRole('button', { name: 'Send' }).waitFor();
    await box.fill('/');
    await chat.getByRole('listbox', { name: 'Commands' }).waitFor();
    await shot('chat-commands', { el: chat });

    await menu('Home').click();
    await page.getByRole('button', { name: 'Board' }).click();
    await sleep(800);
    await shot('board', { height: 520 });

    await browser.close();
  } finally {
    proc.kill('SIGTERM');
  }
})().catch((e) => { console.error(e); process.exit(1); });
