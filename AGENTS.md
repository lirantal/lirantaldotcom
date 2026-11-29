# Agent context: lirantal.com (Astro blog)

This file is for **coding agents** (Cursor, Copilot, etc.): project facts, conventions, and where to change things. Read it before editing layout, navigation, or content.

## Design guidance

Read **[docs/DESIGN.md](docs/DESIGN.md)** before changing layout, shared colors, or portfolio content. It records the owner-approved editorial direction, component patterns, palette, rationale, and visual-review lessons from PR #12. Keep detailed design decisions there; update it when a later review changes them.

- Use the selected **Forma Refined** design: Inter, a neutral black/gray/white palette, explicit filled/outlined CTAs, clear section names, and restrained 6px component corners. Keep the richer Speaking accents scoped to Speaking.
- Keep the latest homepage content and role wording. The asymmetric hero uses a rounded transparent portrait, neutral social icons below it, and compact inline Awarded recognition links. Preserve dated impact data and source links, Beyond This Blog, and Better Together. The full bio belongs in the press kit.
- Open-source copy uses self-contained headings that name the project, community, role, or work. Remove repeated caveats about current status, professional work, or what figures do not imply. Keep metric definitions concise and positive on the impact page, with dates and source links.
- **Light is the default**, regardless of OS preference. Honor an explicit saved dark-mode choice. The approved **soft-black** palette uses shared tokens in `base.css`, not independent per-page palettes.
- Verify content claims with sources: dated npm downloads are not unique users; arXiv entries are co-authored preprints, not automatically peer-reviewed papers.
- For visual changes, inspect rendered light/dark and responsive states. For shared theme or interaction changes, also check affected search, prose, focus, menu, and filter states. Build success alone does not verify appearance.

### Selected Forma Refined design

The [frontend-design skill](.agents/skills/frontend-design/SKILL.md) is installed through APM; restore with `apm install --frozen --target agent-skills`. The owner selected Forma Refined for the entire website in PR #30. [The rollout brief](docs/design-review/FORMA-ROLLOUT.md) and [design guide](docs/DESIGN.md) are authoritative. Design-lab routes and components are retired; production components live in `src/components/forma`, with shared tokens and styles in `src/assets/styles/forma*.css`. Preserve latest main content, every existing route, rich Speaking components, search/filters, SEO and machine-readable functionality. Historical theme rounds are references, not active alternatives.

### Design reviews with the impeccable skill

