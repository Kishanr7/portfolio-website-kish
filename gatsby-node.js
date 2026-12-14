const { requestText, validArticle } = require('./scripts/hashnode');
const path = require('path');

const BLOG_FEED = process.env.HASHNODE_FEED_URL || 'https://kish.hashnode.dev/rss.xml';
// Fallback if the Hashnode feed can't be reached at build time. Keep in step with the blog.
const VERIFIED_POSTS = [
  {
    title:
      'Part 3: Joining on Encrypted Data: Deterministic, Probabilistic and Homomorphic Encryption on AWS',
    excerpt:
      'Join on encrypted PII without exposing it. AES-SIV, AES-GCM, blind indexes and homomorphic encryption, with a working AWS Glue and KMS example.',
    url: 'https://kish.hashnode.dev/deterministic-probabilistic-homomorphic-encryption-pii-aws',
    publishedAt: '2026-11-19T08:08:15.000Z',
    readingTime: 17,
    tags: ['PII', 'Encryption', 'AWS Glue'],
  },
  {
    title:
      'Part 2: Encryption at Rest and in Transit on AWS: S3, RDS, Redshift, CloudFront and Bedrock',
    excerpt:
      'How encryption at rest and in transit protect PII on AWS: S3, RDS, Redshift, EBS, CloudFront, VPN and Bedrock, with practical setup steps.',
    url: 'https://kish.hashnode.dev/protecting-pii-data-on-the-cloud-deep-dive-into-encryption',
    publishedAt: '2025-09-02T12:44:45.000Z',
    readingTime: 19,
    tags: ['PII', 'Encryption', 'AWS'],
  },
  {
    title:
      'Part 1: A Data Engineer’s Map of PII Protection: Encryption, Masking, Tokenization and More',
    excerpt:
      'Encryption, masking, hashing, tokenization and differential privacy for PII in the cloud, and when a data engineer should use each one.',
    url: 'https://kish.hashnode.dev/essential-cloud-techniques-for-protecting-pii-data-part-1',
    publishedAt: '2025-07-16T05:58:39.000Z',
    readingTime: 11,
    tags: ['PII', 'Data masking', 'Cloud'],
  },
];

const decodeEntities = value =>
  value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '\u0022')
    .replace(/&#39;|&apos;/g, String.fromCharCode(39));

const readTag = (source, tag) => {
  const match = source.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return match ? decodeEntities(match[1]).trim() : '';
};

const plainText = value =>
  decodeEntities(value)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const parseFeed = xml =>
  Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/gi))
    .map(match => match[1])
    .map(item => {
      const fullContent = readTag(item, 'content:encoded');
      const description = plainText(readTag(item, 'description'));
      const words = plainText(fullContent || description)
        .split(/\s+/)
        .filter(Boolean).length;
      const tags = Array.from(item.matchAll(/<category(?:\s[^>]*)?>([\s\S]*?)<\/category>/gi))
        .map(category => plainText(category[1]))
        .filter(Boolean);

      return {
        title: plainText(readTag(item, 'title')),
        excerpt: description,
        url: plainText(readTag(item, 'link')),
        publishedAt: plainText(readTag(item, 'pubDate')),
        readingTime: Math.max(1, Math.ceil(words / 225)),
        tags,
      };
    })
    .filter(validArticle)
    .slice(0, 3);

exports.createSchemaCustomization = ({ actions }) => {
  actions.createTypes(`
    type HashnodePost implements Node @dontInfer {
      title: String!
      excerpt: String!
      url: String!
      publishedAt: Date! @dateformat
      readingTime: Int!
      tags: [String!]!
    }
  `);
};

exports.sourceNodes = async ({ actions, createContentDigest, createNodeId, reporter }) => {
  let posts = VERIFIED_POSTS;

  try {
    const feedPosts = parseFeed(await requestText(BLOG_FEED));
    posts = feedPosts.length ? feedPosts : VERIFIED_POSTS;
    if (!feedPosts.length) {
      reporter.warn('No valid Hashnode articles. Using verified fallback posts.');
    } else {
      reporter.info(`Loaded ${posts.length} articles from Hashnode.`);
    }
  } catch (error) {
    reporter.warn(
      `Hashnode RSS was unavailable; using the verified article fallback. ${error.message}`,
    );
  }

  posts.forEach(post => {
    actions.createNode({
      ...post,
      id: createNodeId(`hashnode-post-${post.url}`),
      parent: null,
      children: [],
      internal: {
        type: 'HashnodePost',
        contentDigest: createContentDigest(post),
      },
    });
  });
};

exports.onCreatePage = ({ page, actions }) => {
  if (/^\/(archive|pensieve)(\/|$)/.test(page.path)) {
    actions.deletePage(page);
  }
};

exports.onCreateWebpackConfig = ({ stage, loaders, actions }) => {
  if (stage === 'build-html' || stage === 'develop-html') {
    actions.setWebpackConfig({
      module: {
        rules: [
          {
            test: /miniraf/,
            use: loaders.null(),
          },
        ],
      },
    });
  }

  actions.setWebpackConfig({
    resolve: {
      alias: {
        '@components': path.resolve(__dirname, 'src/components'),
        '@config': path.resolve(__dirname, 'src/config'),
        '@images': path.resolve(__dirname, 'src/images'),
        '@pages': path.resolve(__dirname, 'src/pages'),
        '@styles': path.resolve(__dirname, 'src/styles'),
      },
    },
  });
};
