# lirantal.com

[![lirantal.com social card](docs/design-review/social-cards/home.png)](https://lirantal.com)

Liran Tal’s personal website and blog brings together writing on JavaScript and open-source security, security research, developer tools, conference talks, and books. The site is built with Astro and Tailwind CSS, with articles written in Markdown and MDX and a Pagefind search index generated at build time.

[Visit the site](https://lirantal.com) · [Browse the blog](https://lirantal.com/blog) · [Explore the research](https://lirantal.com/research) · [Find talks and recordings](https://lirantal.com/speaking) · [Subscribe via RSS](https://lirantal.com/rss.xml)

## Run locally

Use Node.js 24 or newer. From the repository root, install the project’s pinned npm version and dependencies, then start Astro.

```sh
bash .github/scripts/setup-npm.sh
npm install --no-package-lock
npm run dev
```

Open [localhost:3001](http://localhost:3001). To preview the built site, including the generated Pagefind index, run `npm run build` followed by `npm run preview`.

## Find your way around

| Path | What lives there |
| --- | --- |
| [`data/blog/`](data/blog/) | Blog articles and archived posts in Markdown and MDX |
| [`src/pages/`](src/pages/) | Astro routes for the portfolio, blog, feeds, and JSON API |
| [`src/data/`](src/data/) | Curated portfolio data, including open-source projects and media coverage |
| [`src/config.mjs`](src/config.mjs) | Site metadata, blog paths, social links, and footer configuration |
| [`src/components/`](src/components/) and [`src/layouts/`](src/layouts/) | Shared components and page layouts |
| [`public/`](public/) | Static assets, API discovery documents, and inline blog images |
| [`scripts/`](scripts/) and [`cloudflare/`](cloudflare/) | Post-build generation, deploy checks, and Cloudflare routing |

To add an article, start from an existing post under `data/blog/`. Set a title, description, publication date, stable slug, and lowercase tags in the frontmatter. Posts marked `draft: true` stay out of the published site. Put cover images in `src/assets/images/blog/` and reference them with `~/assets/images/blog/<file>`. Put inline images in `public/images/blog/` and link to them as `/images/blog/<file>`.

## Build and validate

```sh
npm test
npm run lint
npm run build
npm run check:links
npm run check:social
```

The build generates the Pagefind index and Markdown versions of published pages. Production runs on Cloudflare. See the [Cloudflare deployment guide](docs/CLOUDFLARE-MIGRATION.md) for the Worker preview workflow and deployment checks.

## Use the site’s public data

The site publishes a [read-only posts API](https://lirantal.com/api/posts.json) with article metadata, plus a [paginated endpoint](https://lirantal.com/api/posts/cursor/0.json) for reading the archive in batches. The [developer portal](https://lirantal.com/developers) links to the API reference and discovery resources. A [JavaScript SDK](packages/site-sdk/) is available in this repository.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for issue and pull request guidelines. The [design guide](docs/DESIGN.md), [performance notes](docs/PERFORMANCE.md), and [SEO maintenance guide](docs/SEO.md) cover their respective parts of the site.

The repository is released under the [MIT License](LICENSE.md).
