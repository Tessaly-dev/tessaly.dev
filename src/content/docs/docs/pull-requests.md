---
title: Pull requests
description: Open a GitHub pull request from a workspace and follow its CI checks.
---

When a workspace's work is ready, you can open a pull request on GitHub without leaving Tessaly.

## Set up GitHub

Tessaly uses the [GitHub CLI](https://cli.github.com), `gh`, and your own git setup. It never asks for, stores or sees a GitHub token.

Do these once, on the machine that runs `tess serve`, as the same user:

1. Install `gh`.
2. Run `gh auth login`.
3. Make sure `git push` works without a password prompt. Use SSH with a key in your SSH agent, or HTTPS with a credential helper. `gh auth setup-git` sets up the helper for you.
4. Set your git name and email: `git config --global user.name "Your Name"` and `git config --global user.email you@example.com`.

Each repository needs a remote named `origin` on GitHub.

## Open a pull request

1. Open the workspace on the Home tab and stop its agent if one runs.
2. Under Pull request, check the title. It starts from the workspace name.
3. Add a description if you want one.
4. Select Open pull request.

Tessaly then:

1. commits any changes and new files, with the title as the commit message and your git name and email
2. pushes the `tess/<name>` branch to `origin`, never with force
3. opens a pull request into the repository's default branch, or uses the one already open for that branch

The panel links to the pull request when it is open. Tessaly refuses if the branch has no changes since the workspace was created.

Tessaly's commits and pushes skip the repository's git hooks, such as `pre-commit` and `pre-push`. An agent can change those hooks, so running them could run the agent's code as you. Run your checks in the agent's task or in CI instead.

## Push more changes

Once a pull request is open, the panel shows Push changes and a commit message field. Select Push changes to commit and push the latest work. The pull request picks it up.

## Check status

Once a pull request is open, Tessaly checks its CI status every minute and right after each push. The Pull request panel lists every check, failed ones first, with a link to each.

On the Home tab, the workspace shows under Ready to review as "Pull request open" with "checks passed", "checks running" or "checks failing".

After `tess serve` restarts, the status shows again within a minute. Archived workspaces are not checked.

## When something fails

The panel shows the message from git or gh, with any credentials in a remote URL hidden.

| Message mentions | Fix |
| --- | --- |
| `gh` is not installed | Install the GitHub CLI and run `gh auth login` |
| `gh auth login` | Sign in to gh on the machine that runs `tess serve` |
| `could not read Username` or `Permission denied (publickey)` | Set up push credentials, see step 3 above. Git runs without a terminal, so it cannot ask for a password |
| `Please tell me who you are` | Set your git name and email, see step 4 above |
| `rejected` | The remote branch has commits your branch lacks. Tessaly never forces a push, so pull those commits into the branch first |
