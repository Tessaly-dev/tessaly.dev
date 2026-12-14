// The roadmap at tessaly.dev/roadmap/. No dates, on purpose.
//
// "today" lists features that work on main in Tessaly-dev/tessaly. When a
// planned feature lands, move it to "today" in the same pull request that adds
// its docs, and drop its `soon` flag on the landing page (src/pages/index.astro).

export interface RoadmapItem {
  title: string;
  body: string;
  // A docs page, only for items in "today".
  docs?: string;
}

export interface RoadmapLane {
  id: 'today' | 'v1' | 'v1-1' | 'later';
  title: string;
  note: string;
  items: RoadmapItem[];
}

export const lanes: RoadmapLane[] = [
  {
    id: 'today',
    title: 'Works today',
    note: 'In the newest release and on main.',
    items: [
      { title: 'A worktree for every task', body: 'Each workspace gets its own tess/<name> branch and git worktree.', docs: '/docs/workspaces/' },
      { title: 'Any agent CLI', body: 'Set up the agent CLIs you already use in Settings, with installed ones a click away, and start them in a workspace.', docs: '/docs/agents/' },
      { title: 'Chat with agents', body: 'Agents that speak the Agent Client Protocol show as a chat, with their edits, plans and permission requests. Other agents show their screen as text, or the full terminal.', docs: '/docs/chat/' },
      { title: 'Permission modes', body: 'Choose how much an agent asks before it acts: ask for everything, accept edits on its own, or full access. Set a default in Settings and change it per workspace.', docs: '/docs/permissions/' },
      { title: 'Live terminal', body: 'Watch each agent work in your browser and type into its terminal.', docs: '/docs/agents/#use-the-live-terminal' },
      { title: 'Message the agent', body: 'Reply to an agent or give it a new instruction from a box below its terminal, with y, n and continue a click away.', docs: '/docs/agents/#message-the-agent' },
      { title: 'Command bar and shortcuts', body: 'Press Ctrl+K or ⌘K to jump to any workspace or page, and use familiar keyboard shortcuts.', docs: '/docs/navigation/' },
      { title: 'Home and Board', body: 'Home lists what needs you first. The Board shows every task in a column for its stage.', docs: '/docs/home-and-board/' },
      { title: 'Resume after a restart', body: 'Agents cut off by a restart wait for you on Home and pick up with one click.', docs: '/docs/agents/#resume-after-a-restart' },
      { title: 'Diff review', body: 'Read every change a workspace made against its base before you ship it.', docs: '/docs/workspaces/#review-changes' },
      { title: 'Activity timeline', body: 'See what happened in each workspace, from agent runs to pull request checks, newest first.', docs: '/docs/activity/' },
      { title: 'Checkpoints', body: 'Roll a workspace back to how its files were after any agent turn, and undo it.', docs: '/docs/checkpoints/' },
      { title: 'Claude Code tool calls', body: 'See each file Claude Code reads or edits and each command it runs, on the Activity tab.', docs: '/docs/tool-calls/' },
      { title: 'Tokens and cost', body: 'See the tokens each Claude Code turn used and about what it cost, with model prices you can change in Settings.', docs: '/docs/cost/' },
      { title: 'GitHub pull requests and checks', body: 'Open a pull request through your own gh sign-in and follow its CI checks.', docs: '/docs/pull-requests/' },
      { title: 'Passkeys', body: 'Sign in with a passkey, with a login token as the fallback and tess auth reset on the host.', docs: '/docs/sign-in/' },
      { title: 'Remote access', body: 'Reach Tessaly over an SSH tunnel, Tailscale, Cloudflare Tunnel, ngrok or your own HTTPS reverse proxy.', docs: '/docs/remote-access/' },
      { title: 'Issues from GitHub and Linear', body: 'Start a workspace from a GitHub or Linear issue, with the issue text marked as untrusted for the agent.', docs: '/docs/issues/' },
      { title: 'Pick the base branch', body: 'Start a workspace from any branch, or from an open pull request and push to it.', docs: '/docs/workspaces/#start-from-another-branch' },
      { title: 'Prompt links', body: 'Share a link that opens Tessaly with a task already written. Nothing runs until you send it.', docs: '/docs/prompt-links/' },
      { title: 'Push notifications', body: 'Get a notification on your phone or computer when a workspace needs you, sent straight to your browser with no Tessaly server.', docs: '/docs/notifications/' },
      { title: 'Setup and run scripts', body: 'List setup, dev, test and cleanup commands for a repository in one file. Setup runs in every new workspace once you trust the file, and the others are a click away.', docs: '/docs/scripts/' },
      { title: 'New version notice', body: 'See when a new release is out on your channel, with a link to what changed. Turn it off in Settings or config.toml.', docs: '/docs/updates/' },
      { title: 'Signed builds', body: 'The release pipeline signs with cosign and attaches an SBOM and build provenance.', docs: '/docs/verify-downloads/' },
    ],
  },
  {
    id: 'v1',
    title: 'Planned for v1.0',
    note: 'Before we call it 1.0.',
    items: [
      { title: 'Phone UI', body: 'Check on agents and review their work from a phone-sized screen.' },
      { title: 'More issue trackers', body: 'Start tasks from GitLab, Jira or Bitbucket issues.' },
      { title: 'GitLab and Bitbucket', body: 'Open merge and pull requests on GitLab and Bitbucket, with their check status.' },
      { title: 'Merge conflict help', body: 'Spot conflicts between workspaces and get help resolving them.' },
      { title: 'Shared memory for agents', body: 'Agents share notes through a local memory of Markdown files and SQLite, served over MCP. Nothing leaves your machine.' },
      { title: 'MCP passthrough', body: 'Give agents in a workspace the MCP servers you already use.' },
      { title: 'Local API and hooks', body: 'Script Tessaly through a local API, and run your own commands when a workspace or agent changes state.' },
      { title: 'Build your own extensions', body: 'Write extensions that run as separate processes. Each one ships as a signed release with a manifest that declares its permissions.' },
      { title: 'Extension registry', body: 'Submit an extension by pull request to the registry. Browse it at tessaly.dev/extensions, and install from Tessaly after a passkey check.' },
      { title: 'Act on review comments', body: 'Send review comments on a pull request back to the agent in its workspace. Turn on automatic checks and Tessaly picks up new comments for you.' },
      { title: 'Start work from a label', body: 'Pick a label in Tessaly. Issues that get it start a workspace on their own.' },
      { title: 'Usage and budgets', body: 'See how long agents ran, and the tokens they used where the agent reports them. Set a daily limit.' },
      { title: 'Written pull request text', body: 'Have the agent write the pull request title and description from the changes, then edit them before you ship.' },
      { title: 'Clone from the UI', body: 'Add a repository by pasting its URL or picking one from your GitHub account, instead of a local path only.' },
    ],
  },
  {
    id: 'v1-1',
    title: 'Planned for v1.1',
    note: 'After 1.0 ships.',
    items: [
      { title: 'Previews', body: 'See the app your agent is building, from inside Tessaly. Previews go through Tessaly’s own address, so no workspace needs a port of its own.' },
      { title: 'Containers', body: 'Run an agent inside a container instead of on the host.' },
      { title: 'Multi-repo workspaces', body: 'Let one task change more than one repository.' },
      { title: 'Repo secrets', body: 'Give agents the environment variables a repository needs, stored in your OS keychain instead of a plain file.' },
      { title: 'External secrets', body: 'A new extension type that loads secrets from Azure Key Vault, HashiCorp Vault and other stores.' },
      { title: 'Schedules and webhooks', body: 'Start a task on a schedule, or from a webhook through the local API.' },
      { title: 'Agents check their previews', body: 'Let an agent open its own preview in a browser and check the change it made.' },
      { title: 'Review pull requests in Tessaly', body: 'Read the diff, comments and checks of a pull request, then approve, merge or turn on auto-merge without leaving Tessaly.' },
    ],
  },
  {
    id: 'later',
    title: 'Later',
    note: 'On the list, not scheduled.',
    items: [
      { title: 'Native Windows', body: 'Run Tessaly on Windows without WSL2. Today, use WSL2 or Docker.' },
      { title: 'Start tasks from Slack', body: 'Mention Tessaly in Slack to start a task, with no open port on your machine.' },
    ],
  },
];
