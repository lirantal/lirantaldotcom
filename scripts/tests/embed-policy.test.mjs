import assert from 'node:assert/strict';
import test from 'node:test';
import cloudflare from '../../cloudflare/http-policy.json' with { type: 'json' };
import { createHandler } from '../../cloudflare/handler.mjs';

const paths = ['/speaking/events/2026-06-01-ai-native-dev-2026', '/speaking/talks/example', '/blog/example'];

test('Cloudflare routed HTML permits third-party embeds', async () => {
	const fetch = createHandler({ markdown: {}, redirects: [], media: {}, policy: cloudflare });
	for (const path of paths) {
		const response = await fetch(new Request(`https://lirantal.com${path}`), {
			ASSETS: {
				fetch: async () => new Response('<html>Player page</html>', { headers: { 'Content-Type': 'text/html' } }),
			},
		});
		assert.equal(response.status, 200);
		assert.equal(response.headers.get('Cross-Origin-Embedder-Policy'), null);
		assert.equal(response.headers.get('Cross-Origin-Opener-Policy'), 'same-origin');
		assert.equal(response.headers.get('Cross-Origin-Resource-Policy'), 'cross-origin');
	}
});
