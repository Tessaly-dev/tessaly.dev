---
title: Reverse proxy
description: Put Caddy, nginx or Traefik with a TLS certificate in front of Tessaly.
since: v0.1.0
---

A reverse proxy gives Tessaly an `https://` address on your own domain, such as `https://tess.example.com`. Passkeys work there, and the proxy handles the certificate.

Every example below:

- terminates TLS and forwards to Tessaly on `127.0.0.1:7777`
- passes on the original `Host` header
- passes on WebSocket upgrades, for the live terminal

Tessaly keeps listening on `127.0.0.1`. Only the proxy is reachable from outside.

## Set public_url

Whichever proxy you use, set the address in `~/.tessaly/config.toml`, above any `[agents.*]` section, then restart `tess serve`:

```toml
public_url = "https://tess.example.com"
```

## Caddy

[Caddy](https://caddyserver.com) gets a certificate on its own and passes on `Host` and WebSockets by default. In your `Caddyfile`:

```
tess.example.com {
	reverse_proxy 127.0.0.1:7777
}
```

Reload Caddy with `caddy reload`.

## nginx

nginx needs the `Host` header and the WebSocket upgrade set by hand. This example uses a certificate from Certbot:

```nginx
map $http_upgrade $connection_upgrade {
    default upgrade;
    ''      close;
}

server {
    listen 443 ssl;
    http2 on;
    server_name tess.example.com;

    ssl_certificate     /etc/letsencrypt/live/tess.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/tess.example.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:7777;
        proxy_set_header Host $http_host;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection $connection_upgrade;
        # Keep the terminal open while an agent is quiet.
        proxy_read_timeout 1h;
    }
}

server {
    listen 80;
    server_name tess.example.com;
    return 301 https://$host$request_uri;
}
```

Check and reload with `nginx -t && systemctl reload nginx`.

## Traefik

Traefik passes on `Host` and WebSockets by default. With Traefik on the host, add a router and a service to a [file provider](https://doc.traefik.io/traefik/providers/file/) config:

```yaml
http:
  routers:
    tess:
      rule: Host(`tess.example.com`)
      entryPoints: [websecure]
      service: tess
      tls:
        certResolver: letsencrypt
  services:
    tess:
      loadBalancer:
        servers:
          - url: http://127.0.0.1:7777
```

`websecure` and `letsencrypt` are the names of the entry point and certificate resolver in your Traefik static config.

### Traefik and Tessaly in Docker

When both run in Docker, put them on one network and let Traefik find Tessaly by its labels. Do not publish the Tessaly port at all:

```yaml
services:
  tess:
    image: ghcr.io/tessaly-dev/tessaly:latest
    volumes:
      - tess-data:/data
      - ./code:/home/tess/code
    labels:
      - traefik.enable=true
      - traefik.http.routers.tess.rule=Host(`tess.example.com`)
      - traefik.http.routers.tess.entrypoints=websecure
      - traefik.http.routers.tess.tls.certresolver=letsencrypt
      - traefik.http.services.tess.loadbalancer.server.port=7777

volumes:
  tess-data:
```

Set `public_url = "https://tess.example.com"` in `/data/config.toml` inside the volume, then restart the container. See [Docker](/docs/docker/) for adding agents.

## Keep it private

A proxy on a public IP puts Tessaly's sign-in page on the internet. Tessaly asks for a passkey or token on every request and slows down repeated failed sign-ins, but you can also:

- make the proxy listen only on a private or VPN address
- allow only your own IP addresses, for example with `allow` and `deny` in nginx or `remote_ip` in Caddy
- put a login in front, such as Cloudflare Access, Authelia or oauth2-proxy, as long as it passes on `Host` and WebSockets

## Troubleshooting

| You see | Fix |
| --- | --- |
| `403 forbidden host` | The proxy changed the `Host` header, or `public_url` does not match the address you open. In nginx, check `proxy_set_header Host $http_host` |
| The terminal stays empty | The proxy drops WebSocket upgrades. In nginx, check the `Upgrade` and `Connection` headers |
| The terminal disconnects after a minute | The proxy times out quiet connections. In nginx, raise `proxy_read_timeout` |
| No passkey button | The address is `http://`. Passkeys need HTTPS |
