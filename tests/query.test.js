const assert = require('node:assert/strict');
const { createRequire } = require('node:module');
const test = require('node:test');

test('Gatsby can decode valid and malformed query strings with the patched decoder', () => {
  const fromGatsby = createRequire(require.resolve('gatsby/package.json'));
  const query = fromGatsby('query-string');
  const parsed = query.parse('tag=%23data&title=Hello+world&bad=%E0%A4%A');
  assert.equal(parsed.tag, '#data');
  assert.equal(parsed.title, 'Hello world');
  assert.equal(parsed.bad, '%E0%A4%A');
});
