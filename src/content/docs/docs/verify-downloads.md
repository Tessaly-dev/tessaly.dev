---
title: Verify downloads
description: Check that a Tessaly release or image was built by the project.
since: v0.1.0
---

Every release is signed with [cosign](https://docs.sigstore.dev/cosign/system_config/installation/) using the release workflow's GitHub identity, and has a build provenance attestation on GitHub. There is no signing key to leak. Checking both proves the files came from the Tessaly release workflow and were not changed.

There is no release yet. These steps apply from the first one.

## Release archives

Download the archive for your platform, `checksums.txt` and `checksums.txt.sigstore.json` from the release page. You need cosign v2.4 or newer.

Check the signature on the checksums, then the archive against the checksums:

```sh
cosign verify-blob \
  --bundle checksums.txt.sigstore.json \
  --certificate-identity-regexp '^https://github.com/Tessaly-dev/tessaly/\.github/workflows/release\.yml@refs/tags/v' \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com \
  checksums.txt
sha256sum --ignore-missing -c checksums.txt
```

On macOS, use `shasum -a 256 --ignore-missing -c checksums.txt` for the last line.

Or check the build provenance with the GitHub CLI:

```sh
gh attestation verify tess_<version>_linux_amd64.tar.gz --repo Tessaly-dev/tessaly
```

The [install script](/docs/install/#install-script) always checks the SHA-256, and checks the signature when cosign is installed. Homebrew checks the SHA-256.

Each release also has an SPDX SBOM, a `.sbom.json` file per archive, listing what went into it.

## Docker image

```sh
cosign verify ghcr.io/tessaly-dev/tessaly:v0.1.0 \
  --certificate-identity-regexp '^https://github.com/Tessaly-dev/tessaly/\.github/workflows/release\.yml@refs/tags/v' \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
gh attestation verify oci://ghcr.io/tessaly-dev/tessaly:v0.1.0 --repo Tessaly-dev/tessaly
```

## Nightly builds

Nightly builds are signed by the nightly workflow on `main`, not by the release workflow, so they pass only with their own identity:

```sh
cosign verify ghcr.io/tessaly-dev/tessaly:nightly \
  --certificate-identity https://github.com/Tessaly-dev/tessaly/.github/workflows/nightly.yml@refs/heads/main \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

A release check never accepts a nightly signature, so a nightly cannot pass for a release.