The [impeccable](https://github.com/pbakaus/impeccable) design skill is installed with [apm](https://github.com/microsoft/apm) (`apm.yml` → `.agents/skills/impeccable`; restore with `apm install`). Agents load it as the `impeccable` skill and run its commands as `/impeccable <command> <target>`:

- **`critique <target>`**: design review (Nielsen heuristics, specificity, personas). Runs a design-review agent and a detector agent in isolation, then writes a report to `.impeccable/critique/` (tracked).
- **`audit <target>`**: technical checks (accessibility, performance, theming, responsive).
- **`polish <target>`**: refinement pass that preserves the incumbent design; it reads the latest critique report.

Start each session with `.agents/skills/impeccable/scripts/impeccable context --target <file>`; there is no `PRODUCT.md`, so it treats `docs/DESIGN.md` and the code as the brief. The deterministic detector is `.agents/skills/impeccable/scripts/impeccable detect --json <files-or-url>`; URL scans need a Chromium, e.g. `IMPECCABLE_BROWSER=$(ls -d ~/.agent-browser/browsers/chrome-*/chrome | head -1)` in an orb. Inter and the retained Speaking gradients, calendar accent, and meaningful labels are owner-approved. Treat mechanical warnings on those explicitly retained choices as sanctioned; the selected homepage uses literal, unnumbered section names.

## Cloudflare hosting and migrations

Read [docs/CLOUDFLARE-MIGRATION.md](docs/CLOUDFLARE-MIGRATION.md) for the preview workflow, account/resource scope, routing, validation, and cutover/rollback procedure. Vercel remains the default build target for rollback; production uses the Cloudflare target through Git integration. `npm run build:cloudflare` selects the adapter-free Astro static build, omits Vercel Analytics, generates a compact routing manifest, and stages Static Assets without the R2 videos. `npm run cf:install` installs the isolated, pinned `cf` toolchain under `cloudflare/`; `npm run cf:build` bundles the prepared Worker and assets; `npm run cf:dev` runs the actual local Cloudflare runtime. The routing Worker is separate from Astro middleware/SSR. Production custom domains are limited to `lirantal.com` and `www.lirantal.com`; `nodejs-secure-coding.lirantal.com` is a separate active Lemon Squeezy checkout hostname, restored as a proxied A record to `3.33.255.208`. External `nodejs-security.com` buy links depend on it. Preserve that DNS record, the active book page and purchase links; do not attach this hostname to the website Worker or redirect `/buy/*` away from the vendor. Vercel is retained but was paused for billing/quota at cutover; read the rollback caveat in the migration documentation. All cloud operations must target account `lirantal-web` (`72bac654168b15b354744bf1e8b6762f`) and only this site's resources.

For migrations of other Vercel apps, use the reusable [vercel-to-cloudflare-migration skill](.agents/skills/vercel-to-cloudflare-migration/SKILL.md). It includes discovery, deployed acceptance, scoped cutover/rollback, handoff templates and an offline DNS auditor. Verify each app's runtime and resources rather than copying this site's architecture or account bindings.

## What this repo is

Static **Astro 6.x** site for **Liran Tal** — personal homepage plus blog. Production URL: `https://lirantal.com` (`SITE.origin` in `src/config.mjs`). **Node.js 24+** is required (`package.json` `engines`); Vercel uses `NODE_VERSION` in `vercel.json`.

## Tech stack

| Area | Choice |
|------|--------|
| Framework | Astro 6, Vite 7, `output: 'static'`, **`@astrojs/vercel`** (default adapter; no `middlewareMode: 'edge'`), `trailingSlash: 'never'` (**`_` prefix segments under `pages/` are not public routes**) |
| Styling | **Tailwind CSS 4** via **`@tailwindcss/vite`** in `astro.config.mjs` (no `@astrojs/tailwind`); **`@config`** in `base.css` loads **`tailwind.config.mjs`** (theme colors, fonts, typography overrides); **`@tailwindcss/typography`** and **Flowbite 4** loaded via `@plugin` directives in `src/assets/styles/base.css`. Keep Flowbite's form reset/theme tokens; unused charts, data tables, tooltips and editor styles are disabled. Scan site sources, not the entire Flowbite package; the homepage blocking-CSS budget is 140 KB decoded. |
| Content | Markdown/MDX under `data/blog/` |
| Images (build pipeline) | Built-in **`astro:assets`** (Sharp via `image.service` in `astro.config.mjs`), `Picture.astro` wrapper |
| Search | Pagefind: **`npm run build`** runs **`scripts/postbuild.sh`**, which indexes **`dist/client/`** or **`dist/`** then copies **`pagefind/`** into **`.vercel/output/static/`** when that folder exists (the Vercel adapter copies **`dist/`** before Pagefind runs, so this sync is required for live **`/pagefind/*`**). |
| Optional islands | Solid (`@astrojs/solid-js`), e.g. recognitions changelog |
| Analytics | Vercel Analytics (`@vercel/analytics/astro` in `VercelAnalytics.astro`) + optional GA via `@astrolib/analytics` in `MetaTags` when `SITE.googleAnalyticsId` is set (**no** `@astrojs/partytown`: it injected `~partytown/` URLs that crawlers requested as pages and saw **404** for virtual `partytown-sandbox-sw` scopes). Re-add Partytown only if you enable GA and want worker offload. |
| Icons | `astro-icon` v1 + Iconify (`@iconify-json/*`); import `{ Icon } from 'astro-icon/components'` |
| MDX embeds | `astro-embed` integration in `astro.config.mjs` (`embed()` before `mdx()`) |
| Aliases | `~` → `src/` (see `astro.config.mjs` → `vite.resolve.alias`) |
| TypeScript / lint | **TypeScript 6**, **ESLint 10** flat config (`eslint.config.mjs`; ignores `dist/`, `.vercel/`, `.astro/`, etc.) |

**Commands:** `npm run dev` (dev server **port 3001**), `npm run build` (runs **`astro build`** then **`scripts/postbuild.sh`** in one step—do not use bare **`astro build`** for production), `npm run postbuild` (Pagefind only, after a standalone **`astro build`**), `npm run preview`. **`vercel.json`** sets **`buildCommand`** to **`npm run build`**. Format: `npm run format`. Lint: `npm run lint` (same as `npm run lint:eslint`).

**npm:** `.npmrc` sets `legacy-peer-deps=true` because **`@astrolib/analytics`** peer range does not yet list Astro 6; installs are still valid. Prefer Node 24 locally (devcontainer image is `typescript-node:24`).

**Social-card renderer:** Satori is pinned to `0.35.1`. Version `0.35.2` throws `ReferenceError: __dirname is not defined` from its ESM bundle during the Node regression tests. Validate `npm test`, the production build, and `npm run check:social` before changing this pin.

**Tailwind theme:** `tailwind.config.mjs` at repo root extends `primary` / `secondary` palettes, Inter `fontFamily`, and prose `typography()` tweaks. Global entry CSS is **`src/assets/styles/base.css`** (imported from `BaseLayout.astro`).

## Global configuration

- **Performance:** read **[docs/PERFORMANCE.md](docs/PERFORMANCE.md)** before changing responsive images, Mermaid loading, or cache headers. It records measured baselines, optimization rationale, regression checks, and preview-versus-production limitations.

- **`src/config.mjs`** — `SITE` (name, title, description, origin, base path), `BLOG` (paths, posts per page), `PROFILE` (social URLs), `FOOTER` (link columns). Prefer editing this for site-wide strings and footer links rather than hardcoding in components.
- **`src/utils/permalinks.js`** — URL helpers: `getPermalink`, `getBlogPermalink`, `getHomePermalink`, `getCanonical`. Blog routes are derived from `BLOG.blog.pathname`, `BLOG.post.pathname`, `BLOG.tag.pathname`, `BLOG.category.pathname` (all under `config.mjs` → currently `blog`, `blog`, `tag`, `category`).
- Pass existing route paths (`Astro.url.pathname`, `page.url.current`) directly to `getCanonical`. `getPermalink` slugifies its input and collapses path separators, so it must not wrap an existing route. Paginated archives should use the current page URL. CI runs `node scripts/check-internal-links.mjs dist` after `npm run build:cloudflare` to check internal HTML references, canonical URLs, Markdown twins, and assets. When testing the Vercel rollback build locally, run `npm run build && npm run check:links`.
- Keep the `<!--email_off-->` / `<!--/email_off-->` comments around the shared body in `BaseLayout.astro`. They are [Cloudflare's documented opt-out](https://developers.cloudflare.com/waf/tools/scrape-shield/email-address-obfuscation/#prevent-cloudflare-from-obfuscating-email) from email rewriting: otherwise mail links and email-like code examples can become broken `/cdn-cgi/l/email-protection` links after deployment. The deploy-bundle check also rejects unprotected body email addresses. Verify the absence of those generated links on both hostnames after deployment; local builds cannot exercise Cloudflare's edge transformation.
- `scripts/legacy-speaking-redirects.mjs` recovers flattened aliases formerly advertised as speaking canonicals (e.g. `/speaking-events` → `/speaking/events`). The Markdown postbuild inserts exact permanent redirects into `.vercel/output/config.json` before filesystem and 404 handling. Only published event/talk pages and the affected archive indexes get aliases; do not replace this with a wildcard that redirects nonexistent slugs.

## Layout hierarchy

1. **`src/layouts/BaseLayout.astro`** — HTML shell, `MetaTags`, theme script, skip link, global `base.css`. Pagefind CSS/JS load only from `PageFindSearch.astro` (pages that render search), and only post articles (`data-pagefind-body` in `SinglePost.astro`) are indexed.
2. **`src/layouts/PageLayout.astro`** — BaseLayout + `Header` + `<main>` + `Footer`. Use for most marketing pages and blog **posts**.
3. **`src/layouts/BlogLayout.astro`** — PageLayout + centered page title slot (`<slot name="title" />`). Used for blog index, tag, and category listing pages.

**Design tokens:** Tailwind `primary` (blue) and `secondary` (pink), variable **Inter** from `@fontsource-variable/inter` (see `Fonts.astro`, `fonts.css`, `tailwind.config.mjs`). Dark mode uses a `class` on `<html>`, with shared soft-black token overrides in `src/assets/styles/base.css`. Portfolio-specific layout and styling live in `src/assets/styles/portfolio.css`; palette values and usage are documented in `docs/DESIGN.md`.

## Blog: how it works

### Source location and loading

- Posts live in **`data/blog/**/*.md`** and **`data/blog/**/*.mdx`** (including `data/blog/archives/` for older imports).
- **`src/utils/posts.js`** loads raw Markdown/MDX sources with an eager `?raw` glob, parses metadata and reading time through **`post-metadata.mjs`**, sorts by **`pubDate`** descending, and **drops posts with `draft: true`** from the public site, RSS, and listings. Keep compiled article imports out of this shared metadata path: they leak embed CSS into every page through social metadata and post lists. Only **`src/pages/[...blog]/[slug].astro`** imports article modules and passes **`Content`** to `SinglePost.astro`.

### Post identity and URLs

- **`id`** = filename without extension (e.g. `2025-10-15`).
- **`slug`** = frontmatter `slug` if set, otherwise same as `id`.
- **Post URL:** `/blog/<slug>` (from `[...blog]/[slug].astro` + `POST_BASE`).

### Frontmatter (typical)

Use a published post such as `data/blog/2025-10-15.md` as a template. Commonly:

- `title`, `description` (SEO + cards)
- `pubDate` (and often `date` — mirror for consistency)
- `draft: false` to publish
- `tags: ["tag-one", "tag-two"]` — drives `/tag/...` archives; **use lowercase** in YAML so tag pages match filters reliably
- `slug` — stable, URL-safe string
- `image` — **see images section below**
- Optional: `category` (string) for `/category/...` archives, `canonical` for syndication URLs, `excerpt` for teasers

**Reading time:** injected automatically by **`src/utils/remark-frontmatter-extensions.mjs`** (`readingTime` text, e.g. `3 min read`); do not set manually.

### Images — two different places

| Use case | Where to put the file | How to reference |
|----------|------------------------|------------------|
| **Cover / OG / list / hero** on post (frontmatter `image`) | **`src/assets/images/blog/`** | `image: ~/assets/images/blog/your-file.jpg` (must start with `~/assets` — required by **`src/utils/images.js`** → `findImage()`) |
| **Inline markdown** (body screenshots, diagrams) | **`public/images/blog/`** | `![alt](/images/blog/your-file.png)` |

**Large raster files:** run **`npm run blog:compress-images`** (Sharp: JPEG/PNG/WebP/GIF, resize + quality; tune with env vars in **`scripts/compress-large-blog-images.mjs`**). Ahrefs CSV exports are often **UTF-16**; pass the path as the first argument to only process **`/images/blog/*`** URLs from the file (sources under **`public/images/blog/`**). **`/_astro/*`** image URLs in reports are **built** assets from **`src/assets/images/blog/`**—compress sources, then **`npm run build`** so new hashed files deploy.

**Body image loading:** Markdown/MDX image syntax defaults to native lazy loading and asynchronous decoding via **`src/utils/remark-image-loading.mjs`**; public image dimensions are preserved by the separate dimensions plugin. Covers retain eager/high-priority loading. For a body image that must load eagerly, use an HTML/MDX `<img loading="eager" decoding="async" ...>` with explicit dimensions and alt text. Raw HTML/JSX and component-authored images keep their own loading policy. See **`docs/PERFORMANCE.md`** for measurements and scope.

Remote URLs in frontmatter `image` are supported if they start with `http://` or `https://`.

**Homepage Blog & articles:** `src/pages/index.astro` shows the three most recent published posts from `fetchPosts()`. `/writing` (labeled **Blog**) shows eight local posts with their cover images when available, plus archive, RSS, and external publication links.

### Blog routes (files)

| Route | File |
|-------|------|
| Paginated index | `src/pages/[...blog]/[...page].astro` |
| Single post | `src/pages/[...blog]/[slug].astro` |
| Tag archive | `src/pages/[...tags]/[tag]/[...page].astro` |
| Category archive | `src/pages/[...categories]/[category]/[...page].astro` |
| RSS | `src/pages/rss.xml.js` — **`export async function GET`**, `@astrojs/rss` v4; items use title/description/pubDate (full HTML body not inlined) |

Post page layout: **`SinglePost.astro`** (title, tags, share, cover `Picture`, MDX/Markdown body with `prose` classes). Book promo: `BooksHeroEmbed` below the post.

## Non-blog pages (inventory)

| Path | Source | Notes |
|------|--------|--------|
| `/` | `src/pages/index.astro` | Short **ProfileHero**, featured projects, speaking, Blog & articles, research, open source, books, and community quote |
| `/writing` | `src/pages/writing.astro` | Blog directory (labeled **Blog**), recent local posts, archive and RSS links, publication links, and selected external articles |
| `/speaking/press-kit` | `src/pages/speaking/press-kit.astro` | Short/full bios, downloadable bio and portrait, organizer details |
| `/media` | `src/pages/media.astro` | Verified media coverage, interviews, and community references from `src/data/media.ts`; editorial highlights prefer established media outlets |
| `/research/reports` | `src/pages/research/reports.astro` | Industry reports and chapters, with explicit contribution credits |
| `/recognitions` | `src/pages/recognitions.astro` | `RecognitionAwards` + static `Changelog.astro` with progressive category filters |
| `/books/nodejs-secure-coding` | `src/pages/books/nodejs-secure-coding.astro` | Long book landing; book covers from `~/assets/images/book-cover-*` |
| `/games/chatgpt-chat-meme-generator` | `src/pages/games/...` | iframe embed |
| `/games/chatgpt-security-models-ui` | `src/pages/games/...` | iframe embed |
| `/rss.xml` | `src/pages/rss.xml.js` | Feed from `fetchPosts()` |
| `/speaking` (+ `/talks`, `/talks/<slug>`, `/events`, `/events/<slug>`, `/recordings`, `/podcasts`) | `src/pages/speaking/**` | `SpeakingLayout` (sub-nav + invite CTA); see **Speaking pages** below |
| 404 | `src/pages/404.astro` | |

There is **no separate `/about` route**; the full bio lives in **`public/press/liran-tal-bio.txt`**, displayed and downloadable from the speaking press kit.

## Portfolio content

- **Open source:** `/open-source` is the dedicated hub; `/projects`, `/contributions`, and `/impact` beneath it contain curated tools, sourced upstream stories, and metric definitions. The homepage keeps `#open-source` and the dashboard, with highlights linking into the hub. `src/data/open-source.ts` owns curated roles/stories; `src/data/open-source-impact.json` owns the dated public merged-PR snapshot. The namespace filter includes organization and professional work. To refresh, fetch every page of the recorded GitHub search, require `incomplete_results: false`, verify all results are unique and the collected count matches `total_count`, then replace totals, per-repository counts, and date together. Do not fetch metrics during builds/visits, copy the entire GitHub feed, or infer a CVE from the Node.js hardening contribution. `src/data/gitranks.json` holds the owner-supplied GitRanks snapshot, with profile/capture dates and provenance; refresh all related ranks and scores together. Personal ranks require a dated source; link to the profile if unavailable. Update section-specific cards in `social-cards.ts` and `check-social-cards.mjs` when adding routes.

- **`src/data/portfolio.ts`** holds curated papers (with full co-author credits and arXiv IDs), projects, books, publications, external writing, and the short bio. These are selections, not exhaustive lists. Verify authorship and links before adding entries; arXiv papers are labeled preprints, not peer-reviewed publications.
- **`src/data/project-impact.json`** supplies per-project stars and monthly npm downloads for the open-source catalog and overview. Refresh all listed repositories/packages together from the recorded official API URLs. Require exact npm package-name matches before reading `downloads.monthly`; retain package update timestamps and set the capture date only after every fetch succeeds. Keep monthly labels and source links. These callouts have a separate scope/date from the homepage dashboard, and require no build-time or visitor API requests.
- **`src/data/npm-downloads.json`** is a dated snapshot for five selected maintained packages. Counts come from `https://api.npmjs.org/downloads/point/<start>:<end>/<package>`. To refresh, fetch `last-month` for every listed package and replace all counts and both dates together, only when every response succeeds and covers the same window. The displayed total is computed from this file. It measures package downloads (including dependency installs), not people; no npm API calls happen during builds or page visits.
- **`src/assets/styles/portfolio.css`** scopes editorial styles to `.portfolio` on the homepage, Blog directory, and press kit. Existing blog and speaking layouts retain their styles.
- The local **`liran-tal-portrait.jpg`** comes from `https://github.com/lirantal.png`; **`path-traversal-book-cover-light.png`** comes from `https://www.nodejs-security.com/images/book/book-path-traversal-cover-light.png`. The **Code Injection** cover also comes from nodejs-security.com. Other covers and the stage photo reuse existing assets. Keep authentic cover art; the current shelf order and image treatment are documented in `docs/DESIGN.md`.

## Media and external publications

- `src/data/media.ts` records verified coverage and interviews, including publication date when available, language, original Hebrew title, exact involvement, and sponsorship disclosures. `MediaList.astro` renders the homepage selection and `/media` archive. Featured ranks prefer established media outlets over community blogs; never infer an endorsement from a citation.
- TheMarker’s March 20, 2025 article metadata and quoted/mentioned role were confirmed by Liran on November 1, 2026; credit Ran Bar-Zik as the writer. The New Stack’s October 30, 2026 entry was verified from the publisher’s indexed article text; preserve its HPE sponsorship disclosure and describe the involvement as a featured talk.
- Thomas Gentilhomme’s French book reference is corroborated by `https://github.com/lirantal/npq` (media coverage section). Google Docs could not be read directly; use the project’s English title label and a limited npq reference claim, with no invented quotation or publication date. OSTechNix’s npq walkthrough was published December 20, 2019 and updated December 14, 2022; the archive uses its original publication date.
- `src/data/media-pending.json` preserves supplied links whose contents could not be verified. These are not rendered publicly. Verify the article title, date, and involvement before moving an item into media coverage or external writing.
- Authored guest articles belong in `externalWriting` in `src/data/portfolio.ts` and appear on `/writing`, separately from reporting about Liran. For the Infosecurity Magazine opinion (December 2, 2021), the publisher blocked automated access; Liran supplied the article text, title, date, and explicit authorship confirmation on November 1, 2026.
- `src/data/research-reports.ts` holds reports and chapters, rendered by `ReportList.astro`. Keep co-author credits and distinguish authorship of one report analysis from authorship of the entire report. Reports do not increase the preprint count.

## Speaking pages

- **Data source:** `README.json` from [`lirantal/public-speaking`](https://github.com/lirantal/public-speaking) (generated by gigsboat). **`src/utils/speaking.js`** → `getSpeaking()` fetches `SPEAKING.dataURL` (`src/config.mjs`) once per build and falls back to the committed snapshot **`src/data/speaking.json`** if the fetch fails. Refresh the snapshot occasionally by downloading that URL over the file. Do not edit speaking data here; change it in the public-speaking repo.
- **Model:** each item becomes an **event** (`/speaking/events/<YYYY-MM-DD>-<name-slug>`). Conference, meetup, webinar and workshop items with the same normalized title are grouped into a **talk** (`/speaking/talks/<title-slug>`). Podcasts and articles are listed on `/speaking/podcasts`. Items with `status: opted-out` are dropped. "Upcoming" is computed at build time, so the schedule is only as fresh as the last deploy.
- **Freshness:** **`.github/workflows/sync-speaking-data.yml`** runs every 6 hours. When README.json `items` differ from the snapshot it commits the new `src/data/speaking.json` to `main`; when an upcoming event has passed since the latest commit it pushes an empty commit. Either push triggers the normal Vercel Git deploy (no deploy hooks or Vercel tokens).
- **Topics** are inferred from talk titles by the regexes in `TOPICS` (first match wins; the last entry is the catch-all). Adjust those rules to re-classify talks.
- **Components:** `src/components/speaking/*` (stats band, event rows, talk items, video cards, client-side `Filters` that read `data-filter-item` / `data-<name>` attributes and sync to the query string, e.g. `/speaking/events?type=workshop`).
- **Invite links** point at `SPEAKING.inviteURL` (LinkedIn) and `SPEAKING.inviteXURL` (X) in `src/config.mjs`.

## Navigation and footer

- **Header:** `src/components/widgets/Header.astro` — logo → home, links from `NAVIGATION` in `config.mjs`. Research links to `/research`; Open source and Books link to homepage sections; Blog links to the publication hub (with `/blog` archive access). Mobile navigation closes on selection or Escape.
- **Footer:** `src/components/widgets/Footer.astro` — “Recognitions” link, columns from **`FOOTER`** in `config.mjs`, RSS icon.

Adding a **new top-level page**: create `src/pages/<name>.astro` (or a folder with `index.astro`), use **`PageLayout`** with a `meta` object (`title`, `description`, `canonical` via `getCanonical(...)`), then **add a link in `Header.astro` and/or `Footer.astro` / `config.mjs`** as appropriate.

## Markdown / MDX

- Shiki theme: **github-dark**, wrap enabled (`astro.config.mjs`).
- MDX enabled for `.mdx` posts.
- Embeds: `astro-embed` is installed and wired via **`embed()`** in `astro.config.mjs` (must run **before** `mdx()`). Use patterns from archive MDX (e.g. `Tweet` from `astro-embed`).

## Data files

- **`src/data/recognitions.json`** — used by recognition-related UI where imported.

### Research hub

- **`/research`** is the overview; `/research/papers` and `/research/advisories` have dedicated archive pages. **`src/data/research.ts`** defines the patent, lockfile injection, npm guidance, AI security, and supply-chain pages rendered by **`src/pages/research/[slug].astro`**. Navigation and overview links derive from the same data. **`ResearchLayout.astro`** uses the shared portfolio tokens and wraps its sub-navigation at small widths.
- Papers remain in **`src/data/portfolio.ts`**, with full co-author credits, arXiv identifiers, and preprint labels. The homepage and Research hub use **`PaperList.astro`** for their recent-paper selections. Keep the existing `/#research` homepage anchor working.
- **`src/data/research-advisories.json`** is a dated snapshot of *all pages* of the public GitHub `credit:lirantal` query. Preserve the exact GHSA URL, CVE if present, package, displayed ecosystem, severity, publication date, and withdrawn status for every record. Refresh the entire snapshot together, check unique GHSA IDs and the query's total, then update `asOf`. Do not scrape during builds or visitor requests. Active and critical totals derive from non-withdrawn records; advisory counts are not claims of distinct CVEs or sole discovery.
- The Google Scholar profile is linked for citation totals and h-index. No numeric Scholar metrics were independently readable during implementation; do not invent them, treat unavailable counts as zero, or substitute another database's totals without explicit attribution and a dated source.
- Patent copy distinguishes an application from a grant. The verified record is US20160139914A1, listed as abandoned by Google Patents. Do not claim additional inventions from similarly named inventors, or count publications from one family as separate inventions.
- Preserve source trails: the 2019 npm guidance was co-authored with Juan Picado; OWASP credits it as the original basis of its evolving cheat sheet. GitLab's Black Hat EU 2021 work by Dennis Appelt and Greg Johnson explicitly extends Liran's 2019 lockfile research. The event-stream post-mortem was co-authored with Danny Grander. anti-trojan-source is defensive tooling, not a claim to the original Trojan Source discovery.

## Agents readiness (HTTP discovery)

This overlaps with what some call **agentic SEO**: signals that help automated clients (agents, scanners) find machine-readable and human-oriented documentation without scraping HTML. It is separate from traditional HTML meta and sitemaps.

Normative references: [RFC 8288](https://www.rfc-editor.org/rfc/rfc8288) (Web Linking), [RFC 9727](https://www.rfc-editor.org/rfc/rfc9727) (api-catalog well-known URI and catalog document), [RFC 9264](https://www.rfc-editor.org/rfc/rfc9264) (`application/linkset+json`).

### Requirements

- **Homepage `Link` header (production).** A `GET /` response on `SITE.origin` must include an HTTP **`Link`** header with **registered** relation types where applicable: at minimum **`api-catalog`**, **`ard`**, **`describedby`**, **`service-desc`**, and **`service-doc`** ([RFC 9727 Section 3](https://www.rfc-editor.org/rfc/rfc9727#section-3), [IANA link relations](https://www.iana.org/assignments/link-relations/)). It also advertises the compatibility URL `/.well-known/ai-catalog.json` with `rel="ai-catalog"`. Targets should be path-absolute URIs in the header (e.g. `</.well-known/api-catalog>; rel="api-catalog"`).
- **API catalog URL and media type.** `GET /.well-known/api-catalog` must return **200** and **`Content-Type: application/linkset+json`** with the RFC 9727 **profile** parameter `profile="https://www.rfc-editor.org/info/rfc9727"` ([RFC 9727 Section 4.2](https://www.rfc-editor.org/rfc/rfc9727#section-4.2), [RFC 9264](https://www.rfc-editor.org/rfc/rfc9264)). The catalog file in the repo has **no filename extension** so Vercel can set this type via **`vercel.json`**; do not rename it to `.json` without adjusting headers.
- **AI Catalog compatibility endpoint.** `GET /.well-known/ai-catalog.json` lists the same public resources as the ARD manifest using AI Catalog fields and includes `specVersion` and `host` metadata. Keep the resource URLs and descriptions aligned with **`public/.well-known/ard.json`**, but omit ARD-only fields such as `@context`, `capabilities`, and `representativeQueries`; serve it as `application/json` with CORS enabled for public registries.
- **Catalog body (linkset).** The JSON must contain a top-level **`linkset`** array. Entries describe the read-only **`/api/posts.json`** API with its OpenAPI description at **`/openapi.json`**, and the public **RSS** feed. Each entry has an **`anchor`**, **`service-desc`**, **`service-doc`** (`/docs/agents.md`), and **`status`** (`/health.json`). The posts API entry also links the first page using the registered **`item`** relation.
- **Health endpoint.** **`public/health.json`** must remain deployed at **`/health.json`** so the catalog’s **`status`** link resolves (minimal JSON body, e.g. `{"status":"ok"}`).
- **Public API.** **`src/pages/api/posts.json.ts`** exports the full published post metadata collection. **`src/pages/api/posts/cursor/[cursor].json.ts`** exports static pages of up to 50 posts using numeric offset cursors. Keep **`public/openapi.json`**, the API catalog, the developer portal, SDK, and this response shape aligned. Endpoints are read-only, static, unauthenticated, and do not implement server-side search.
- **Agent discovery files.** Keep **`public/llms.txt`**, **`public/.well-known/ard.json`**, **`public/.well-known/ai-catalog.json`**, **`public/.well-known/agent-skills/index.json`**, **`public/skills/lirantal-blog-research/SKILL.md`**, **`public/plugin.json`**, and **`public/agent-view.json`** consistent. Each ARD entry has exactly one of `url` or `data`, a valid media type, and 2–5 `representativeQueries`; the AI Catalog lists the same resources with its catalog fields and excludes ARD-only fields. When the skill changes, update its SHA-256 `digest` in the discovery index.
- **`describedby` and `service-doc` targets.** **`public/.well-known/site-for-agents.json`** and **`public/docs/agents.md`** must stay consistent with the homepage **`Link`** header targets and with what the catalog describes.
- **robots.txt and Content Signals.** **`GET /robots.txt`** must be served from **`public/robots.txt`** (copied into the build output: **`dist/client/`** when a server-like build is used, otherwise **`dist/`**). Under **`User-agent: *`**, include a **`Content-Signal:`** line that declares **`ai-train`**, **`search`**, and **`ai-input`** explicitly ([Content Signals](https://contentsignals.org/), [IETF draft](https://datatracker.ietf.org/doc/draft-romm-aipref-contentsignals/)). Current site-wide policy: **`Content-Signal: ai-train=no, search=yes, ai-input=yes`** (classic search indexing and AI input such as RAG / grounding / generative search answers are allowed; model training is not). Do not drop this line when editing crawl rules or the sitemap URL. Validator reference: [isitagentready.com — Content Signals skill](https://isitagentready.com/.well-known/agent-skills/content-signals/SKILL.md).
- **Markdown for agents.** The build emits `.md` twins next to generated HTML pages, including `/index.md`, and advertises those twins using `rel="alternate"`. It also emits `.md` twins for every static `/api/` JSON/text response (including all cursor pages) and every `llms.txt` index. Generated Markdown starts with a top-level heading and retains canonical URLs and JSON payloads. **`scripts/generate-markdown-pages.mjs`** creates hidden **`dist/_markdown/**/*.md`** copies for production content negotiation. It patches **`.vercel/output/config.json`** so direct twins have **`Content-Type: text/markdown; charset=utf-8`** and **`Accept: text/markdown`** or a recognized AI crawler user agent receives Markdown with the appropriate **`Vary`** and estimated **`x-markdown-tokens`** headers. Unknown URLs receive a readable Markdown 404 for Markdown requests; unknown `/api/*` paths receive a structured JSON 404. Direct twins must be copied into **`.vercel/output/static/`** as part of the postbuild. Do not replace this with Astro **`src/middleware.ts`** unless prerendered static routing has been retested; prior Astro middleware / SSR attempts broke Vercel static routing. Normative background: [HTTP negotiation](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Content_negotiation), [Cloudflare: Markdown for Agents](https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/), [isitagentready — markdown negotiation skill](https://isitagentready.com/.well-known/agent-skills/markdown-negotiation/SKILL.md).
- **Agent mode.** **`scripts/generate-markdown-pages.mjs`** inserts a query-aware route into **`.vercel/output/config.json`** before the filesystem handler so `/?mode=agent` serves static **`/agent-view.json`** despite the homepage being a static file. Keep it aligned with `/openapi.json`, the API resources, auth requirements, and available agent skills; don't claim an MCP server or write API.
- **WebMCP blog search.** **`src/components/blog/BlogAgentSearch.astro`** publishes a search form on `/writing`. **`src/scripts/register-blog-search.js`** registers `search_blog_posts` on the homepage and `/writing`, independently of the search form, through `document.modelContext`, with `navigator.modelContext` as a trailing compatibility fallback. The tool filters `/api/posts.json` metadata locally and only returns article links and summaries.
- **JSON-LD identity.** The homepage uses `Person` structured data with `sameAs` links from **`PROFILE`** in `src/config.mjs`. Add only verified profile URLs; do not invent Wikipedia or Wikidata entities.

### How this site implements it

| Piece | Role |
|--------|------|
| **`vercel.json`** → `headers` for `"/"` | Injects a single comma-separated **`Link`** header on the homepage only (Vercel edge). |
| **`vercel.json`** → `headers` for `"/.well-known/api-catalog"` | Sets **`Content-Type: application/linkset+json`** with the RFC 9727 **profile** so the catalog document matches [RFC 9727 Section 4.2](https://www.rfc-editor.org/rfc/rfc9727#section-4.2). |
| **`public/.well-known/api-catalog`** | **API catalog** (linkset JSON): entries for the posts API and RSS feed, each with **`service-desc`**, **`service-doc`**, and **`status`** per Appendix A.1. |
| **`public/health.json`** | **Status** target for the catalog entry (`GET /health.json` → static liveness JSON). |
| **`src/pages/api/posts.json.ts`** + **`public/openapi.json`** | Read-only JSON post metadata API and its OpenAPI 3.1 description. |
| **`src/pages/api/posts/cursor/[cursor].json.ts`** + **`packages/site-sdk/`** | Static 50-item cursor pagination endpoint and JavaScript client. |
| **`public/.well-known/site-for-agents.json`** | **`describedby`** target: short JSON with site name, RSS, sitemap, repo, and pointers to this file and the catalog. |
| **`public/docs/agents.md`** | **`service-doc`** target: human-readable stub that points agents at **this `AGENTS.md`** in the repo. |
| **`public/llms.txt`, `public/.well-known/ard.json`, `public/.well-known/ai-catalog.json`, `public/.well-known/agent-skills/index.json`, `public/plugin.json`, `public/agent-view.json`** | Agent navigation, ARD/AI Catalog, skill/plugin metadata, and the structured site view. |
| **`public/robots.txt`** | **`robots.txt`**: **`Allow`**, **`Sitemap`**, and **`Content-Signal`** under **`User-agent: *`** for crawler and AI-usage preferences. |
| **`scripts/generate-markdown-pages.mjs`** + **`.vercel/output/config.json`** | **Markdown negotiation**: built HTML pages are converted into hidden static Markdown files and returned from the original URL when the request includes **`Accept: text/markdown`** or a recognized AI crawler sends its **`User-Agent`**. The response varies on the matching request header. |

The **`Link`** header currently advertises: **`api-catalog`** → `/.well-known/api-catalog`, **`ard`** → `/.well-known/ard.json`, **`ai-catalog`** → `/.well-known/ai-catalog.json`, **`describedby`** → `/.well-known/site-for-agents.json`, **`service-desc`** → `/openapi.json`, **`service-doc`** → `/docs/agents.md`.

### Expectations

- **After a Vercel deploy**, third-party scans (e.g. `POST https://isitagentready.com/api/scan` with `{"url":"https://lirantal.com"}`) should report **`checks.discoverability.linkHeaders`** as **pass** (homepage **`Link`** relations present), **`checks.discovery.apiCatalog`** as **pass** (catalog URL, content-type, and **`linkset`** structure), **`checks.botAccessControl.contentSignals`** as **pass** (**`Content-Signal`** declares **`ai-train`**, **`search`**, and **`ai-input`** on **`robots.txt`**), and **`checks.contentAccessibility.markdownNegotiation`** as **pass** (**`Accept: text/markdown`** returns Markdown with **`Content-Type: text/markdown`**).
- **`GET /health.json`** in production should return **200** and **`application/json`** with a small JSON body suitable for liveness checks.
- **Local dev** (`npm run dev`, `astro preview`) does **not** apply **`vercel.json`** headers or generated **`.vercel/output/config.json`** routes; verify Markdown negotiation by inspecting **`.vercel/output/config.json`** after **`npm run build`** or by testing the production deployment.
- SEO crawlers may flag **broken JavaScript** and **broken CSS** on many pages for the same reason: **`/pagefind/pagefind-ui.js`** and **`/pagefind/pagefind-ui.css`** (loaded by [PageFindSearch.astro](src/components/widgets/PageFindSearch.astro) on blog listing pages) are emitted together by Pagefind into **`pagefind/`**; if either **404**s, the whole bundle is missing from the deploy output. **`www`** vs apex are duplicate reports for the same assets.
- If **`SITE.origin`** in **`src/config.mjs`** ever changes, update **absolute `https://` URLs** inside **`public/.well-known/api-catalog`** (and any other hardcoded origin strings in **`site-for-agents.json`**) so anchors and `href` values stay aligned with production.

## Checklist: new blog post

1. Add **`data/blog/YYYY-MM-DD.md`** (or `YYYY-MM-DD_short-title.md`).
2. Fill frontmatter; set **`draft: false`** to publish.
3. Add cover asset under **`src/assets/images/blog/`** and set **`image: ~/assets/images/blog/...`**.
4. Add inline images to **`public/images/blog/`**; reference as **`/images/blog/filename.png`**.
5. Run **`npm run build`** locally to confirm **`dist/.../pagefind/`** (and **`.vercel/output/static/pagefind/`** after a Vercel adapter build) and paths (optional: `npm run dev`).
6. Published posts automatically appear in the homepage and Blog directory's recent-post lists.

## Conventions for agents

- Match existing **Tailwind** and **component** patterns; prefer **`PageLayout`** + widgets over one-off full HTML pages.
- Prefer **`config.mjs`** for site name, URLs, and footer columns.
- Do not rely on drafts appearing on the site — they are filtered in **`posts.js`**.
- Keep **slug** stable after publish (URLs and external links).
