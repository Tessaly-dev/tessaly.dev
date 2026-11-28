---
title: ngrok
description: Reach Tessaly through ngrok for a quick test, with HTTPS and a login rule.
since: v0.1.0
---

[ngrok](https://ngrok.com) gives Tessaly a public HTTPS address in one command. Use it for a quick test from another network. For daily use, prefer an [SSH tunnel](/docs/remote-access/ssh-tunnel/), [Tailscale](/docs/remote-access/tailscale/) or a [Cloudflare Tunnel](/docs/remote-access/cloudflare-tunnel/) with Access.

:::caution
An ngrok address is public. Add a login rule in front, as below, so only you reach Tessaly's sign-in page.
:::

## Use a fixed address

`public_url` must match the address you open, so use a fixed ngrok domain rather than a random one. Your ngrok account includes one. Find it in the ngrok dashboard under Domains, such as `your-name.ngrok-free.app`.

Set it in `~/.tessaly/config.toml`, above any `[agents.*]` section, then restart `tess serve`:

```toml
public_url = "https://your-name.ngrok-free.app"
```

## Start the tunnel

```sh
ngrok http --url=https://your-name.ngrok-free.app 7777
```

ngrok passes on the original `Host` header and WebSockets by default. Do not add a host header rewrite, or Tessaly answers `403 forbidden host`.

Open the address, sign in, and add a passkey there. On a free plan, ngrok shows a warning page on your first visit. Select Visit Site to go on.

## Add a login rule

Use an ngrok [Traffic Policy](https://ngrok.com/docs/traffic-policy/) so ngrok asks for a login before any request reaches Tessaly. Save this as `policy.yml`, with your own email address:

```yaml
on_http_request:
  - actions:
      - type: oauth
        config:
          provider: google
  - expressions:
      - "!(actions.ngrok.oauth.identity.email in ['you@example.com'])"
    actions:
      - type: deny
```

Then start the tunnel with it:

```sh
ngrok http --url=https://your-name.ngrok-free.app --traffic-policy-file=policy.yml 7777
```

Tessaly still asks for your passkey after the ngrok login.
