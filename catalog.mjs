export const site = {
  support: 'support@crezora.work',
  policyDate: 'November 28, 2026',
};

export const collections = [
  {
    id: 'adhd', name: 'ADHD Planning', tone: 'sage', formats: 'PDF · NOTION',
    intro: 'Flexible routines, small next steps, and space to reset when plans change.',
    art: { front: 'adhd-cover.webp', back: 'adhd-week.webp' },
    offers: [
      { name: 'Brain Dump & Dopamine Menu', summary: 'Sort what’s on your mind by energy and build a menu of breaks that work for you.', gumroad: 'https://paperbytestudios.gumroad.com/l/adhd-brain-dump' },
      { name: '2027 Low-Friction ADHD Planner', summary: 'A 24-page linked planner with dated months, reusable weekly blocks, and a reset page.', gumroad: 'https://paperbytestudios.gumroad.com/l/2027-adhd-planner' },
      { name: 'Ultimate Neurodivergent Productivity Kit', summary: 'Core planner, habit pixel tracker, cleaning and chore wheel, and a Notion focus dashboard.', gumroad: 'https://paperbytestudios.gumroad.com/l/adhd-focus-kit' },
    ],
  },
  {
    id: 'budget', name: 'Budget & Savings', tone: 'clay', formats: 'EXCEL · PDF',
    intro: 'Give your money a plan with clear monthly views and printable savings tools.',
    art: { front: 'budget-cover.webp', back: 'budget-month.webp' },
    offers: [
      { name: 'Monthly Expense Snapshot', summary: 'A single-month Excel workbook, printable expense snapshot, and 52-week savings challenge.', gumroad: 'https://paperbytestudios.gumroad.com/l/monthly-expense-snapshot' },
      { name: '2027 Zero-Based Budget Planner', summary: 'A five-tab Excel dashboard and 21-page linked planner with monthly budgets and debt tracking.', gumroad: 'https://paperbytestudios.gumroad.com/l/2027-zero-based-budget' },
      { name: '2027 Personal Finance OS', summary: 'An eight-tab workbook and 27-page binder with net worth, subscriptions, and side income tools.', gumroad: 'https://paperbytestudios.gumroad.com/l/2027-personal-finance-os' },
    ],
  },
  {
    id: 'reading', name: 'Reading Journals', tone: 'ochre', formats: 'PDF · NOTION',
    intro: 'Remember what you read, save the lines that stay with you, and host the next discussion.',
    art: { front: 'reading-cover.webp', back: 'reading-review.webp' },
    offers: [
      { name: '2027 Reading Goal & 10-Book Tracker', summary: 'A three-page journal with a reading goal, a ten-book shelf, and a reading log.', gumroad: 'https://paperbytestudios.gumroad.com/l/2027-10-book-tracker' },
      { name: '2027 Interactive Reading Journal', summary: '48-page tablet and print editions with a 50-book challenge, review cards, a quote vault, and a Notion tracker.', gumroad: 'https://paperbytestudios.gumroad.com/l/2027-reading-journal' },
      { name: 'Book Club Host & Reader Mega-Pack', summary: 'The full journal plus 50 discussion cards, ranked-choice voting sheets, and 12 printable bookmarks.', gumroad: 'https://paperbytestudios.gumroad.com/l/book-club-host-kit' },
    ],
  },
];

export const tiers = [
  { label: 'Freebie', price: '$0', detail: 'USD', action: 'Get the freebie' },
  { label: 'Core', price: '$10', detail: 'USD min.', action: 'View Core' },
  { label: 'Bundle', price: '$25', detail: 'USD min.', action: 'View Bundle' },
];
