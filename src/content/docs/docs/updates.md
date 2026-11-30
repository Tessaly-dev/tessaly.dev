---
title: Updates
description: See when a new version of Tessaly is out, pick a channel, or turn the check off.
since: v0.1.0
---

When a new version of Tessaly is out, a notice shows at the top of the page:

> Tessaly v0.2.0 is available. You run v0.1.0. See what changed

**See what changed** opens the [changelog](https://tessaly.dev/changelog/) at that release. The notice never blocks anything. Click **Dismiss** to hide it until the next version comes out. Tessaly does not update itself. Upgrade the way you installed it, such as `brew upgrade tess` or a new Docker image. See [Install](/docs/install/).

## What Tessaly sends

Once a day, `tess serve` reads the public list of Tessaly releases on GitHub, or on the nightly channel, the commit of the latest nightly build. The request carries no version, no ID, no cookie and no token, so GitHub learns only what any visit to a public page tells it: your IP address. Your browser never talks to GitHub for this.

If the machine is offline or GitHub does not answer, nothing shows and nothing breaks. Tessaly tries again the next day, or when `tess serve` restarts.

Builds from source with no release version, which `tess version` shows as `dev`, never check.

## Turn it off

In the UI, open **Settings** and clear **Tell me when a new version is out**. Tessaly stops checking straight away and remembers the choice after a restart.

To turn it off for good, so nobody can turn it back on from the UI, add this to `~/.tessaly/config.toml` and restart `tess serve`:

```toml
[updates]
check = false
```

The switch in Settings then shows off and locked.

## Pick a channel

Tessaly has three channels:

- **stable**, the default: the newest release of the previous minor version, such as 0.2.x while 0.3 is the newest.
- **beta**: the newest release of all, such as 0.3.x.
- **nightly**: the latest build of `main`, made each night it changes. The notice shows the build's short commit and links to the [nightly releases](https://github.com/Tessaly-dev/tessaly/releases?q=nightly&expanded=true) instead of the changelog. Nightly builds are untested between releases.

Release candidates, such as `v0.3.0-rc.1`, never show in any channel. To pick beta or nightly, set:

```toml
[updates]
channel = "beta"
```

See [Configuration](/docs/configuration/#updates) for every setting.
