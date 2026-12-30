// Everything that can be ordered, plus the starting prices.
// Prices and settings can be changed later in /admin without touching this file.

export const currencies = ['MYR', 'IDR', 'USD'] as const;
export type Currency = (typeof currencies)[number];
export type Price = Record<Currency, number>;

export function currencyForCountry(country: string): Currency {
  if (country === 'ID') return 'IDR';
  // An empty country means the site runs on a laptop.
  return country === 'MY' || country === '' ? 'MYR' : 'USD';
}

export type Base = { id: string; slug: string; name: string; text: string; days: number; inc: string[] };
export type Feat = { id: string; group: string; name: string; text: string; days: number; needs?: string };

export const bases: Base[] = [
  {
    id: 'onepage',
    slug: 'one-page',
    name: 'One page',
    days: 5,
    inc: [],
    text: 'One long page with your services, prices, map and a WhatsApp button.',
  },
  {
    id: 'company',
    slug: 'company-website',
    name: 'Company website',
    days: 9,
    inc: [],
    text: 'Up to 5 pages: home, services, gallery, about and contact.',
  },
  {
    id: 'booking',
    slug: 'booking-website',
    name: 'Booking website',
    days: 16,
    inc: ['book', 'wa'],
    text: 'A company website where customers pick a service, date and time.',
  },
  {
    id: 'system',
    slug: 'internal-system',
    name: 'Internal system',
    days: 20,
    inc: ['login', 'dash'],
    text: 'A private website for you and your staff to run the daily work.',
  },
];

export const groups = ['Getting customers', 'Selling and booking', 'Running the business'];

export const feats: Feat[] = [
  {
    id: 'photo',
    group: groups[0],
    name: 'Photo gallery',
    days: 1,
    text: 'Your work in albums, with before and after pairs.',
  },
  {
    id: 'wa',
    group: groups[0],
    name: 'WhatsApp order form',
    days: 1,
    text: 'Customers fill in a short form and it lands in your chat, already tidy.',
  },
  {
    id: 'seo',
    group: groups[0],
    name: 'Google setup',
    days: 1,
    text: 'Your business details, page titles and map listing set up for search.',
  },
  {
    id: 'copy',
    group: groups[0],
    name: 'We write the text for you',
    days: 2,
    text: 'You answer ten questions, we turn them into the page text.',
  },
  {
    id: 'lang',
    group: groups[0],
    name: 'Second language',
    days: 2,
    text: 'Two languages with a switch at the top, for example English and Malay.',
  },
  {
    id: 'book',
    group: groups[1],
    name: 'Online booking',
    days: 7,
    text: 'Customers see free times and book. Double bookings are blocked.',
  },
  {
    id: 'pay',
    group: groups[1],
    name: 'Online payment',
    days: 5,
    text: 'Take a deposit or the full amount before the customer arrives.',
  },
  {
    id: 'shop',
    group: groups[1],
    name: 'Product catalogue',
    days: 6,
    text: 'Products with prices, options and a cart.',
  },
  {
    id: 'login',
    group: groups[2],
    name: 'Customer or staff login',
    days: 3,
    text: 'Each person signs in and sees only what they should.',
  },
  {
    id: 'dash',
    group: groups[2],
    name: 'Staff dashboard',
    days: 9,
    text: 'Jobs, customers and status in one place instead of on paper.',
  },
  {
    id: 'report',
    group: groups[2],
    name: 'Sales report',
    days: 3,
    needs: 'dash',
    text: 'Daily and monthly totals, with an Excel download.',
  },
  {
    id: 'cms',
    group: groups[2],
    name: 'Edit it yourself',
    days: 4,
    text: 'Change text, photos and prices without calling us.',
  },
];

export const maxPages = 10;

// Keys: base ids, feature ids, and 'page' for each extra page.
export type Prices = Record<string, Price>;
const p = (MYR: number, IDR: number, USD: number): Price => ({ MYR, IDR: IDR * 1000, USD });
export const defaultPrices: Prices = {
  onepage: p(450, 750, 99),
  company: p(700, 1500, 229),
  booking: p(1500, 3200, 449),
  system: p(1600, 3400, 459),
  page: p(65, 200, 35),
  photo: p(100, 200, 29),
  wa: p(80, 150, 25),
  seo: p(120, 250, 35),
  copy: p(120, 250, 39),
  lang: p(180, 350, 49),
  book: p(780, 1700, 220),
  pay: p(450, 950, 129),
  shop: p(600, 1300, 179),
  login: p(300, 700, 89),
  dash: p(900, 2000, 289),
  report: p(250, 500, 69),
  cms: p(300, 650, 89),
};

export type Settings = {
  whatsapp: string; // digits with country code
  instagram: string; // user name without @
  deposit: number; // percent
  revisions: number;
  guarantee: number; // days
  rush: number; // percent
  /** Where customers send the deposit, one text per currency. Empty: we send the details ourselves. */
  paymentInfo: Record<Currency, string>;
};
export const defaultSettings: Settings = {
  whatsapp: '',
  instagram: '',
  deposit: 40,
  revisions: 2,
  guarantee: 30,
  rush: 20,
  paymentInfo: { MYR: '', IDR: '', USD: '' },
};

export const priceNames: Record<string, string> = {
  ...Object.fromEntries([...bases, ...feats].map((x) => [x.id, x.name])),
  page: 'Extra page',
};

export const payMethods: Record<Currency, string> = {
  MYR: 'FPX, card or e-wallet',
  IDR: 'QRIS, bank transfer or card',
  USD: 'card, or the method most used in your country',
};
