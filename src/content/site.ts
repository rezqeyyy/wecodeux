export const site = {
  name: 'WeCodeUX',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  description:
    'Custom websites for small businesses, with the price of every feature shown before you order.',
};
