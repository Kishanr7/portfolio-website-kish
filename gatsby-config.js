const config = require('./src/config');

module.exports = {
  siteMetadata: {
    title: 'Kishan Rekhadia | Senior Consultant, Data Engineering',
    description:
      'Senior Consultant in Data Engineering building AWS data platforms. Maker of 3 a.m. Incident, a daily SQL mystery game, and goldcheck, which proves when AI-written SQL is wrong.',
    siteUrl: 'https://kishanr7.com',
    image: '/kishan-rekhadia-og.png',
    twitterUsername: '@kish07_',
  },
  plugins: [
    `gatsby-plugin-react-helmet`,
    `gatsby-plugin-styled-components`,
    {
      resolve: `gatsby-plugin-sitemap`,
      options: {
        createLinkInHead: false,
        output: '/',
      },
    },
    {
      resolve: `gatsby-plugin-robots-txt`,
      options: {
        host: 'https://kishanr7.com',
        sitemap: 'https://kishanr7.com/sitemap-index.xml',
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: 'Kishan Rekhadia | Data Engineering',
        short_name: 'Kishan Rekhadia',
        start_url: '/',
        background_color: config.colors.background,
        theme_color: config.colors.theme,
        display: 'minimal-ui',
        icon: 'src/images/monogram.png',
      },
    },
    // Replaces the retired offline worker with a self-removing worker so
    // returning visitors cannot receive a stale Gatsby app shell.
    `gatsby-plugin-remove-serviceworker`,
  ],
};
