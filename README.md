# tessaly.dev

The website and user docs for [Tessaly](https://github.com/tessaly-dev/tessaly), built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build).

The docs live at `tessaly.dev/docs/`. Their pages are the Markdown files in [`src/content/docs/docs/`](src/content/docs/docs/), and the sidebar is in [`astro.config.mjs`](astro.config.mjs).

## Run it locally

You need Node 22 or newer and pnpm 10.

```sh
pnpm install --frozen-lockfile
pnpm dev     # http://localhost:4321/docs/
pnpm build   # builds dist/ and fails on any broken internal link
```

## Writing the docs

- The docs are for people who use Tessaly. Developer and contributor docs live in the [wiki](https://github.com/tessaly-dev/tessaly/wiki) of the main repo.
- Document only what works on `main` of the main repo today. When a feature lands there, update or add its page here in a pull request.
- Use plain, short sentences and address the reader as "you".
- Link between pages with the full path and a trailing slash, such as `/docs/sign-in/`.
- There is one docs version until v1.0.

Every commit needs a DCO sign-off: `git commit -s`.
