---
title: Permission modes
description: Choose how much an agent may do before it asks you, with a default for new workspaces and a mode for each workspace.
since: v0.4.0
---

Each workspace has a permission mode. It decides how much the agent may do on its own before it asks you.

| Mode | What the agent does without asking |
| --- | --- |
| Supervised | Nothing that changes your files. It asks before it edits a file or runs a command. |
| Auto-accept edits | Reads and edits files in its workspace. It still asks before it runs a command, deletes a file or goes online. |
| Full access | Everything, including running commands. Use it only for work you trust. |

New workspaces start in Supervised until you pick another default.

## Set the default

1. Open Settings and select Permissions.
2. Pick a mode under **New workspaces start in**.

The default applies to workspaces you create from then on. Workspaces you already have keep their mode.

## Pick a mode for one workspace

- When you create a workspace, open **More options** and pick a mode under **Permissions**. Leave it on Default to use the one from Settings.
- In a workspace, change the **Permission mode** in the Permissions card next to the tabs.

Each change shows on the workspace's [Activity tab](/docs/activity/).

## Full access needs your passkey

Once you have a [passkey](/docs/sign-in/), Tessaly asks you to confirm with it when you turn on full access: as the default, for a workspace, or for a new workspace when full access is not your default. It does not ask again if you used your passkey in the last 5 minutes.

## How agents follow the mode

### Chat agents

For an agent in the [chat](/docs/chat/), Tessaly answers its permission requests for you with Allow once when the mode allows the action. The chat shows those requests with "Allowed by this workspace's permission mode", so you can still see what the agent did. Anything else waits for you as usual.

- No mode ever picks Always allow for you.
- No mode answers a request to change the agent's own mode, such as leaving a plan mode. That stays your choice.
- A change applies from the agent's next request. You do not need to restart it.

### Terminal agents

For Claude Code, Codex CLI and Gemini CLI in a terminal, Tessaly starts the agent in its own matching mode. Aider gets `--yes-always` in full access, and keeps its usual prompts in the other modes. A change applies the next time the agent starts.

| Agent | Supervised | Auto-accept edits | Full access |
| --- | --- | --- | --- |
| Claude Code | `--permission-mode default` | `--permission-mode acceptEdits` | `--permission-mode bypassPermissions` |
| Codex CLI | `--sandbox read-only --ask-for-approval on-request` | `--sandbox workspace-write --ask-for-approval on-request` | `--dangerously-bypass-approvals-and-sandbox` |
| Gemini CLI | `--approval-mode default` | `--approval-mode auto_edit` | `--approval-mode yolo` |

Tessaly adds these flags after the command you set up for the agent. Flags already in that command still apply. Other terminal agents use their own settings.
