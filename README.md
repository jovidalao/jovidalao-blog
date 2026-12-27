# jovidalao.com

Personal site of jovidalao, plus the Peelday site at [peelday.jovidalao.com](https://peelday.jovidalao.com) and the Converloop showcase subdomain at [converloop.jovidalao.com](https://converloop.jovidalao.com), built with Next.js static export. Converloop also has its independent official product site and repository at [converloopai.com](https://converloopai.com).

## Stack

- React + Next.js App Router + TypeScript
- CSS Modules
- Local Markdown content rendered at build time
- Static export; Cloudflare Pages builds and publishes all three sites from `main`

The site intentionally has no account system, authentication, database, or runtime content API because the original product is a public, read-only personal site.

Hanken Grotesk and IBM Plex Mono are bundled in `src/fonts` with their SIL Open Font License files and source hashes. `next/font/local` serves them from the static export; builds do not fetch Google Fonts. Keep the font files, licenses and `sources.json` together when updating typography.

The jovidalao.com share images `public/og-{en,zh}.png` are rendered from `scripts/og-image.html` with headless Chrome (the command is in the file). Re-render them when the home copy, app icons or sky artwork change, and bump the `?v=` revision in `src/app/layout.tsx` and `src/app/zh/page.tsx`. The Peelday build keeps its own metadata.

The personal homepage uses local WebP files in `public/home` from VenustAI’s [Kites & curiosity](https://backgrounds.venust.ai/themes/kites-curiosity) (desktop, mobile and evening) and [Peach horizon](https://backgrounds.venust.ai/themes/peach-horizon) (contact card). The original filenames identify the [CC0 images](https://backgrounds.venust.ai/license). The homepage header and hero share `--home-bar-height` so the sky reaches the top of the page. The header links jump to `#apps`, `#about`, `#updates` and `#contact`.

## Local development

Use Node **22.22.2** (see `.node-version`) and pnpm **10.11.1** (see `packageManager` in `package.json`). Activate those versions with your preferred version manager before installing dependencies.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Blog posts live in `content/blog/en` and `content/blog/zh`. Images referenced by posts live in `public/blog`. Adding or changing content requires a new build and deployment.

Run the Peelday site with `SITE=peelday pnpm dev` (uses `.next-dev-peelday`) or the Converloop subdomain with `SITE=converloop pnpm dev` (uses `.next-dev-converloop`), so dev servers do not overwrite each other.

Development uses `.next-dev` (or the site-specific dev directory); production builds use `.next` and export to `out`. Keeping these separate lets `pnpm build` run while `pnpm dev` is open without overwriting its Webpack modules. Restart dev once after changing this configuration, then reload any tabs that still hold the old modules.

## Build and preview

Every build exports the site to `out`, regardless of hosting provider or `CF_PAGES`:

```sh
pnpm build
pnpm typecheck
pnpm check:static
pnpm preview
```

Prefix each command with `SITE=peelday` to build, check and preview `peelday.jovidalao.com`, or `SITE=converloop` for `converloop.jovidalao.com`. All variants write to `out`, so build the one you want to preview last.

The static checker derives page routes from the App Router and article paths from Markdown files. It checks nonempty HTML, 404, RSS, sitemap, robots, local resources referenced by HTML, and the absence of the server-only `/_next/image` endpoint. It does not test browser interactions or every resource inside CSS.

Preview uses the pinned Cloudflare Wrangler development tool to serve `out` at `http://127.0.0.1:8788`. It verifies the export before starting. `pnpm start` is an alias for the same static preview. Neither command rebuilds the site: run `pnpm build` after editing content or code. `next start` is not used with static export.

Use `pnpm dev` for hot-reload development; verify the exported files locally before publishing. Test deep links, refreshes, 404 status codes, English/Chinese navigation, themes, images and mobile layout.

## Three sites, one codebase

`SITE=peelday` switches `pageExtensions` in `next.config.ts` to `peelday.tsx`/`peelday.ts`, and `SITE=converloop` switches them to `converloop.tsx`/`converloop.ts`, so each subdomain build sees only its own route files; the default build is `jovidalao.com` and never sees either subdomain's routes. All three sites share components, styles, the top row with the theme and language switches (`TopBar`, which scrolls with the page) and the Footer; both take a `site` prop and link across sites by absolute URL. The palette comes from `data-site` on `<html>`: `globals.css` holds the personal site's coastal palette and Peelday's cream-and-red block, and the Converloop subdomain keeps the plain `:root` values.

jovidalao.com:

- `/` and `/zh`
- `/blog` and `/zh/blog` (unpublished while `BLOG_PUBLISHED` is false)
- `/rss.xml`, `/sitemap.xml`, and `/robots.txt`

peelday.jovidalao.com (`SITE=peelday`):

- `/` and `/zh`
- `/privacy`, `/terms` and their `/zh` versions (the Peelday app and App Store listing link here)
- `/sitemap.xml` and `/robots.txt`

converloop.jovidalao.com (`SITE=converloop`):

- `/` and `/zh` (the Converloop product showcase inside the personal-site navigation, with an explicit link to `converloopai.com`)
- `/sitemap.xml` and `/robots.txt`

`public/_redirects` redirects `/converloop`, `/zh/converloop`, and legacy desktop paths to `https://converloop.jovidalao.com/`, sends Converloop legal/support paths to `https://converloopai.com/`, and sends Peelday paths to `https://peelday.jovidalao.com/`. The rules list pages one by one rather than splats, because the home page still loads images from `/converloop/` and `/peelday/`.

## Deployment

GitHub is the source of truth. A push to `main` publishes all three sites; nothing is
deployed from a local machine. Three Cloudflare Pages projects build this repository
with `pnpm build`, output `out`, Node `22.22.2` and `PNPM_VERSION=10.11.1`:

| Pages project | `SITE` | Domain |
| --- | --- | --- |
| `jovidalao-blog` | not set | `jovidalao.com` |
| `peelday` | `peelday` | `peelday.jovidalao.com` |
| `converloop` | `converloop` | `converloop.jovidalao.com` |

Every other branch gets a preview URL from each project, linked in the pull request's
checks. The `Check` workflow builds and verifies all three sites on pull requests and on
`main`. Redirects come from `public/_redirects`.

After a push, confirm the Pages checks on the commit and then the live domain: English
and Chinese pages, redirects, RSS/sitemap/robots and 404. To roll back, use "Rollback to
this deployment" in the Pages project, then revert the commit.

`jovidalao.com` was served by Nginx on OCI from 2026-11-14. That server and
`scripts/deploy-oci.sh` are kept only as a fallback; using them again also needs the apex
DNS record pointed back to the `oci-websites-20261114` tunnel.

## Automatic release updates

`src/data/releases.json` holds the version numbers and the "Lately" list on the home page,
newest first. Every hour the `Update releases` workflow runs `pnpm update:releases`, which
reads PopAllInOne's latest GitHub release with its English and Chinese changelogs, and the
App Store versions and release notes of Peelday and Converloop. A new version is added,
all three sites are built and checked, and the result is pushed to `main`, which
publishes it. No AI is involved, so write the release notes in both languages before
releasing. To publish without waiting, run the workflow from the Actions tab. Entries can
be edited by hand afterwards; existing ones are never overwritten.

Screenshots, feature copy and Converloop's own changelog are not updated this way. GitHub
disables scheduled workflows in a public repository after 60 days without activity;
re-enable it in the Actions tab.

## Editing in the cloud

Claude Code and Codex can work from the GitHub repository alone: `pnpm install
--frozen-lockfile`, then `bash scripts/check-sites.sh` for all three sites or with `home`,
`peelday` or `converloop` for one. No secrets are needed. Work on a
branch, open a pull request, review its Pages previews and merge to publish. To publish a
post, add `content/blog/en/<slug>.md` and `content/blog/zh/<slug>.md`; the first one also
needs `BLOG_PUBLISHED` set to true in `src/consts.ts`.

Refreshing the Converloop showcase needs the private `converloopai` repository as well.
Add it to the session and pass its path to `pnpm sync:converloop`.

`next.config.ts` keeps `output: "export"` and `images.unoptimized`. Both sites render
at build time and serve images directly; there is no Next.js runtime server. Do not
introduce request-time features without a separate architecture decision.

## Keeping the Converloop showcase in sync

The blog renders the same Server Components, translated copy and product assets as the
standalone website, with the blog navigation and Footer and an explicit official-site button.
It does not embed the live website or depend on another checkout during deployment.

After editing the source in the sibling `converloopai` checkout, run:

```sh
pnpm sync:converloop
# Or: pnpm sync:converloop /absolute/path/to/converloopai
pnpm build
pnpm typecheck
pnpm check:static
```

The sync command updates only `src/components/converloop`, product assets under
`public/converloop`, and the device-artwork attribution document. Import adaptations
are checked explicitly; review the sync script if an upstream import changes. Do not
edit the generated components directly. Route metadata, blog navigation, and the
shared blog design tokens remain owned by this repository. The Footer uses the
canonical Converloop CSS module directly; the navigation bar and the home page own
their styles. Product captures on home are static imports with content-hashed URLs.
The home page's Converloop App Store button also uses the synced product
configuration, keeping its country-neutral download URL identical to the showcase
and official site. Update the home page's English and Chinese availability labels
in `src/i18n/home.ts` when the product's release status changes.

## Documentation

[AGENTS.md](AGENTS.md) owns agent routing and project constraints; [REVIEW.md](REVIEW.md) lists concrete review risks. `CLAUDE.md` imports the same agent guidance. The README owns current setup and deployment; the static deployment plan is a historical report. Only read its dated details when investigating that migration.

The copied device-artwork guide records paths in the upstream `converloopai` repository; generated assets here live under `public/converloop/` and components under `src/components/converloop/`. Refresh it from the upstream guide through the sync workflow when updating the showcase. For documentation-only changes, check sources, links and commands and run `git diff --check`; a new app build is unnecessary.
