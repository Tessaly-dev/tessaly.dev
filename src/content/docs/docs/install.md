---
title: Install
description: Install tess with Homebrew, the install script, Docker or from source.
since: v0.1.0
---

:::caution[No release yet]
Tessaly has no published release yet, so Homebrew, the install script and the Docker image do not work until the first one. For now, [build from source](#build-from-source).
:::

## Homebrew

On macOS or Linux:

```sh
brew install tessaly-dev/tap/tess
```

The macOS binary is not notarized by Apple. The cask removes the quarantine flag after Homebrew has checked the download's SHA-256.

## Install script

```sh
curl -fsSL https://raw.githubusercontent.com/Tessaly-dev/tessaly/main/scripts/install.sh | sh
```

The script picks the archive for your OS and CPU, checks its SHA-256 and puts `tess` in `~/.local/bin`. It never uses `sudo`. When [cosign](https://docs.sigstore.dev/cosign/system_config/installation/) is installed, it also checks the release signature.

You can set these before `sh`:

| Variable | What it does |
| --- | --- |
| `TESS_VERSION` | Install this version, such as `v0.1.0`, instead of the latest |
| `TESS_INSTALL_DIR` | Install into this folder instead of `~/.local/bin` |
| `TESS_REQUIRE_SIGNATURE=1` | Stop if cosign is missing |

For example: `curl -fsSL ... | TESS_VERSION=v0.1.0 sh`.

## Docker

```sh
docker run -d --name tess \
  -p 127.0.0.1:7777:7777 \
  -v tess-data:/data \
  -v "$HOME/code:/home/tess/code" \
  ghcr.io/tessaly-dev/tessaly:latest
```

See [Docker](/docs/docker/) for ports, volumes and adding your agents.

## Build from source

You need git, Go 1.27 or newer, Node 20 or newer, and pnpm.

```sh
git clone https://github.com/tessaly-dev/tessaly.git
cd tessaly
make setup   # install UI dependencies from the lockfile
make build   # build the UI and bin/tess
bin/tess version
```

Put `bin/tess` somewhere on your `PATH`, or run it from there.

## Start Tessaly

```sh
tess serve
```

Open the link it prints, which starts with `http://localhost:7777`. Then follow [Sign in](/docs/sign-in/).

Check that it runs:

```sh
curl http://127.0.0.1:7777/healthz
# {"status":"ok","version":"..."}
```

Tessaly keeps its data in `~/.tessaly`. Set `TESSALY_HOME` to an absolute path to keep it somewhere else.

## Next step

Once there is a release, you can [check that your download is genuine](/docs/verify-downloads/).
