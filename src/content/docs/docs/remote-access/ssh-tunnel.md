---
title: SSH tunnel
description: Reach Tessaly on another machine through SSH, with passkeys and nothing to set up on the host.
since: v0.1.0
---

An SSH tunnel forwards a port on your device to Tessaly on the host. Your browser opens `localhost`, so passkeys work, and nothing changes on the host. You need SSH access to the host.

## Open a tunnel

On your device:

```sh
ssh -N -L 7777:127.0.0.1:7777 you@host
```

Then open `http://localhost:7777` on your device. `-N` keeps the session open without a shell. Stop the tunnel with Ctrl+C.

:::caution[Use the same port on both ends]
Tessaly checks that the `Host` header is `localhost:7777`. If you forward another local port, such as `-L 8080:127.0.0.1:7777`, the browser sends `localhost:8080` and Tessaly answers `403 forbidden host`. If 7777 is taken on your device, start Tessaly on another port with `tess serve --port 8080`, and forward `8080:127.0.0.1:8080`.
:::

## Keep it in your SSH config

Add this to `~/.ssh/config` on your device:

```
Host tess
    HostName host.example.com
    User you
    LocalForward 7777 127.0.0.1:7777
    ServerAliveInterval 30
```

Then `ssh -N tess` opens the tunnel.

## Passkeys

The browser sees `http://localhost:7777`, which counts as secure, so passkeys work. A passkey you add through the tunnel works the next time you use the tunnel from the same device. You do not need `public_url`.

## Docker on the host

Publish the container port on `127.0.0.1` of the host, as in [Docker](/docs/docker/), and use the same tunnel.
