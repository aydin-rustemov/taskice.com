/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://taskice.com',
  generateRobotsTxt: true,
  alternateRefs: [
    {
      href: 'https://taskice.com/az',
      hreflang: 'az',
    },
    {
      href: 'https://taskice.com/en',
      hreflang: 'en',
    },
    {
      href: 'https://taskice.com/tr',
      hreflang: 'tr',
    },
  ],
};
