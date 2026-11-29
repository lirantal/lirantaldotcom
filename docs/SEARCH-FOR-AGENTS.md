# Cloudflare Search for Agents rollout

[Issue #80](https://github.com/lirantal/lirantaldotcom/issues/80) tracks the pilot and public documentation. The target is the active `lirantal.com` zone in the `lirantal-web` account identified in [the hosting runbook](CLOUDFLARE-MIGRATION.md). The indexed source is `https://lirantal.com`. Keep **Include subdomains** off. The separate checkout hostname is outside the pilot.

## Record the baseline

1. Wait for the Markdown export PR and this PR to deploy on Cloudflare. Confirm the production Workers Builds check succeeded for the merge commit.
2. Sign in with the pinned `cf` CLI from `cloudflare/`. Complete device approval in the account owner’s browser. Verify the account and check the current setting before changing it.

   ```sh
   ./node_modules/.bin/cf auth login --no-browser
   ./node_modules/.bin/cf zones list --name lirantal.com --account-id 72bac654168b15b354744bf1e8b6762f
   ./node_modules/.bin/cf zones settings get search_for_agents --zone lirantal.com
   ```

3. From the repository root, run both production checks. The search baseline expects the endpoint to return HTTP 404, no injected HTML discovery, and all expected canonical sources to resolve. If the zone setting is already on, inspect the existing index and run the enabled check instead.

   ```sh
   npm run check:cloudflare -- https://lirantal.com
   node scripts/check-search-for-agents.mjs --baseline
   ```

4. Review account usage before the pilot. Cloudflare lists December 1, 2026 as the start of billing. The included monthly allowance is 5 million ingestion tokens, 10 GB-month of storage, and 1,000 semantic and 1,000 full-text queries. Hybrid queries count toward the semantic allowance. Workers Free website crawls have a 500-page daily limit. [Current limits and pricing](https://developers.cloudflare.com/ai-search/platform/limits-pricing/)

## Enable and scope the pilot

1. Use the zone Overview Quick Action or run the following in `cloudflare/`. Verify the setting reads `on` and open the generated `search-for-agents-<ZONE_ID>` instance in the `default` namespace.

   ```sh
   ./node_modules/.bin/cf zones settings edit search_for_agents --zone lirantal.com --body '{"value":"on"}'
   ./node_modules/.bin/cf zones settings get search_for_agents --zone lirantal.com
   ```

2. Confirm the apex source, Discover crawl, hybrid retrieval, and disabled subdomain indexing. Discover starts from the site and follows sitemap and page links. The site sitemap contains only indexable canonical HTML. Links can still lead the crawler to duplicate or low-value pages. Review the first job’s indexed and skipped URLs.
3. In the instance’s Path Filters, start with includes for `**/blog/*`, `**/research/**`, `**/speaking/talks/*`, `**/speaking/events/*`, `**/speaking/press-kit`, `**/open-source/**`, and `**/books/**`. Test exclusions for `**/*.md` and `**/*/llms.txt` against the job’s source URLs. Check whether numeric blog archive pages enter the index and filter them if they appear. Tag pages, category pages, APIs and assets are outside the proposed include paths. Verify the expected pages still index and that the returned source IDs resolve to those pages. [Discover crawling](https://developers.cloudflare.com/ai-search/configuration/data-source/website/parse-types/) · [Path filters](https://developers.cloudflare.com/ai-search/configuration/indexing/path-filtering/)
4. Keep the Worker’s current Markdown negotiation. Compare HTML, Markdown and agent JSON before considering any additional Cloudflare Markdown conversion. Run the full production smoke test again as soon as the toggle is on.

## Verify retrieval and publish

1. After the instance indexes the expected sources, run `node scripts/check-search-for-agents.mjs` from the repository root. It checks HTML discovery, Markdown results for both `GET` and HTTP `QUERY`, and the top three matches for ten exact and natural-language queries. Each passing case must include an expected path and matching excerpt text. The minimum is eight passing cases.
2. Inspect excerpts for relevance, duplicates and unrelated navigation, then confirm the checkout hostname was excluded by reviewing the instance’s indexed items. Record the count, missed queries, retrieval and indexing settings, job status, and usage in issue #80. The production checker is opt-in because it calls a public service and uses account query allowance.
3. Publish endpoint documentation only after the pilot meets the threshold and the production smoke test passes. After that PR deploys, rerun both checks with search enabled and verify the published examples.

## Roll back production

1. Disable the zone Quick Action or send `{"value":"off"}` with the same `cf zones settings edit` command. Verify the zone setting. If published Markdown or discovery files advertise the endpoint after disabling it, revert the documentation and discovery PR and wait for its deployment.
2. Rerun the full production smoke test and the search checker with `--baseline`. Verify HTML discovery and the endpoint are gone and the existing representations still work. Inspect the generated AI Search instance and its usage after rollback. [Cloudflare setup and defaults](https://developers.cloudflare.com/ai-search/how-to/search-for-agents/)
