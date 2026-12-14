const MAX_BYTES = 1024 * 1024;

function approvedURL(value) {
  const url = new URL(value);
  if (
    url.origin !== 'https://kish.hashnode.dev' ||
    url.protocol !== 'https:' ||
    url.username ||
    url.password
  ) {
    throw new Error('Untrusted Hashnode URL');
  }
  return url;
}

function validArticle(post) {
  try {
    return Boolean(
      post.title &&
      Number.isFinite(Date.parse(post.publishedAt)) &&
      approvedURL(post.url).pathname !== '/',
    );
  } catch {
    return false;
  }
}

async function requestText(value, get = fetch) {
  const signal = AbortSignal.timeout(8000);
  let url = approvedURL(value);
  for (let hop = 0; hop <= 3; hop++) {
    const response = await get(url, {
      signal,
      redirect: 'manual',
      headers: {
        Accept: 'application/rss+xml, application/xml;q=0.9, text/xml;q=0.8',
        'User-Agent': 'KishanRekhadiaPortfolio/1.0 (+https://kishanr7.com)',
      },
    });
    if (response.status !== 200) {
      await response.body?.cancel();
      const location = response.headers.get('location');
      if ([301, 302, 303, 307, 308].includes(response.status) && location) {
        url = approvedURL(new URL(location, url));
        continue;
      }
      throw new Error(`Hashnode returned HTTP ${response.status}`);
    }
    const chunks = [];
    let bytes = 0;
    for await (const chunk of response.body) {
      bytes += chunk.length;
      if (bytes > MAX_BYTES) {
        throw new Error('Hashnode feed exceeds 1 MiB');
      }
      chunks.push(chunk);
    }
    return Buffer.concat(chunks).toString('utf8');
  }
  throw new Error('Too many Hashnode redirects');
}

module.exports = { requestText, validArticle };
