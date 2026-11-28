/* eslint-disable no-console */
// Checks that every link on the page answers 200 (after redirects) and that the link-preview tags are present and
// point at a reachable image. Usage: node tools/qa/links-meta.js [baseUrl]
const { chromium } = require('playwright');

const BASE = process.argv[2] || 'http://localhost:9000/';
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36';
// Sites that refuse automated requests; a 999/403 from these is expected and not a broken link.
const BOT_WALLED = /linkedin\.com|infosys\.com/;

const status = async url => {
  for (const method of ['HEAD', 'GET']) {
    try {
      const r = await fetch(url, { method, redirect: 'follow', headers: { 'User-Agent': UA } });
      if (r.status === 429) {
        // GitHub rate-limits quick bursts; wait and ask once more.
        await new Promise(res => setTimeout(res, 5000));
        return (await fetch(url, { redirect: 'follow', headers: { 'User-Agent': UA } })).status;
      }
      if (r.status < 400 || method === 'GET') {
        return r.status;
      }
    } catch (e) {
      if (method === 'GET') {
        return `error ${e.message}`;
      }
    }
  }
  return 'unknown';
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });
  const { links, meta } = await page.evaluate(() => ({
    links: [...new Set([...document.querySelectorAll('a[href]')].map(a => a.href))],
    meta: Object.fromEntries(
      [...document.querySelectorAll('meta[property], meta[name]')].map(m => [
        m.getAttribute('property') || m.getAttribute('name'),
        m.content,
      ]),
    ),
  }));
  await browser.close();

  const bad = [];
  for (const url of links) {
    if (url.startsWith('mailto:')) {
      continue;
    }
    const u = new URL(url);
    if (u.hash && u.origin + u.pathname === `${new URL(BASE).origin}/`) {
      continue;
    }
    const s = await status(url);
    const ok = s === 200 || (BOT_WALLED.test(u.host) && (s === 999 || s === 403));
    console.log(`${ok ? 'ok ' : 'BAD'} ${s} ${url}`);
    if (!ok) {
      bad.push(url);
    }
  }

  for (const key of [
    'description',
    'og:title',
    'og:description',
    'og:image',
    'og:url',
    'twitter:card',
    'twitter:image',
  ]) {
    if (!meta[key]) {
      bad.push(`missing meta ${key}`);
    } else {
      console.log(`meta ${key}: ${meta[key]}`);
    }
  }
  if (meta['og:image']) {
    const s = await status(new URL(meta['og:image'], BASE).href);
    if (s !== 200) {
      bad.push(`og:image answers ${s}`);
    }
  }
  console.log(
    bad.length ? `\nProblems:\n${bad.join('\n')}` : '\nAll links 200 and preview tags present.',
  );
  process.exit(bad.length ? 1 : 0);
})();
