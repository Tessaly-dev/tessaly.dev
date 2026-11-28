---
title: Remote access
description: Reach Tessaly from another device with an SSH tunnel, a VPN or an HTTPS reverse proxy.
---

`tess serve` listens on `127.0.0.1`, so only your own machine can reach it. To use Tessaly from another device, such as a laptop or phone, pick one of these three ways. Each one still needs you to sign in on every request.

## SSH tunnel

On your device:

```sh
ssh -L 7777:127.0.0.1:7777 you@host
```

Then open `http://localhost:7777` on your device. Passkeys work, because the browser sees `localhost`. Nothing changes on the host.

## HTTPS reverse proxy

Put a reverse proxy with a TLS certificate in front of Tessaly, such as Caddy or nginx. Then tell Tessaly its address in `~/.tessaly/config.toml`:

```toml
public_url = "https://tess.example.com"
```

Put `public_url` above any `[agents.*]` section. TOML reads keys under a section header as part of that section. Restart `tess serve`, and it prints `Also open at https://tess.example.com`.

At that address:

- passkeys work. A passkey belongs to the address you made it on, so add one there too if you also use `localhost`
- the live terminal works
- the session cookie is sent over HTTPS only

The proxy must pass on the original `Host` header and WebSocket upgrades. Caddy does both by default:

```
tess.example.com {
	reverse_proxy 127.0.0.1:7777
}
```

With nginx:

```nginx
location / {
    proxy_pass http://127.0.0.1:7777;
    proxy_set_header Host $http_host;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
}
```

`public_url` takes only a scheme and a host, with an optional port, such as `https://tess.example.com:8443`. Tessaly serves the UI at the root of that host, not under a path.

## VPN

To reach Tessaly at a VPN address without a proxy, listen on that address and set `public_url` to the name you open:

```sh
tess serve --listen 100.64.0.5
```

```toml
public_url = "http://tess-host.vpn.example:7777"
```

Browsers allow passkeys only on HTTPS or `localhost`, so passkeys do not work at an `http://` address. Sign in there with the token. That works only until you add a passkey, or while you run `tess serve --allow-token-login`.

To use passkeys over a VPN, put an HTTPS reverse proxy in front, or use an SSH tunnel.

:::caution
Do not open Tessaly to the internet without HTTPS. Anyone who signs in can run commands as you.
:::
