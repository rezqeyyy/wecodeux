export type FaqItem = [question: string, answer: string];
export type FaqGroup = { title: string; items: FaqItem[] };

export const faqGroups: FaqGroup[] = [
  {
    title: 'Price and payment',
    items: [
      [
        'Is the price on the page the final price?',
        'Yes, for the features you picked, as they are described. If you need something different, we agree on a new total before any work starts.',
      ],
      [
        'Why do prices differ between currencies?',
        'Each currency has its own price list, set for that market. It is not a daily exchange rate, so your price won\u2019t move while you decide.',
      ],
      [
        'How do I use a redeem code?',
        'Type it in the order form, next to the total. The discount shows right away. One code works per order.',
      ],
      [
        'When do I pay?',
        'Sending an order is free. You pay a deposit once we both agree on the details, and the rest when the website is ready to go live.',
      ],
    ],
  },
  {
    title: 'The work',
    items: [
      [
        'How do I follow my order?',
        'You get an order code when you send it. Enter it on the Track order page to see the current step. You don\u2019t need an account.',
      ],
      [
        'What if I don\u2019t have photos or text yet?',
        'Phone photos taken in daylight are fine to start with. For the words, add "We write the text for you".',
      ],
      [
        'I already have a website. Can you add to it?',
        'Often, yes. Put the link in your order notes and we tell you whether adding to it is cheaper than starting again.',
      ],
      [
        'When do the working days start?',
        'On the day your deposit and your material (logo, photos, prices) have both arrived.',
      ],
      [
        'Do you work with clients in other countries?',
        'Yes. Everything happens over chat and shared links. We agree on the time difference and the payment method first.',
      ],
    ],
  },
  {
    title: 'After it is live',
    items: [
      [
        'Who owns the website?',
        'You do. The domain is registered in your name, and the code is yours once the last payment is in.',
      ],
      [
        'What does it cost to keep it online?',
        'The domain and hosting are paid yearly, straight to the provider. We tell you the exact amount before we start.',
      ],
      ['Can I add features later?', 'Yes, at the price listed on the day you order them.'],
    ],
  },
];
