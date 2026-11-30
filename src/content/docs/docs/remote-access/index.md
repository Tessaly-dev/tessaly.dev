---
title: Remote access
description: Reach Tessaly from a laptop or phone, and pick the way that fits you.
since: v0.1.0
sidebar:
  label: Overview
---

`tess serve` listens on `127.0.0.1`, so only the machine it runs on can reach it. To use Tessaly from another device, pick one of the ways below. Every way keeps sign-in on every request. Tessaly has no bypass for local or proxied requests.

## Pick a way

| Way | Good for | Passkeys | Open to the internet |
| --- | --- | --- | --- |
| [SSH tunnel](/docs/remote-access/ssh-tunnel/) | A laptop that can already SSH to the host | Yes | No |
| [Tailscale](/docs/remote-access/tailscale/) | Your phone and laptops, from anywhere | Yes, with `tailscale serve` | No |
| [Reverse proxy](/docs/remote-access/reverse-proxy/): Caddy, nginx or Traefik | A server with its own domain and certificate | Yes | Yes, unless the proxy only listens on a private network |
| [Cloudflare Tunnel](/docs/remote-access/cloudflare-tunnel/) | A domain on Cloudflare, with no open ports | Yes | Yes, so add Cloudflare Access |
| [ngrok](/docs/remote-access/ngrok/) | A quick test from another network | Yes | Yes, so add an ngrok login rule |

Start with an SSH tunnel if you only need a laptop. Use Tailscale if you want your phone too. Both keep Tessaly off the internet.

## How Tessaly checks requests

Every setup has to fit these four rules. If one breaks, you see an error such as `403 forbidden host`.

1. **Host check.** Tessaly answers only requests whose `Host` header is `localhost:<port>`, `127.0.0.1:<port>` or the host in your `public_url`. A proxy or tunnel must pass on the original `Host` header. An SSH tunnel must use the same local port as Tessaly.
2. **public_url.** When you open Tessaly at any name other than `localhost`, set that address in `~/.tessaly/config.toml`, then restart `tess serve`:

   ```toml
   public_url = "https://tess.example.com"
   ```

   Use only a scheme and a host, with an optional port, such as `https://tess.example.com:8443`. Tessaly serves the UI at the root of that host, not under a path. Put `public_url` above any `[agents.*]` section, because TOML reads keys under a section header as part of that section. On start, `tess serve` prints `Also open at` and your `public_url`.
3. **Passkeys need HTTPS or localhost.** Browsers allow passkeys only on `https://` addresses and on `localhost`. At an `http://` `public_url`, you can only sign in with the token, which works only until you add a passkey or while `tess serve` runs with `--allow-token-login`. A passkey belongs to the address you made it on, so add one at each address you use.
4. **WebSockets.** The live terminal uses a WebSocket on the same address. A proxy must pass on WebSocket upgrades. Tessaly also checks that the browser's `Origin` matches the `Host`, so do not rewrite either one.

On an `https://` `public_url`, the session cookie is sent over HTTPS only. Tessaly does not read `X-Forwarded-*` headers, so you do not need to list trusted proxies.

## Check that it works

1. Open your address and sign in.
2. Add a passkey in Settings, under Sign-in and passkeys, if you use HTTPS.
3. Open a workspace with a running agent and type into its terminal.

If the page shows `forbidden host`, the `Host` header does not match. Check `public_url` and the proxy's host settings. If the terminal stays empty, the proxy drops WebSocket upgrades.

:::caution
Tessaly runs commands as your user. Anyone who signs in can run code on your machine. Do not reach it over plain `http://` across the internet, and add a login in front of any public tunnel.
:::

## Docker

In Docker, the config file is `/data/config.toml`. A proxy on the same Docker network can reach the container at `http://tess:7777`. See [Docker](/docs/docker/).
