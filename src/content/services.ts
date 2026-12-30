// Long text for each service page. Keys are the base ids from domain/catalog.ts.
export type ServiceContent = {
  lead: string;
  fit: string[];
  gets: [string, string][];
  bring: string[];
  addons: string[];
  notFor: { text: string; slug: string; label: string };
  faq: [string, string][];
};

export const serviceContent: Record<string, ServiceContent> = {
  onepage: {
    lead: 'Everything a customer asks before they buy, on one page they can scroll with a thumb.',
    fit: [
      'You mostly sell through chat and keep sending the same photos and prices.',
      'You offer one main service, or a short list of them.',
      'You need something online this month for an event, a launch or an ad.',
    ],
    gets: [
      [
        'One long page',
        'Opening line, services, prices, photos, location and contact, in the order people ask for them.',
      ],
      ['WhatsApp button', 'It stays within reach on a phone and opens a chat with your number.'],
      ['Map and opening hours', 'Customers tap once for directions.'],
      ['Your own address', 'The page opens on your domain, not on ours.'],
    ],
    bring: [
      'Your logo, if you have one',
      'A price list or a menu',
      'Five to ten photos',
      'Your address and opening hours',
    ],
    addons: ['photo', 'copy', 'seo', 'wa'],
    notFor: {
      text: 'If you have several services that each need explaining, one page gets too long to read.',
      slug: 'company-website',
      label: 'See the company website',
    },
    faq: [
      [
        'Can it grow later?',
        'Yes. Extra pages and features can be added at the listed price, and what you already paid for stays.',
      ],
      [
        'How many photos fit?',
        'Around ten work well on one page. For more than that, add the photo gallery so they load in albums.',
      ],
    ],
  },
  company: {
    lead: 'A proper home for your business, where people can read about your work before they call.',
    fit: [
      'Customers compare you with others before they contact you.',
      'You want a page for each service, with its own photos and price.',
      'You send quotes to companies that check who they are dealing with.',
    ],
    gets: [
      [
        'Up to 5 pages',
        'Home, services, gallery, about and contact. Swap any of them for a page you need more.',
      ],
      [
        'A page people can find',
        'Each service gets its own address, so you can send a customer straight to it.',
      ],
      ['Contact details on every page', 'Phone, WhatsApp, map and opening hours.'],
      ['Room to grow', 'Booking, payment or a catalogue can be added later without starting again.'],
    ],
    bring: [
      'Your logo and brand colours',
      'A short description of each service',
      'Photos of your work, your place or your team',
      'Two or three websites you like, and why',
    ],
    addons: ['photo', 'copy', 'lang', 'seo', 'cms'],
    notFor: {
      text: 'If you spend the day arranging times over chat, a calendar saves you more than extra pages.',
      slug: 'booking-website',
      label: 'See the booking website',
    },
    faq: [
      [
        'What if I need 7 pages?',
        'Add two extra pages in the order form. The price for each one is shown there.',
      ],
      [
        'Can I change the text myself later?',
        'Yes, if you add "Edit it yourself". Without it, send us the change and we agree on a small fee.',
      ],
    ],
  },
  booking: {
    lead: 'Customers pick a service, see which times are free and book, even while you are busy with someone else.',
    fit: [
      'You answer "are you free on Saturday?" many times a day.',
      'Two customers have turned up for the same slot.',
      'You work by appointment: salons, detailing, clinics, studios, rentals.',
    ],
    gets: [
      ['A live calendar', 'Only free times can be chosen. Double bookings are blocked.'],
      [
        'Everything in the company website',
        'Up to 5 pages around the calendar, so people know what they are booking.',
      ],
      ['A message to your WhatsApp', 'Each booking arrives with the name, service, date and time.'],
      ['Your own rules', 'Opening hours, days off, and how long each service takes.'],
    ],
    bring: [
      'Your services, with how long each one takes',
      'Opening hours and days off',
      'How many bookings you can take at once',
      'Your cancellation rule',
    ],
    addons: ['pay', 'photo', 'report', 'login'],
    notFor: {
      text: 'If the bookings are fine but the work inside the shop is messy, start from the inside.',
      slug: 'internal-system',
      label: 'See the internal system',
    },
    faq: [
      [
        'Can I take a deposit when they book?',
        'Yes, add online payment. The slot is confirmed once the deposit is in.',
      ],
      [
        'What if a customer calls instead?',
        'You add that booking yourself, so the calendar stays right for everyone else.',
      ],
    ],
  },
  system: {
    lead: 'The notebook, the spreadsheet and the group chat, replaced by one private page your staff can use.',
    fit: [
      'Job status lives in someone\u2019s head or in a group chat.',
      'You find out about a missed job from the customer.',
      'You want to know this week\u2019s numbers without counting receipts.',
    ],
    gets: [
      ['Staff login', 'Each person has an account and sees only what they need.'],
      ['A job board', 'New, in progress and done, updated from any phone.'],
      ['Customer records', 'Who came, what was done, and when.'],
      ['Built around your steps', 'We draw your daily work with you first, then build that.'],
    ],
    bring: [
      'How a job moves from start to finish',
      'The form, notebook or spreadsheet you use now',
      'Who works there and what each person does',
      'The one report you wish you had',
    ],
    addons: ['report', 'wa', 'pay', 'cms'],
    notFor: {
      text: 'If customers can\u2019t find you yet, a public website brings in more than a tidy back office.',
      slug: 'company-website',
      label: 'See the company website',
    },
    faq: [
      ['Do my staff need a computer?', 'No. It works in the browser on a phone.'],
      [
        'Can you move our old spreadsheet in?',
        'Usually yes. Send a sample with your order, and we tell you before you pay whether it changes the price.',
      ],
    ],
  },
};
