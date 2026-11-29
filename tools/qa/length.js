/* eslint-disable no-console */
// Keeps the home page short: a hiring manager should reach the end in a few scrolls.
// Fails if the page is taller than its budget at a common laptop and phone size.
// Usage: node tools/qa/length.js [baseUrl]
const { chromium } = require('playwright');

const BASE = process.argv[2] || 'http://localhost:9000/';
// [width, height, mobile, budget in px]: about 3 screens on a laptop, 3.5 on a phone.
const SIZES = [
  [1366, 768, false, 2400],
  [390, 844, true, 3000],
];

(async () => {
  const browser = await chromium.launch();
  let failed = false;
  for (const [w, h, mobile, budget] of SIZES) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, isMobile: mobile });
    await page.goto(BASE, { waitUntil: 'networkidle' });
    const { total, sections } = await page.evaluate(() => ({
      total: document.documentElement.scrollHeight,
      sections: [...document.querySelectorAll('main section')].map(
        s => `${s.id || 'intro'} ${Math.round(s.getBoundingClientRect().height)}`,
      ),
    }));
    const ok = total <= budget;
    failed = failed || !ok;
    console.log(
      `${ok ? 'ok ' : 'BAD'} ${w}x${h}: ${total} px (${(total / h).toFixed(
        1,
      )} screens, budget ${budget}) · ${sections.join(' · ')}`,
    );
    await page.close();
  }
  await browser.close();
  process.exit(failed ? 1 : 0);
})();
