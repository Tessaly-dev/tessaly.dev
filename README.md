# tessaly.dev

The website and user docs for [Tessaly](https://github.com/tessaly-dev/tessaly), built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build).

The docs live at `tessaly.dev/docs/`. Their pages are the Markdown files in [`src/content/docs/docs/`](src/content/docs/docs/), and the sidebar is in [`astro.config.mjs`](astro.config.mjs).

## Run it locally

You need Node 22 or newer and pnpm 10.

```sh
pnpm install --frozen-lockfile
pnpm dev     # http://localhost:4321/docs/
pnpm build   # builds dist/ and fails on any broken internal link
pnpm exec playwright install chromium   # once
pnpm e2e     # checks the built landing page in Chromium
```

Set `PW_CHROMIUM_PATH` to use a Chromium you already have instead of the download.

## The landing page

The landing page is [`src/pages/index.astro`](src/pages/index.astro). Like the docs, it lists only features that work on `main` of the main repo today. No roadmap or planned features. Update it in the same pull request as the docs when a feature lands or changes.

The screenshots in [`src/assets/screenshots/`](src/assets/screenshots/) are real captures of the UI. To refresh them, build `tess` in the main repo, then run:

```sh
node scripts/capture-screenshots.cjs ../tessaly/bin/tess
```

## Writing the docs

- The docs are for people who use Tessaly. Developer and contributor docs live in the [wiki](https://github.com/tessaly-dev/tessaly/wiki) of the main repo.
- Document only what works on `main` of the main repo today. When a feature lands there, update or add its page here in a pull request.
- Use plain, short sentences and address the reader as "you".
- Link between pages with the full path and a trailing slash, such as `/docs/sign-in/`.
- There is one docs version until v1.0.

Every commit needs a DCO sign-off: `git commit -s`.
