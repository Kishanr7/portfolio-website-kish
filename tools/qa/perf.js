/* eslint-disable no-console */
// Rough page-speed check like Lighthouse's mobile run (from the 3am-incident repo's perf-test.js): Pixel 7 size,
// 4x slower CPU, slow 4G (1.6 Mbps, 150 ms). Prints FCP, LCP, layout shift and bytes for a first and a repeat visit.
// Usage: node tools/qa/perf.js [baseUrl]
const { chromium, devices } = require('playwright');

const BASE = process.argv[2] || 'http://localhost:9000/';

(async () => {
  const browser = await chromium.launch();
  const device = { ...devices['Pixel 7'] };
  delete device.defaultBrowserType;
  const ctx = await browser.newContext(device);
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', {
    offline: false,
    latency: 150,
    downloadThroughput: 1.6e6 / 8,
    uploadThroughput: 750e3 / 8,
  });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.addInitScript(() => {
    window.__perf = { lcp: 0, cls: 0 };
    new PerformanceObserver(l => {
      for (const e of l.getEntries()) {
        window.__perf.lcp = e.startTime;
      }
    }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver(l => {
      for (const e of l.getEntries()) {
        if (!e.hadRecentInput) {
          window.__perf.cls += e.value;
        }
      }
    }).observe({ type: 'layout-shift', buffered: true });
  });
  for (const visit of ['first visit', 'repeat visit']) {
    await page.goto(BASE, { waitUntil: 'load' });
    await page.waitForTimeout(2500);
    const m = await page.evaluate(() => ({
      fcp: (performance.getEntriesByName('first-contentful-paint')[0] || {}).startTime,
      ...window.__perf,
      xfer:
        performance.getEntriesByType('resource').reduce((a, r) => a + (r.transferSize || 0), 0) +
        (performance.getEntriesByType('navigation')[0] || {}).transferSize,
    }));
    console.log(
      `${visit.padEnd(13)} FCP ${Math.round(m.fcp)} ms · LCP ${Math.round(
        m.lcp,
      )} ms · CLS ${m.cls.toFixed(3)} · transferred ${Math.round(m.xfer / 1024)} KB`,
    );
  }
  await browser.close();
})();
