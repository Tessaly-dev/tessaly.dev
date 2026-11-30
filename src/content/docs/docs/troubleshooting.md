---
title: Troubleshooting
description: Fixes for common problems.
---

## I cannot add a passkey or sign in with one

Open Tessaly at `http://localhost:7777`, not `http://127.0.0.1:7777`. Browsers do not accept an IP address as a passkey site. From another device, use an SSH tunnel or an `https://` `public_url`. See [Sign in](/docs/sign-in/).

A passkey only works at the address you made it on.

## The token no longer signs in

Once you have a passkey, the token stops working. Sign in with your passkey. If you lost it, run [`tess auth reset`](/docs/sign-in/#lost-your-passkey-tess-auth-reset) on the host.

## Sign-in says to wait

After 10 failed sign-ins in a minute, sign-in closes for the rest of that minute. Wait a minute and try again.

## 403 forbidden host

Tessaly only answers to `localhost:<port>`, `127.0.0.1:<port>` and your `public_url`. Check that:

- in Docker, the host port and the container port are the same. See [Docker](/docs/docker/#use-another-port)
- behind a reverse proxy, the proxy passes on the original `Host` header, and `public_url` matches the address you open

## tess serve refuses to start

- Other users can reach the data folder or the token. The error names the path. Run the `chmod go-rwx <path>` command it shows.
- Other users can write `config.toml`. Run `chmod go-w ~/.tessaly/config.toml`.
- Another `tess serve` already uses the same data folder. Stop it first.

## An agent will not start

- No agent is set up. Add one in Settings, under Agents. See [Set up an agent](/docs/agents/#set-up-an-agent).
- You added the agent to `config.toml` and did not restart `tess serve`.
- The program is not on the `PATH` of the user that runs `tess serve`. This is often the case when `tess serve` runs as a service, which gets a shorter `PATH` than your shell. Use the absolute path of the program instead.

## Settings does not find my agent CLI

Tessaly looks on the `PATH` of `tess serve`, not of your shell. Add the agent with the form and the absolute path of the program, such as the output of `command -v claude`.

## Saving an agent asks for my passkey

Once you have a passkey, Tessaly asks for it before any change to agents, unless you used it in the last 5 minutes. Passkeys work only at their own address. If you opened Tessaly at another address, open the one named under Sign-in and passkeys in Settings.
- 16 agents already run. Stop one.

## Archive refuses

The worktree has uncommitted or untracked files. Commit or delete them first. Stop any running agent, too.

## Opening a pull request fails

See [When something fails](/docs/pull-requests/#when-something-fails).
