import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { blogRedirects } from '../legacy-blog-redirects.mjs';

const exec = promisify(execFile);
const root = fileURLToPath(new URL('../../', import.meta.url));

test('postbuild emits heading-led twins for HTML, API pages, and llms indexes in the Cloudflare build', async () => {
	const fixture = await fs.mkdtemp(path.join(os.tmpdir(), 'markdown-pages-'));
	try {
		const write = async (name, content) => {
			const target = path.join(fixture, name);
			await fs.mkdir(path.dirname(target), { recursive: true });
			await fs.writeFile(target, content);
		};
		await fs.symlink(path.join(root, 'node_modules'), path.join(fixture, 'node_modules'), 'dir');
		await write(
			'scripts/generate-markdown-pages.mjs',
			await fs.readFile(path.join(root, 'scripts/generate-markdown-pages.mjs'))
		);
		await write(
			'scripts/legacy-speaking-redirects.mjs',
			await fs.readFile(path.join(root, 'scripts/legacy-speaking-redirects.mjs'))
		);
		await write('scripts/legacy-blog-redirects.mjs', await fs.readFile(path.join(root, 'scripts/legacy-blog-redirects.mjs')));
		await write('cloudflare/http-policy.json', await fs.readFile(path.join(root, 'cloudflare/http-policy.json')));
		for (const destination of Object.values(blogRedirects)) {
			await write(`dist${destination}/index.html`, '<main><h1>Article</h1></main>');
		}
		await write(
			'dist/index.html',
			'<title>Home</title><link rel="canonical" href="https://lirantal.com/"><main><h1>Securing the<br>agentic future.</h1><p>First line<br>Second line</p><div><a href="/research">Explore my research</a> <a href="/writing">Read the blog</a></div></main>'
		);
		await write('dist/speaking/events/index.html', '<title>Events</title><main>Events</main>');
		await write('dist/speaking/talks/example/index.html', '<title>Talk</title><main>Talk</main>');
		await write(
			'dist/blog/example/index.html',
			'<title>Example</title><link rel="canonical" href="https://lirantal.com/blog/example"><main><h2>Article</h2><p>Full text</p></main>'
		);
		await write(
			'dist/devrel/index.html',
			'<main><h1>DevRel</h1><h2 data-markdown-ignore>Choose</h2><a href="#guide" data-markdown-ignore>Jump</a><p>Brief</p><button data-markdown-ignore>Copy</button></main>'
		);
		const payload = { name: 'Posts', items: [{ title: 'Example' }], cursor: '0', nextCursor: '50' };
		await write('dist/api/posts.json', JSON.stringify(payload));
		await write('dist/api/posts/cursor/0.json', JSON.stringify(payload));
		await write('dist/api/posts/cursor/50.json', JSON.stringify({ ...payload, cursor: '50', nextCursor: null }));
		await write('dist/api/llms.txt', '# Public API\n\nRead-only resources.');
		await write('dist/speaking/llms.txt', 'Speaking resources.');
		await write('dist/_errors/api-not-found.json', '{"status":404}');
		const generate = () => exec(process.execPath, [path.join(fixture, 'scripts/generate-markdown-pages.mjs')]);
		await generate();
		const twins = [
			'index.md',
			'blog/example.md',
			'api/posts.json.md',
			'api/posts/cursor/0.json.md',
			'api/posts/cursor/50.json.md',
			'api/llms.txt.md',
			'speaking/llms.txt.md',
		];
		const manifest = JSON.parse(await fs.readFile(path.join(fixture, 'cloudflare/.cloudflare/routes.json'), 'utf8'));
		assert.equal(manifest.markdown['/'].destination, '/_markdown/index.md');
		assert.equal(manifest.markdown['/api/posts/cursor/0.json'].destination, '/_markdown/api/posts/cursor/0.json.md');
		assert.ok(manifest.notFoundTokens > 0);
		assert.ok(manifest.redirects.some((entry) => new RegExp(entry.src).test('/speaking-events')));
		for (const [source, destination] of Object.entries(blogRedirects)) {
			const redirect = manifest.redirects.find((entry) => new RegExp(entry.src).test(source));
			assert.equal(redirect?.status, 301);
			assert.equal(redirect.headers.Location, destination);
		}
		for (const twin of twins) {
			const markdown = await fs.readFile(path.join(fixture, 'dist', twin), 'utf8');
			assert.match(markdown, /^# .+\n/);
			assert.equal(await fs.readFile(path.join(fixture, 'dist/_markdown', twin), 'utf8'), markdown);

		}
		assert.equal(await fs.readFile(path.join(fixture, 'dist/devrel.md'), 'utf8'), '# DevRel\n\nBrief\n');
		const homeMarkdown = await fs.readFile(path.join(fixture, 'dist/index.md'), 'utf8');
		assert.equal(
			homeMarkdown,
			'# Securing the agentic future.\n\nCanonical: https://lirantal.com/\n\nFirst line\nSecond line\n\n[Explore my research](/research) [Read the blog](/writing)\n'
		);
		const cursorMarkdown = await fs.readFile(path.join(fixture, 'dist/api/posts/cursor/0.json.md'), 'utf8');
		assert.deepEqual(JSON.parse(cursorMarkdown.match(/```json\n([\s\S]*?)\n```/)[1]), payload);
		assert.match(cursorMarkdown, /Canonical: https:\/\/lirantal.com\/api\/posts\/cursor\/0.json/);
		await assert.rejects(fs.access(path.join(fixture, 'dist/_errors/api-not-found.json.md')));
		await assert.rejects(fs.access(path.join(fixture, 'dist/api/posts/cursor/100.json.md')));
		await generate();
		assert.deepEqual(JSON.parse(await fs.readFile(path.join(fixture, 'cloudflare/.cloudflare/routes.json'), 'utf8')), manifest, 'postbuild should be repeatable');
	} finally {
		await fs.rm(fixture, { recursive: true, force: true });
	}
});
