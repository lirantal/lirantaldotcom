import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const readJson = async (file) => JSON.parse(await fs.readFile(file, 'utf8'));

test('agent view describes public capabilities using documented API endpoints', async () => {
	const view = await readJson(path.join(root, 'public/agent-view.json'));
	const openapi = await readJson(path.join(root, 'public/openapi.json'));
	assert.equal(view.mode, 'agent');
	assert.equal(new URL(view.agentModeUrl).searchParams.get('mode'), 'agent');
	assert.equal(view.access.authentication, 'none');
	assert.equal(view.access.apiKeyRequired, false);
	assert.equal(view.access.readOnly, true);
	assert.equal(view.access.mcpServer, null);
	assert.deepEqual(view.access.methods, ['GET', 'HEAD']);
	assert.ok(view.capabilities.length > 0);
	for (const capability of view.capabilities) {
		assert.equal(capability.method, 'GET');
		assert.ok(capability.description);
		if (capability.url) {
			const url = new URL(capability.url);
			assert.equal(url.origin, view.url);
			const apiPath = url.pathname.replace('/cursor/0.json', '/cursor/{cursor}.json');
			assert.ok(openapi.paths[apiPath].get.responses['200'].content[capability.responseType]);
		} else {
			assert.equal(capability.urlSource, 'items[].markdownUrl');
		}
	}
});
