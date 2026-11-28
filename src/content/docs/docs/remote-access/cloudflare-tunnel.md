---
title: Cloudflare Tunnel
description: Reach Tessaly through a Cloudflare Tunnel, with no open ports, and protect it with Cloudflare Access.
since: v0.1.0
---

A [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/) connects the host to Cloudflare from the inside, so you open no ports. Cloudflare serves your address over HTTPS, so passkeys work. You need a domain on Cloudflare.

:::caution[Add Cloudflare Access]
A tunnel puts Tessaly on the public internet. Put [Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/policies/access/) in front, so only you reach Tessaly's sign-in page. See [Protect it with Cloudflare Access](#protect-it-with-cloudflare-access).
:::

## Create the tunnel

On the host, install `cloudflared`, then:

```sh
cloudflared tunnel login
cloudflared tunnel create tess
cloudflared tunnel route dns tess tess.example.com
```

Write `~/.cloudflared/config.yml`, with the tunnel ID that `create` printed:

```yaml
tunnel: <tunnel-id>
credentials-file: /home/you/.cloudflared/<tunnel-id>.json

ingress:
  - hostname: tess.example.com
    service: http://127.0.0.1:7777
  - service: http_status:404
```

Then run it:

```sh
cloudflared tunnel run tess
```

`cloudflared` passes on the original `Host` header and WebSockets. Do not set `httpHostHeader` in the ingress rule, or Tessaly answers `403 forbidden host`.

You can also create the tunnel in the Cloudflare dashboard and run the `cloudflared` command it gives you. Point the public hostname at `http://127.0.0.1:7777`.

## Set public_url

In `~/.tessaly/config.toml`, above any `[agents.*]` section, then restart `tess serve`:

```toml
public_url = "https://tess.example.com"
```

Open `https://tess.example.com`, sign in, and add a passkey there.

## Protect it with Cloudflare Access

In the Cloudflare dashboard, under Zero Trust, add a self-hosted application for `tess.example.com`. Add a policy that allows only your own email address or identity provider group. Cloudflare then asks for that login before any request reaches Tessaly, and Tessaly still asks for your passkey.

## Run it as a service

To keep the tunnel up after a reboot:

```sh
sudo cloudflared service install
```

On Linux, this copies your config to `/etc/cloudflared/`. See the Cloudflare docs for details on your system.
