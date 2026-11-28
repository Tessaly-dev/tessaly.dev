---
title: Configuration
description: Every setting in config.toml, the data folder and its files.
since: v0.1.0
---

## The data folder

Tessaly keeps everything in `~/.tessaly`. Set `TESSALY_HOME` to an absolute path to use another folder. In Docker it is `/data`.

| Path | What it holds |
| --- | --- |
| `config.toml` | Your settings. You create it |
| `token` | The login token |
| `tessaly.db` | Repositories, workspaces, passkeys and the update switch from Settings |
| `worktrees/<repo>/<name>` | One worktree per workspace |
| `logs/workspace-<id>.log` | Agent output, one file per workspace |
| `prompts/` | Prompt files for agents that use `{prompt_file}`, deleted when the agent exits |
| `run/` | The lock and control socket of the running `tess serve` |

Only your OS user can read the folder. `tess serve` refuses to start if other users can read it or the token.

## config.toml

Changes take effect when you restart `tess serve`. Tessaly refuses to start if other users can write the file. Fix that with `chmod go-w ~/.tessaly/config.toml`.

```toml
# Top-level keys go first, above any [agents.*] section.
public_url = "https://tess.example.com"

[updates]
channel = "stable"

[agents.claude]
command = ["claude", "{prompt}"]
resume = ["claude", "--continue"]

[agents.shell]
command = ["bash"]
```

### public_url

The address you open Tessaly at from another device, through an HTTPS reverse proxy or a VPN name. Use only a scheme and a host, with an optional port, such as `https://tess.example.com` or `http://tess-host.vpn.example:7777`. See [Remote access](/docs/remote-access/).

Leave it out when you use Tessaly only on this machine or through an SSH tunnel.

### [updates]

How Tessaly checks for new versions. Leave it out to check once a day on the stable channel. See [Updates](/docs/updates/).

| Key | Default | What it does |
| --- | --- | --- |
| `check` | `true` | `false` stops every check, and the switch in Settings cannot turn it back on |
| `channel` | `"stable"` | `"stable"`, `"beta"` or `"nightly"` |

### [agents.\<name\>]

One section per agent CLI. The name uses lower-case letters, digits and dashes, up to 32 characters. You can also add agents on the Settings tab, with no restart. An agent in this file cannot be changed there, and the Settings tab cannot add another agent with its name.

| Key | Required | What it does |
| --- | --- | --- |
| `command` | Yes | The program and its arguments, as a list, at most 64 arguments. `{prompt}` and `{prompt_file}` as whole arguments become the prompt or the path of a file that holds it |
| `resume` | No | The command that picks the agent's last session back up after `tess serve` restarts. It cannot use `{prompt}` or `{prompt_file}` |

See [Agents](/docs/agents/) for more.
