import assert from 'node:assert/strict';
import { test } from 'node:test';
import { discoveredEndpoint, searchResults } from '../check-search-for-agents.mjs';

test('reads the advertised endpoint from the HTML head regardless of attribute order', () => {
	const url = 'https://lirantal.com/.well-known/search?q={query}';
	const tag = `<meta content="${url}" name="agent:endpoint">`;
	assert.equal(discoveredEndpoint(`<head>${tag}</head>`), url);
	assert.equal(discoveredEndpoint(`<head></head><body>${tag}</body>`), undefined);
});

test('maps Cloudflare result sources to canonical paths and keeps their excerpts separate', () => {
	const results = searchResults(
		[
			'# Search results for: "example"',
			'## blog/article/index.article.md (score: 1.000)',
			'# Article heading',
			'First excerpt.',
			'---',
			'## https://lirantal.com/research/papers (score: 0.92)',
			'Second excerpt.',
			'## https://other.example/research/papers (score: 0.85)',
			'External excerpt.',
		].join('\n\n'),
		'https://lirantal.com'
	);
	assert.deepEqual(
		results.map(({ path }) => path),
		['/blog/article', '/research/papers', null]
	);
	assert.match(results[0].excerpt, /First excerpt/);
	assert.doesNotMatch(results[0].excerpt, /Second excerpt/);
	assert.equal(results[1].excerpt, 'Second excerpt.');
});
