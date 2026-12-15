const assert = require('node:assert/strict');
const { createRequire } = require('node:module');
const path = require('node:path');
const test = require('node:test');
const { promisify } = require('node:util');

const fromGatsby = createRequire(require.resolve('gatsby/package.json'));

test('Gatsby can discover pages synchronously and via a glob callback', async () => {
  const glob = fromGatsby('glob');
  const pattern = 'src/pages/*.js';
  const pages = glob.sync(pattern);
  assert.ok(pages.includes('src/pages/index.js'));
  assert.deepEqual((await promisify(glob)(pattern)).sort(), pages.sort());
  assert.deepEqual(await promisify(glob)(pattern, { ignore: pattern }), []);
});

test('Gatsby discovers static queries with native absolute path patterns', () => {
  const glob = fromGatsby('glob');
  const src = path.resolve('src');
  const pattern = path.join(src, '**', '*.{js,jsx,ts,tsx}');
  const files = glob.sync(pattern, { nodir: true });
  assert.ok(files.includes(path.join(src, 'components', 'head.js').replaceAll('\\', '/')));
});

test('Gatsby can infer the type of an image from its contents', async () => {
  const fromUtils = createRequire(fromGatsby.resolve('gatsby-core-utils'));
  const type = await fromUtils('file-type').fromFile('static/kishan-rekhadia-og.png');
  assert.equal(type.mime, 'image/png');
});

test('Parcel core, cache and the dev server reporter use the same release', () => {
  const fromConfig = createRequire(fromGatsby.resolve('gatsby-parcel-config/package.json'));
  const core = fromGatsby('@parcel/core/package.json').version;
  assert.equal(fromGatsby('@parcel/cache/package.json').version, core);
  assert.equal(fromConfig('@parcel/reporter-dev-server/package.json').version, core);
});
