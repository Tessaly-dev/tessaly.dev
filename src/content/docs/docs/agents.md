---
title: Agents
description: Set up agent CLIs and run them in a workspace with a live terminal.
---

Tessaly runs any agent CLI you list in its config file. It starts the agent in a workspace's worktree, under a terminal, and shows that terminal in your browser.

Tessaly does not read what the agent prints. It knows whether the agent runs, whether it has been quiet for a while, and how it ended.

## Set up an agent

Add each agent to `~/.tessaly/config.toml`, then restart `tess serve`:

```toml
[agents.claude]
command = ["claude", "{prompt}"]
resume = ["claude", "--continue"]

[agents.aider]
command = ["aider", "--message-file", "{prompt_file}"]

[agents.shell]
command = ["bash"]
```

- `command` is the program and its arguments, as a list. Tessaly does not run it through a shell, so `|`, `&&` and `$VAR` have no special meaning.
- An argument that is exactly `{prompt}` becomes the prompt you type, as one argument.
- An argument that is exactly `{prompt_file}` becomes the path of a file that holds the prompt. Use it when the CLI can read its task from a file. Other users on the machine can see arguments in `ps`, but not the file. Tessaly deletes the file when the agent exits.
- `resume` is optional. It is the command that picks the agent's last session back up. It cannot use `{prompt}` or `{prompt_file}`. See [Resume after a restart](#resume-after-a-restart).
- Agent names use lower-case letters, digits and dashes, up to 32 characters.

Tessaly refuses to start if other users can write the config file. Fix that with `chmod go-w ~/.tessaly/config.toml`.

The agent CLI must be installed and signed in on the machine that runs `tess serve`, as the same user. See [Configuration](/docs/configuration/) for every setting.

## Run an agent

1. Open a workspace on the [Home tab](/docs/home-and-board/).
2. Pick an agent and type a prompt.
3. Select Start agent.

The agent starts in the workspace's worktree. It gets your environment without any `TESSALY_*` or `GIT_*` variables, plus `TESSALY_WORKSPACE` and `TESSALY_BRANCH`.

Up to 16 agents run at once. Stop one to start another.

## Use the live terminal

The agent panel shows the agent's terminal as it runs. Click into it to type, and your keys go to the agent as in a local terminal. Resize the window and the agent's terminal resizes too.

After the agent exits, the panel shows the end of its output. Tessaly keeps the full output in `~/.tessaly/logs/workspace-<id>.log`, up to 64 MiB per run.

## Stop an agent

Select Stop agent. Tessaly asks the agent and every process it started to stop, and forces them after 10 seconds. The workspace then shows that it exited, with the exit code. You can start an agent again in the same workspace.

Stopping `tess serve` stops every agent.

## Resume after a restart

If `tess serve` stops or crashes while an agent runs, the run is cut off. On the next start, the workspace shows under Needs your input on the Home tab as "Cut off when tess stopped". Nothing restarts on its own.

If the agent has a `resume` command, the workspace shows a Resume button. Select it to run that command in the same worktree. Without a `resume` command, open the workspace and start a new run.

## Waiting for you

When a running agent prints nothing for 5 seconds, Tessaly moves it to Needs your input. Agents print while they work, so a quiet terminal usually means a question for you. An agent that thinks for 5 seconds without printing also lands there.
