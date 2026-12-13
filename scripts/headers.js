const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

// Gatsby emits inline bootstrap code that varies with each build and page.
const hashes = new Set();
const pages = fs.readdirSync('public', { recursive: true }).filter(
  file => file.endsWith('.html') && fs.statSync(path.join('public', file)).isFile(),
);
if (!pages.includes('index.html') || !pages.includes('404.html')) {
  throw new Error('Missing production pages');
}
for (const file of pages) {
  const html = fs.readFileSync(path.join('public', file), 'utf8').replace(/\r\n?/g, '\n');
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (body.trim() && !/\bsrc\s*=/i.test(attrs)) {
      const digest = createHash('sha256').update(body).digest('base64');
      hashes.add(`'sha256-${digest}'`);
    }
  }
}
const template = fs.readFileSync('static/_headers', 'utf8');
const directive = `script-src 'self'`;
const headers = template.replace(directive, `${directive} ${[...hashes].join(' ')}`);
if (!hashes.size || template === headers || headers.split('\n').some(line => line.length > 2000)) {
  throw new Error('Check Cloudflare Pages CSP hashes and header length');
}
fs.writeFileSync('public/_headers', headers);
