---
title: Tailscale
description: Reach Tessaly from your phone and laptops over Tailscale, with HTTPS and passkeys.
since: v0.1.0
---

[Tailscale](https://tailscale.com) puts your devices on a private network, your tailnet. With `tailscale serve`, Tessaly gets an HTTPS address on that network, so passkeys work and nothing is open to the internet.

## Before you start

1. Install Tailscale on the host and on each device, and sign them in to the same tailnet.
2. In the Tailscale admin console, turn on MagicDNS and HTTPS certificates. `tailscale serve` needs both for an `https://` address.

## Serve Tessaly over HTTPS

On the host, with `tess serve` running on its default port:

```sh
tailscale serve --bg 7777
```

`tailscale serve status` shows the address, such as `https://tess-host.tailnet-name.ts.net`. Tailscale gets the certificate and proxies HTTPS and WebSockets to `127.0.0.1:7777`, passing on the original `Host` header.

Set that address as `public_url` in `~/.tessaly/config.toml`, then restart `tess serve`:

```toml
public_url = "https://tess-host.tailnet-name.ts.net"
```

Open the address on your phone or laptop, sign in, and add a passkey there.

To stop serving: `tailscale serve reset`.

:::danger[Do not use Tailscale Funnel]
`tailscale funnel` makes the address public on the internet. Use `tailscale serve`, which only your tailnet can reach.
:::

## Limit who can reach it

Everyone on your tailnet can reach the address by default. If you share the tailnet, add an access rule so only you reach the host. For example, in the tailnet policy file:

```json
{
  "tagOwners": { "tag:tess": ["you@example.com"] },
  "grants": [
    { "src": ["you@example.com"], "dst": ["tag:tess"], "ip": ["443"] }
  ]
}
```

Tag the host with `tag:tess`, and remove any rule that lets everyone reach every device. Tessaly still asks everyone to sign in.

## Without tailscale serve

You can also make Tessaly listen on the host's Tailscale IP and open it over plain HTTP:

```sh
tess serve --listen 100.64.0.5
```

```toml
public_url = "http://tess-host.tailnet-name.ts.net:7777"
```

Tailscale encrypts the traffic, but browsers still treat an `http://` address as insecure, so passkeys do not work there. Sign in with the token, which works only until you add a passkey or while you run `tess serve --allow-token-login`. Prefer `tailscale serve`.

The same applies to any other VPN, such as WireGuard: listen on the VPN address and set `public_url` to the name you open.
