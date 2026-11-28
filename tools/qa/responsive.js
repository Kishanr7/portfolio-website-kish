/* eslint-disable no-console */
// Responsive and accessibility sweep, adapted from the 3am-incident repo's tools/xbrowser/responsive-test.js.
// At every size (Chromium; WebKit at phone/tablet sizes) it flags sideways scroll, anything off screen, small tap
// targets on touch screens, and page errors. Once per run it checks accessibility basics.
// Usage: node tools/qa/responsive.js [baseUrl] [--shots dir]
const { chromium, webkit } = require('playwright');
const path = require('path');

const BASE =
  process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : 'http://localhost:9000/';
const shotIdx = process.argv.indexOf('--shots');
const SHOTS = shotIdx > -1 ? process.argv[shotIdx + 1] : null;

// [width, height, touch, label]
const SIZES = [
  [320, 568, true, 'iPhone SE (1st)'],
  [360, 800, true, 'Android'],
  [375, 667, true, 'iPhone SE'],
  [390, 844, true, 'iPhone 14'],
  [412, 915, true, 'Pixel 7'],
  [430, 932, true, 'iPhone Pro Max'],
  [768, 1024, true, 'iPad portrait'],
  [844, 390, true, 'phone landscape'],
  [1024, 768, true, 'iPad landscape'],
  [1280, 800, false, 'MacBook Air'],
  [1366, 768, false, 'Windows laptop'],
  [1440, 900, false, 'MacBook Pro'],
  [1920, 1080, false, 'Windows desktop'],
  [2560, 1440, false, 'large desktop'],
];
const WEBKIT_AT = new Set([320, 375, 390, 430, 768, 1024, 1440]);

function audit(touch) {
  const W = innerWidth;
  const out = [];
  const sx = document.documentElement.scrollWidth - W;
  if (sx > 1) {
    out.push(`sideways scroll ${sx}px`);
  }
  const clipped = el => {
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      if (/(auto|scroll|hidden|clip)/.test(getComputedStyle(p).overflowX)) {
        return true;
      }
    }
    return false;
  };
  const name = el =>
    el.tagName.toLowerCase() +
    (el.id ? `#${el.id}` : '') +
    (typeof el.className === 'string' && el.className.trim()
      ? `.${el.className.trim().split(/\s+/).slice(0, 2).join('.')}`
      : '') +
    (el.textContent ? ` "${el.textContent.trim().slice(0, 30)}"` : '');
  const seen = new Set();
  for (const el of document.body.querySelectorAll('*')) {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) {
      continue;
    }
    const st = getComputedStyle(el);
    if (
      st.visibility === 'hidden' ||
      st.display === 'none' ||
      el.closest('dialog:not([open]), .skip, .skip-to-content')
    ) {
      continue;
    }
    if ((r.right > W + 1 || r.left < -1) && !clipped(el) && st.position !== 'fixed') {
      const k = name(el);
      if (!seen.has(k)) {
        seen.add(k);
        out.push(`off screen: ${k} (${Math.round(r.left)}..${Math.round(r.right)} of ${W})`);
      }
    }
  }
  if (touch) {
    for (const el of document.querySelectorAll('a, button')) {
      const r = el.getBoundingClientRect();
      if (
        !r.width ||
        el.closest('dialog:not([open]), .skip, .skip-to-content') ||
        el.getAttribute('tabindex') === '-1'
      ) {
        continue;
      }
      // Links inside running text are exempt, as in WCAG 2.5.8.
      if (el.closest('p, li') && getComputedStyle(el).display === 'inline') {
        continue;
      }
      if (r.height < 40 || r.width < 40) {
        out.push(`small tap target: ${name(el)} ${Math.round(r.width)}x${Math.round(r.height)}`);
      }
    }
  }
  return out;
}

function a11y() {
  const out = [];
  if (!document.documentElement.lang) {
    out.push('html has no lang');
  }
  if (!document.title) {
    out.push('no <title>');
  }
  const h1 = document.querySelectorAll('h1');
  if (h1.length !== 1) {
    out.push(`${h1.length} h1 elements`);
  }
  let last = 1;
  for (const h of document.querySelectorAll('h1, h2, h3, h4')) {
    const lvl = Number(h.tagName[1]);
    if (lvl > last + 1) {
      out.push(`heading jumps from h${last} to h${lvl}: "${h.textContent.trim().slice(0, 40)}"`);
    }
    last = lvl;
  }
  for (const img of document.querySelectorAll('img')) {
    if (!img.hasAttribute('alt')) {
      out.push(`img without alt: ${img.src.slice(-40)}`);
    }
  }
  for (const a of document.querySelectorAll('a, button')) {
    const label = (a.getAttribute('aria-label') || a.textContent || '').trim();
    if (!label && !a.closest('[aria-hidden="true"]')) {
      out.push(`unnamed control: ${a.outerHTML.slice(0, 80)}`);
    }
    if (a.target === '_blank' && !/noopener/.test(a.rel)) {
      out.push(`target=_blank without noopener: ${a.href}`);
    }
  }
  const ids = {};
  for (const el of document.querySelectorAll('[id]')) {
    ids[el.id] = (ids[el.id] || 0) + 1;
  }
  for (const [id, n] of Object.entries(ids)) {
    if (n > 1) {
      out.push(`duplicate id #${id}`);
    }
  }
  if (!document.querySelector('main')) {
    out.push('no <main>');
  }
  return out;
}

(async () => {
  const bugs = [];
  for (const [engine, ename] of [
    [chromium, 'Chrome'],
    [webkit, 'WebKit'],
  ]) {
    const browser = await engine.launch();
    for (const [w, h, touch, label] of SIZES) {
      if (ename === 'WebKit' && !WEBKIT_AT.has(w)) {
        continue;
      }
      const ctx = await browser.newContext({
        viewport: { width: w, height: h },
        hasTouch: touch,
        isMobile: touch && ename === 'Chrome',
        reducedMotion: 'reduce',
      });
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      page.on('console', m => m.type() === 'error' && errors.push(m.text()));
      await page.goto(BASE, { waitUntil: 'networkidle' });
      const tag = `${ename} ${w}x${h} (${label})`;
      for (const f of await page.evaluate(audit, touch)) {
        bugs.push(`${tag}: ${f}`);
      }
      // Open the phone menu where it exists and check it too.
      const menu = page.locator('.menu-button');
      if (await menu.isVisible()) {
        await menu.click();
        await page.waitForTimeout(250);
        for (const f of await page.evaluate(audit, touch)) {
          bugs.push(`${tag} menu open: ${f}`);
        }
        await page.keyboard.press('Escape');
      }
      for (const e of errors) {
        bugs.push(`${tag}: page error: ${e}`);
      }
      if (SHOTS && ename === 'Chrome' && [320, 390, 768, 1440].includes(w)) {
        await page.screenshot({ path: path.join(SHOTS, `resp-${w}x${h}.png`), fullPage: true });
      }
      if (ename === 'Chrome' && w === 1440) {
        for (const f of await page.evaluate(a11y)) {
          bugs.push(`a11y: ${f}`);
        }
      }
      await ctx.close();
    }
    await browser.close();
  }
  console.log(
    bugs.length
      ? bugs.join('\n')
      : 'All sizes pass: no sideways scroll, nothing off screen, tap targets >= 40 px, a11y basics ok.',
  );
  process.exit(bugs.length ? 1 : 0);
})();
