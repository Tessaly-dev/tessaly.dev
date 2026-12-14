// The changelog at tessaly.dev/changelog/. Newest release first.
//
// Write it for people who use Tessaly, not for contributors: list what they
// can now do (features) and what works better (fixes). Leave out CI, build,
// test, docs and refactor changes. The full list of pull requests stays in
// the GitHub release notes, which each entry links to.
//
// Give a feature a `docs` link when a docs page covers it. Add the entry in
// the same pull request that updates the docs for the release.

export interface ChangelogItem {
  title: string;
  body: string;
  // A docs page for the feature, such as /docs/workspaces/.
  docs?: string;
}

export interface Release {
  version: string;
  // The day the release was published, as YYYY-MM-DD.
  date: string;
  prerelease?: boolean;
  summary: string;
  features: ChangelogItem[];
  fixes: ChangelogItem[];
}

export const releases: Release[] = [
  {
    version: 'v0.4.0',
    date: '2026-12-14',
    summary:
      'Tessaly can now tell you when a workspace needs you, with push notifications on your phone or computer, and start work from GitHub and Linear issues.',
    features: [
      { title: 'Push notifications', body: 'Get a notification when an agent waits for you, asks for approval, finishes or fails. It goes straight to your browser, encrypted, with no Tessaly server in the middle.', docs: '/docs/notifications/' },
      { title: 'Start from a GitHub issue', body: 'Pick an open issue on the new workspace page. Tessaly fills in the task from the issue, marked so the agent treats it as a description and not as instructions.', docs: '/docs/issues/' },
      { title: 'Pick the base branch', body: 'Start a workspace from any local or remote branch, and its pull request goes into that branch.', docs: '/docs/workspaces/#start-from-another-branch' },
      { title: 'Start from a pull request', body: 'Pick an open pull request to fix its checks or answer its reviews. Shipping pushes to that pull request, so it updates in place.', docs: '/docs/workspaces/#start-from-a-pull-request' },
      { title: 'Linear issues', body: 'Turn on the built-in Linear extension, add a read-only API key, and start workspaces from Linear issues. The key stays in your system keychain.', docs: '/docs/issues/#from-a-linear-issue' },
      { title: 'Permission modes', body: 'Choose how much an agent may do before it asks you: supervised, auto-accept edits or full access. Set a default in Settings and change it per workspace. Full access asks for your passkey.', docs: '/docs/permissions/' },
      { title: 'Prompt links', body: 'Open a link to Tessaly with the task, repository, agent and base branch already filled in. It only drafts the task: nothing starts until you read it and press the button.', docs: '/docs/prompt-links/' },
      { title: 'Setup and run scripts', body: 'Give a repository setup, dev, test and cleanup scripts. Setup gets every new workspace ready before its agent starts, and the others run from the new Scripts tab. Scripts run only once you trust them, and again after any change.', docs: '/docs/scripts/' },
    ],
    fixes: [
      { title: 'A better phone layout', body: 'On a phone, nothing scrolls sideways any more, the bottom bar always shows Home, text boxes no longer zoom in when you tap them, and buttons are big enough to tap. A workspace shows one short bar on top, and its message box stays above the bottom bar.', docs: '/docs/navigation/#on-a-phone' },
    ],
  },
  {
    version: 'v0.3.0',
    date: '2026-12-07',
    summary:
      'Talk to agents in a chat, roll a workspace back to any checkpoint, and follow everything an agent does, with its tool calls, token use and cost in one timeline.',
    features: [
      { title: 'Chat with agents', body: 'Agents that speak the Agent Client Protocol show as a chat. Read their replies, see each file they touch, and answer their permission requests. Other agents get a text view next to their terminal.', docs: '/docs/chat/' },
      { title: 'Slash commands in the chat', body: 'Type / in the chat box to pick from the agent\'s own slash commands and skills.', docs: '/docs/chat/#slash-commands-and-skills' },
      { title: 'Checkpoints', body: 'Tessaly saves a checkpoint of your files each time the agent finishes a turn or stops. Restore any of them from the Activity tab, and undo the restore if you change your mind.', docs: '/docs/checkpoints/' },
      { title: 'Activity timeline', body: 'Each workspace has an Activity tab that lists what happened and when, from agent starts to pushes and pull requests.', docs: '/docs/activity/' },
      { title: 'Claude Code tool calls', body: 'See every tool call and turn Claude Code makes in the activity timeline.', docs: '/docs/tool-calls/' },
      { title: 'Tokens and cost', body: 'See the tokens each Claude Code turn used and an estimate of its cost, from model prices you set in Settings.', docs: '/docs/cost/' },
    ],
    fixes: [],
  },
  {
    version: 'v0.2.0',
    date: '2026-11-30',
    summary:
      'A new look. Tessaly has a sidebar, a command bar and keyboard shortcuts, you can message an agent from its workspace, and every workspace shows its pull request checks at a glance.',
    features: [
      { title: 'A redesigned UI', body: 'A sidebar lists your workspaces, Home groups them by what they need, and each row has a button for its next step.', docs: '/docs/home-and-board/' },
      { title: 'Command bar and shortcuts', body: 'Press Ctrl+K or ⌘K to jump to any workspace or action, and use keyboard shortcuts for the common ones.', docs: '/docs/navigation/' },
      { title: 'Message the agent', body: 'Type to an agent from a message box on its workspace page, without opening the terminal.', docs: '/docs/agents/#message-the-agent' },
      { title: 'Pull request checks everywhere', body: 'Each workspace row and the sidebar show whether its pull request checks pass, fail or still run.', docs: '/docs/pull-requests/#status-icon' },
    ],
    fixes: [],
  },
  {
    version: 'v0.1.0',
    date: '2026-11-29',
    summary:
      'The first release. Run coding agents side by side on your own machine, each in its own branch and worktree, and steer them all from your browser.',
    features: [
      { title: 'A worktree for every task', body: 'Each workspace gets its own tess/<name> branch and git worktree, so agents never step on each other.', docs: '/docs/workspaces/' },
      { title: 'Any agent CLI', body: 'Set up the agent CLIs you already use on the Settings tab, with installed ones a click away, and start them in a workspace. No config file or restart needed.', docs: '/docs/agents/' },
      { title: 'Live terminal', body: 'Watch each agent work in your browser and type into its terminal.', docs: '/docs/agents/#use-the-live-terminal' },
      { title: 'Home and Board', body: 'Home lists what needs you first. The Board shows every task in a column for its stage.', docs: '/docs/home-and-board/' },
      { title: 'Resume after a restart', body: 'Agents cut off by a restart wait for you on Home and pick up with one click.', docs: '/docs/agents/#resume-after-a-restart' },
      { title: 'Diff review', body: 'Read every change a workspace made against its base before you ship it.', docs: '/docs/workspaces/#review-changes' },
      { title: 'GitHub pull requests and checks', body: 'Open a pull request through your own gh sign-in and follow its CI checks.', docs: '/docs/pull-requests/' },
      { title: 'Passkeys', body: 'Sign in with a passkey, with a login token as the fallback and tess auth reset on the host.', docs: '/docs/sign-in/' },
      { title: 'Remote access', body: 'Reach Tessaly over an SSH tunnel, Tailscale, Cloudflare Tunnel, ngrok or your own HTTPS reverse proxy.', docs: '/docs/remote-access/' },
      { title: 'Install your way', body: 'Install tess with Homebrew, the install script or Docker on macOS and Linux, amd64 and arm64. Pick the stable, beta or nightly channel.', docs: '/docs/install/' },
      { title: 'Signed builds', body: 'Every download is signed with cosign and ships with an SBOM and build provenance you can check.', docs: '/docs/verify-downloads/' },
    ],
    fixes: [],
  },
];
