export type Project = {
  slug: string;
  name: string;
  seed: number;
  short: string;
  kind: string;
  problem: string;
  answer: string;
  parts: [string, string][];
  links: [string, string][];
  lesson: string;
};
export const projects: Project[] = [
  {
    slug: 'keeva',
    name: 'Keeva',
    seed: 7,
    kind: 'Customer churn prediction',
    short: 'Shows which customers are about to leave, so a team can reach them in time.',
    problem:
      'A business usually notices that a customer has gone after the fact. By then there is nothing left to offer.',
    answer:
      'Keeva looks at customer data, predicts who is likely to stop, and puts those names on a website where a team can act on them.',
    parts: [
      ['Website', 'Built with Next.js. This is the part the team uses.'],
      ['Backend', 'A separate service that holds the prediction and answers the website.'],
    ],
    links: [
      ['Website code', 'https://github.com/rezqeyyy/frontend_next'],
      ['Backend code', 'https://github.com/rezqeyyy/backend_keeva'],
    ],
    lesson:
      'The same split, a clear screen in front and the heavy work behind it, is how we build dashboards and reports.',
  },
  {
    slug: 'delisa',
    name: 'DeLISA',
    seed: 23,
    kind: 'Health screening',
    short: 'A preeclampsia check for pregnant women in Depok, Indonesia.',
    problem:
      'Preeclampsia is a serious pregnancy complication, and it is easier to act on when it is noticed early.',
    answer: 'DeLISA puts a preeclampsia check on a website, made for pregnant women in the city of Depok.',
    parts: [
      ['The check', 'A website that looks for signs of preeclampsia.'],
      ['Made for one city', 'It was built for Depok, not as a general health app.'],
    ],
    links: [['Project code', 'https://github.com/rezqeyyy/delisa']],
    lesson:
      'When the person filling in a form is worried, every question has to earn its place. We hold booking and order forms to the same rule.',
  },
  {
    slug: 'karirfit',
    name: 'KarirFit',
    seed: 41,
    kind: 'Career matching',
    short: 'Suggests careers that fit a person, in and outside IT, with a chat for follow-up questions.',
    problem: 'Career tests often end with a label and no idea of what to do next.',
    answer:
      'KarirFit matches a person\u2019s interests and skills with careers, keeps their test history, and lets them ask questions about the result.',
    parts: [
      ['Account and history', 'People sign in and can return to earlier results.'],
      ['Dashboard first', 'After signing in they land on a menu, not straight in a test.'],
      ['Career assistant', 'A chat answers follow-up questions about the suggestions.'],
    ],
    links: [],
    lesson: 'Login, saved history and a dashboard are the same building blocks as our internal systems.',
  },
  {
    slug: 'real-or-ai',
    name: 'Real or AI',
    seed: 58,
    kind: 'Image checking',
    short: 'Checks whether a picture was made by AI, on a website and in a browser extension.',
    problem: 'AI pictures are now good enough that looking closely no longer settles it.',
    answer: 'Real or AI checks a picture and gives its verdict on a website, or right in the browser.',
    parts: [
      ['Website', 'Upload a picture and read the result.'],
      ['Browser extension', 'Check a picture without leaving the page it is on.'],
      ['Backend', 'One service answers both of them.'],
    ],
    links: [],
    lesson:
      'One backend can serve several screens. A shop can add a staff app later without rebuilding its website.',
  },
];
