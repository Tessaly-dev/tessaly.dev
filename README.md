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
pnpm e2e     # checks the built landing and roadmap pages in Chromium
```

Set `PW_CHROMIUM_PATH` to use a Chromium you already have instead of the download.

## The landing page

The landing page is [`src/pages/index.astro`](src/pages/index.astro). Its feature cards without `soon` work on `main` of the main repo today. Cards with `soon: true` show as Coming soon and link nowhere.

## The roadmap page

The roadmap at `tessaly.dev/roadmap/` is [`src/pages/roadmap.astro`](src/pages/roadmap.astro), and its list lives in [`src/data/roadmap.ts`](src/data/roadmap.ts). It has no dates. Only items under "today" link to the docs.

## Keep the site in step with the app

When a feature lands or changes on `main` of the main repo, one pull request here does all of this:

1. Add or update its docs page under `src/content/docs/docs/`, with `since` set to the next release (see [Writing the docs](#writing-the-docs)).
2. On the landing page, drop the card's `soon` flag or add a card.
3. In `src/data/roadmap.ts`, move the item to "today" with a link to its docs page.
4. If the feature changes what the UI shows, rerun the screenshot script (see below), add a capture for any new screen to it, and check the PNGs in the diff before you commit.

The marketing pages share their header, footer and styles through [`src/layouts/Site.astro`](src/layouts/Site.astro) and [`src/styles/site.css`](src/styles/site.css).

## Screenshots

The screenshots in [`src/assets/screenshots/`](src/assets/screenshots/) are real captures of the UI, each in a light and a dark version. To refresh them all, build `tess` from `main` of the main repo, then run:

```sh
node scripts/capture-screenshots.cjs ../tessaly/bin/tess
```

The script needs Go, because it builds the scripted chat agent `fakeacp` from the main repo next to `bin/tess`. The script uses demo data only: a throwaway data folder, a demo repo, fake agents, a local bare repo as `origin` and a fake `gh`. It never touches your own repos, `~/.tessaly` or GitHub, and it rewrites the temp path to `/home/you/code` before each capture. Set `PW_CHROMIUM_PATH` to use a Chromium you already have.

To show a screenshot on a docs page, the page must be `.mdx`:

```mdx
import Screenshot from '../../../components/Screenshot.astro';

<Screenshot name="board" alt="The Board tab with a column for each stage" />
```

`name` is the file name without `-light.png` or `-dark.png`. The page shows the version that matches the reader's theme.

## Writing the docs

- The docs are for people who use Tessaly. Developer and contributor docs live in the [wiki](https://github.com/tessaly-dev/tessaly/wiki) of the main repo.
- Document only what works on `main` of the main repo today. When a feature lands there, update or add its page here in a pull request.
- Use plain, short sentences and address the reader as "you".
- Link between pages with the full path and a trailing slash, such as `/docs/sign-in/`.
- There is one docs version until v1.0.
- Every feature page sets `since` in its frontmatter to the first release that has the feature. The page shows "Available since v0.2.0" under its title, linked to the changelog. A new page gets the version of the next release. Only pages that describe no one feature, the introduction and troubleshooting, leave it out. `pnpm e2e` fails when a feature page has no `since`.

  ```md
  ---
  title: Updates
  description: How Tessaly tells you a new version is out.
  since: v0.2.0
  ---
  ```

- When a release adds an option or a section to an existing page, write "Added in v0.2.0." at the start of that section. Leave the page's `since` as it is.

Every commit needs a DCO sign-off: `git commit -s`.

## Hosting

The site runs on Cloudflare Workers as static assets only: no adapter, no server code and no bindings. [`wrangler.jsonc`](wrangler.jsonc) names the Worker `tessaly-dev` and serves `dist/`. Security headers, including the CSP, are in [`public/_headers`](public/_headers), and `pnpm e2e` checks that every page and the docs search run under them.

Cloudflare Workers Builds settings:

| Setting | Value |
| --- | --- |
| Build command | `pnpm run build` |
| Deploy command | `pnpm exec wrangler deploy` |
| Non-production branch deploy command | `npx wrangler preview` (needs the `previews` block in `wrangler.jsonc`) |
| Root directory | `/` |
| Worker name | `tessaly-dev` (must match `wrangler.jsonc`) |

To check the config without deploying: `pnpm build && pnpm exec wrangler deploy --dry-run`.

