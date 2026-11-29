---
title: Docker
description: Run tess in a container, add your agents and reach it safely.
since: v0.1.0
---

:::caution[No release yet]
Each release will push a `tess` image for linux/amd64 and linux/arm64 to `ghcr.io/tessaly-dev/tessaly`. There is no release yet, so the image is not published.
:::

Tags are the version, such as `v0.1.0`, `stable` and `latest` for the stable channel, `beta` for the beta channel, and `nightly` for last night's build, which may be broken. See [Choose a channel](/docs/install/#choose-a-channel).

## Run it

```sh
docker run -d --name tess \
  -p 127.0.0.1:7777:7777 \
  -v tess-data:/data \
  -v "$HOME/code:/home/tess/code" \
  ghcr.io/tessaly-dev/tessaly:stable
docker exec tess cat /data/token
```

Open `http://localhost:7777`, sign in with the token, then add a passkey in Settings, under Sign-in and passkeys. See [Sign in](/docs/sign-in/).

- Publish the port on `127.0.0.1` only, as above. Inside the container, tess listens on `0.0.0.0` so Docker can reach it. The `-p 127.0.0.1:` part keeps it off your network.
- `/data` holds the token, database, worktrees and logs. Keep it on a volume.
- Mount the repositories you want agents to work on. Add them in the UI by their path inside the container, such as `/home/tess/code/my-app`.
- The container runs as user `tess`, uid 1000. Mounted repositories must be writable by that uid.

## Use another port

Keep the host port and the container port the same. Tessaly only accepts requests for `localhost:<port>`, `127.0.0.1:<port>` and your `public_url`, so `-p 127.0.0.1:8080:7777` gets `403 forbidden host`.

To use port 8080, change both sides and pass the port to tess:

```sh
docker run -d --name tess \
  -p 127.0.0.1:8080:8080 \
  -v tess-data:/data \
  ghcr.io/tessaly-dev/tessaly:stable \
  serve --listen 0.0.0.0 --port 8080
```

## Add your agents

The image has git, gh and ssh, but no agent CLI. Build your own image on top of it:

```dockerfile
FROM ghcr.io/tessaly-dev/tessaly:v0.1.0
USER root
RUN apt-get update && apt-get install -y --no-install-recommends nodejs npm \
  && npm install -g <your-agent-cli> && rm -rf /var/lib/apt/lists/*
USER tess
```

Then add the agent in Settings, under Agents, as in [Agents](/docs/agents/). Tessaly finds the CLI on the container's `PATH`.

Sign the agent and gh in inside the container, so their credentials stay there:

```sh
docker exec -it tess gh auth login
```

## Remote access

For another device, use an SSH tunnel to the Docker host, or set `public_url` in `/data/config.toml` and put a reverse proxy in front. See [Remote access](/docs/remote-access/).

## Reset sign-in

```sh
docker exec -it tess tess auth reset
docker exec tess cat /data/token
```

Type the container's host name when it asks.

## Verify the image

See [Verify downloads](/docs/verify-downloads/#docker-image).
