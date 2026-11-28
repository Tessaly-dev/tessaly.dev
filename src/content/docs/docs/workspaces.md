---
title: Workspaces
description: Give each task its own branch and worktree, review its changes and archive it.
---

A workspace is one task in one repository. It has its own git branch and its own worktree, so several agents can work side by side without touching each other's files.

## Create a workspace

1. On the Home tab, select New workspace. The form shows on its own when you have none.
2. Pick a repository and type a name, such as `fix login`.
3. Select Create workspace.

Tessaly turns the name into lower-case letters, digits and dashes, such as `fix-login`. Then it creates the branch `tess/fix-login` from the repository's current `HEAD`, and checks it out in a new worktree at `~/.tessaly/worktrees/<repo>/fix-login`.

Tessaly never reuses a branch. If `tess/<name>` already exists, pick another name.

## States

| State | Meaning |
| --- | --- |
| creating | Tessaly is making the branch and worktree |
| ready | The worktree exists and no agent has run yet |
| running | An agent runs in the worktree |
| exited | The agent has exited. Its exit code shows next to the workspace |
| failed | A step failed. The error shows next to the workspace |
| archived | The worktree is gone. The branch stays |

## Review changes

Open a workspace and select Review changes. Tessaly shows everything the workspace changed since it was created: commits on its branch, staged and unstaged edits, and new files git does not ignore. Each file shows its added and removed lines.

Select Refresh changes to load the diff again while an agent works. A very large diff stops at 1 MiB or 500 new files, and the panel says so.

When the work is ready, [open a pull request](/docs/pull-requests/).

## Archive a workspace

Select Archive. Tessaly removes the worktree and keeps the branch.

If the worktree has uncommitted or untracked files, Tessaly refuses, so you do not lose work. Commit or delete those files first. You also need to stop a running agent first.
