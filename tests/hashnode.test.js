const assert = require('node:assert/strict');
const test = require('node:test');
const { requestText, validArticle } = require('../scripts/hashnode');

const feed = 'https://kish.hashnode.dev/rss.xml';

test('only dated posts on the blog can become links', () => {
  const article = {
    title: 'Post',
    url: 'https://kish.hashnode.dev/post',
    publishedAt: '2026-12-12',
  };
  assert.ok(validArticle(article));
  assert.ok(!validArticle({ ...article, publishedAt: 'invalid' }));
  for (const url of [
    'javascript:alert(1)',
    'https://kish.hashnode.dev.example.org/',
    'https://a@kish.hashnode.dev/post',
    'http://kish.hashnode.dev/post',
  ]) {
    assert.ok(!validArticle({ ...article, url }));
  }
});

test('rejects an untrusted feed or redirect before any off-site request', async () => {
  let calls = 0;
  const get = async (url, options) => {
    calls++;
    assert.equal(url.href, feed);
    assert.equal(options.redirect, 'manual');
    return Response.redirect('https://example.org/');
  };
  await assert.rejects(requestText('https://example.org/', get), /Untrusted/);
  await assert.rejects(requestText(feed, get), /Untrusted/);
  assert.equal(calls, 1);
});

test('allows a local redirect and rejects loops and failed responses', async () => {
  const redirect = () => new Response(null, { status: 302, headers: { location: '/new' } });
  assert.equal(
    await requestText(feed, url => (url.pathname === '/new' ? new Response('OK') : redirect())),
    'OK',
  );
  await assert.rejects(requestText(feed, redirect), /Too many/);
  await assert.rejects(
    requestText(feed, () => new Response(null, { status: 503 })),
    /503/,
  );
});

test('limits decoded feed bytes without relying on Content-Length', async () => {
  await assert.rejects(
    requestText(feed, () => new Response('é'.repeat(524289))),
    /exceeds/,
  );
});
