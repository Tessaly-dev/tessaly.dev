---
title: CLI
description: The tess commands and their flags.
since: v0.1.0
---

## tess serve

Runs Tessaly: the server and the web UI.

```sh
tess serve [--port 7777] [--listen 127.0.0.1] [--allow-token-login]
```

| Flag | Default | What it does |
| --- | --- | --- |
| `--port` | `7777` | The port to listen on |
| `--listen` | `127.0.0.1` | The IP address to listen on. Keep the default unless tess runs in a container or you reach it [over a VPN](/docs/remote-access/tailscale/#without-tailscale-serve) |
| `--allow-token-login` | off | Keep token sign-in on after you add a passkey |

Only one `tess serve` can use a data folder at a time.

## tess auth reset

Removes every passkey, signs out every session and makes a new login token. Run it on the machine that runs `tess serve`. It asks you to type the host name first.

```sh
tess auth reset
```

A script can pipe the host name in: `hostname | tess auth reset`. See [Lost your passkey](/docs/sign-in/#lost-your-passkey-tess-auth-reset).

## tess version

Prints the version.

## tess help

Shows the list of commands. Add `-h` to a command for its flags, such as `tess serve -h`.
