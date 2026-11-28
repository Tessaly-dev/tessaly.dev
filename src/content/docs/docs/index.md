---
title: Introduction
description: What Tessaly is and what it does today.
---

Tessaly runs coding agents side by side on your own machine. Each task gets its own git branch and worktree, so agents never touch each other's files. You watch and steer them from a browser.

Tessaly is one program, `tess`. It runs a small server on your computer or your own server, with the web UI built in. Nothing runs in the cloud.

:::note
Tessaly is in early development and has no release yet. These docs cover what works today, and grow as features land.
:::

## What you can do today

- Add the git repositories you want agents to work on.
- Create a workspace for each task: a new branch and worktree.
- Run any agent CLI in a workspace and type into its live terminal.
- See what needs you on the Home tab, or every task at once on the Board.
- Resume an agent that was cut off when Tessaly stopped.
- Review a workspace's changes, open a GitHub pull request and follow its checks.
- Sign in with a passkey, and reach Tessaly from another device.

## Platforms

| Platform | Support |
| --- | --- |
| macOS, Apple silicon and Intel | Yes |
| Linux amd64 | Yes |
| Linux arm64, including Raspberry Pi | Yes |
| Windows | Run Tessaly in WSL2 and open the UI in your Windows browser. There is no native Windows build. |

## Next steps

1. [Install Tessaly](/docs/install/).
2. [Sign in](/docs/sign-in/) and add a passkey.
3. [Add a repository](/docs/repositories/) and [set up an agent](/docs/agents/).
