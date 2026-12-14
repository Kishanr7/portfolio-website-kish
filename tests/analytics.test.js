const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const test = require('node:test');

test('only the Cloudflare beacon paths supplement same-origin scripts before hashing', () => {
  const headers = readFileSync('static/_headers', 'utf8');
  const policy = headers.match(/Content-Security-Policy: (.+)/)[1];
  const scripts = policy.match(/script-src ([^;]+)/)[1].split(/\s+/);
  // Production injects a version suffix. Preview deployments may omit the beacon.
  assert.deepEqual(scripts, [
    `'self'`,
    'https://static.cloudflareinsights.com/beacon.min.js',
    'https://static.cloudflareinsights.com/beacon.min.js/',
  ]);
});
