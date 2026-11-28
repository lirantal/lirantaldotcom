import assert from 'node:assert/strict';

const searchPath = '/.well-known/search';
const queries = [
	['Node.js Secure Coding book', '/books/nodejs-secure-coding', /secure coding/i],
	[
		'Which study compares deterministic SAST and AI security agents?',
		'/research/papers',
		/deterministic sast|vulnbench/i,
	],
	['VulnBump benchmark for dependency upgrades', '/research/papers', /vulnbump/i],
	['npm security research by Liran Tal', '/research/npm-security', /npm/i],
	['How do lockfiles end up pointing to untrusted registries?', '/research/lockfile-injection', /lockfile|registr/i],
	['Where can I find Liran Tal’s speaker bio and photos?', '/speaking/press-kit', /photos?|press kit|biograph/i],
	[
		'Security wins by starting out with Static Code Analysis for JavaScript projects',
		'/speaking/talks/security-wins-by-starting-out-with-static-code-analysis-for-javascript-projects',
		/static code analysis/i,
	],
	[
		'Which open-source tools check package installs and lockfiles?',
		'/open-source/projects',
		/lockfile|package install/i,
	],
	[
		'Managing AI Agents and Skills with APM',
		'/blog/managing-ai-agents-and-skills-with-apm',
		/agent package manager|apm/i,
	],
	[
		'What helps make developer tools easy for AI agents to use?',
		'/blog/ai-first-devtool-companies-and-devrel',
		/agent/i,
	],
];

export function searchResults(markdown, base) {
	const headings = [...markdown.matchAll(/^## (.+?) \(score: \d+(?:\.\d+)?\)[ \t]*\r?$/gm)];
	return headings.map(({ 0: heading, 1: source, index }, rank) => {
		const url = new URL(source, base);
		const path =
			url.pathname
				.replace(/\/index(?:\.[^/]+)?\.md$/, '/')
				.replace(/\.md$/, '')
				.replace(/\/$/, '') || '/';
		return {
			source,
			path: url.origin === new URL(base).origin ? path : null,
			excerpt: markdown.slice(index + heading.length, headings[rank + 1]?.index).trim(),
		};
	});
}

export function discoveredEndpoint(html) {
	const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? '';
	const metadata = [...head.matchAll(/<meta\b[^>]*>/gi)].find(([tag]) => /\sname=["']agent:endpoint["']/i.test(tag));
	return metadata?.[0].match(/\scontent=["']([^"']+)["']/i)?.[1];
}

if (import.meta.main) {
	const args = process.argv.slice(2);
	const base = new URL(args.find((argument) => !argument.startsWith('--')) ?? 'https://lirantal.com');
	const baseline = args.includes('--baseline');
	const get = (path, init) =>
		fetch(new URL(path, base), { redirect: 'manual', signal: AbortSignal.timeout(20_000), ...init });
	const home = await get('/', { headers: { Accept: 'text/html' } });
	assert.equal(home.status, 200, 'homepage HTML');
	assert.match(home.headers.get('content-type') ?? '', /text\/html/i);
	assert.match(home.headers.get('vary') ?? '', /Accept/i);
	const endpoint = discoveredEndpoint(await home.text());
	const negotiated = await get('/', { headers: { Accept: 'text/markdown' } });
	const direct = await get('/index.md');
	for (const response of [negotiated, direct]) {
		assert.equal(response.status, 200, response.url);
		assert.match(response.headers.get('content-type') ?? '', /text\/markdown/i);
		assert.match(await response.text(), /^# Securing the agentic future\.$/m);
	}
	const agent = await get('/?mode=agent', { headers: { Accept: 'text/markdown' } });
	assert.equal(agent.status, 200, 'agent JSON');
	assert.equal((await agent.json()).mode, 'agent');
	assert.match(agent.headers.get('cache-control') ?? '', /no-store/i);
	const human = await get('/', { headers: { Accept: 'text/html' } });
	assert.match(human.headers.get('content-type') ?? '', /text\/html/i);

	async function search(query, method = 'GET') {
		if (method === 'GET') return get(`${searchPath}?${new URLSearchParams({ q: query })}`);
		return get(searchPath, {
			method,
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({ q: query }),
		});
	}

	if (baseline) {
		assert.equal(endpoint, undefined, 'homepage currently advertises a search endpoint');
		assert.equal((await search(queries[0][0])).status, 404, 'disabled endpoint should respond with HTTP 404');
		for (const path of new Set(queries.map(([, path]) => path))) {
			const response = await get(path, { headers: { Accept: 'text/markdown' } });
			assert.equal(response.status, 200, path);
			assert.ok(
				(await response.text()).includes(`\nCanonical: ${new URL(path, base)}\n`),
				`canonical source for ${path}`
			);
		}
		console.log(
			`Baseline passed against ${base.origin}; search endpoint is off and all expected sources are available.`
		);
	} else {
		assert.equal(endpoint, `${base.origin}${searchPath}?q={query}`, 'advertised endpoint');
		const methodProbe = await search(queries[0][0], 'QUERY');
		assert.equal(methodProbe.status, 200, 'HTTP QUERY response');
		assert.match(methodProbe.headers.get('content-type') ?? '', /text\/markdown/i);
		assert.ok(searchResults(await methodProbe.text(), base).length, 'HTTP QUERY returned ranked results');
		let passes = 0;
		for (const [query, expectedPath, expectedText] of queries) {
			const response = await search(query);
			assert.equal(response.status, 200, query);
			assert.match(response.headers.get('content-type') ?? '', /text\/markdown/i);
			const top = searchResults(await response.text(), base).slice(0, 3);
			const rank = top.findIndex(({ path, excerpt }) => path === expectedPath && expectedText.test(excerpt));
			if (rank >= 0) passes++;
			const sources = top.map(({ source }) => source).join(', ') || 'no ranked results';
			console.log(`${rank < 0 ? 'MISS' : `PASS #${rank + 1}`} ${query}\n  Expected ${expectedPath}. Found ${sources}.`);
		}
		console.log(`${passes}/${queries.length} queries found an expected source with matching text in the top three.`);
		assert.ok(passes >= 8, 'search pilot requires at least 8 of 10 matching queries');
	}
}
