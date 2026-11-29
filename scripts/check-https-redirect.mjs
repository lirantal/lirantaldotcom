import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

const apex = 'https://lirantal.com';
const staticAsset = '/pagefind/pagefind-ui.css';
const redirectRequests = [
	['http://lirantal.com/', '/'],
	['http://lirantal.com/writing?source=seo%2Faudit&tag=one&tag=two', '/writing?source=seo%2Faudit&tag=one&tag=two'],
	['http://lirantal.com/?mode=agent', '/?mode=agent'],
	[`http://lirantal.com${staticAsset}`, staticAsset],
	['http://www.lirantal.com/writing?source=seo', '/writing?source=seo'],
	['https://www.lirantal.com/writing?source=seo', '/writing?source=seo'],
];

function request(url, options = []) {
	const output = execFileSync(
		'curl',
		[
			'--silent',
			'--show-error',
			'--max-time',
			'15',
			'--output',
			'/dev/null',
			'--write-out',
			'%{response_code}\n%{redirect_url}\n%{content_type}',
			...options,
			url,
		],
		{ encoding: 'utf8' }
	);
	const [status, location, type] = output.split('\n');
	return { status: Number(status), location, type };
}

for (const [url, path] of redirectRequests) {
	for (const method of ['GET', 'HEAD']) {
		const response = request(url, method === 'HEAD' ? ['--head'] : []);
		assert.equal(response.status, 308, `${method} ${url}`);
		assert.equal(response.location, apex + path, `${method} ${url} Location`);
	}
}

for (const [path, accept, type] of [
	['/', 'text/html', /^text\/html\b/],
	['/writing', 'text/markdown', /^text\/markdown\b/],
	['/?mode=agent', 'application/json', /^application\/json\b/],
	[staticAsset, 'text/css', /^text\/css\b/],
]) {
	const response = request(apex + path, ['--header', `Accept: ${accept}`]);
	assert.equal(response.status, 200, path);
	assert.match(response.type, type, path);
}

console.log('HTTPS redirects and canonical content checks passed.');
