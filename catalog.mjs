export const site = {
  support: 'anugrahks2006@gmail.com',
  checkoutLive: false,
  policyDate: 'November 25, 2026',
};

export const collections = [
  {
    id: 'adhd', name: 'ADHD Planning', tone: 'sage', formats: 'PDF · NOTION',
    intro: 'Flexible routines, small next steps, and space to reset when plans change.',
    art: { front: 'adhd-cover.webp', back: 'adhd-week.webp' },
    offers: [
      { name: 'Brain Dump & Dopamine Menu', summary: 'Sort what’s on your mind by energy and build a menu of breaks that work for you.', creem: 'prod_yrNrE9v8N2h3XIv1LQOFS' },
      { name: '2027 Low-Friction ADHD Planner', summary: 'A 24-page linked planner with dated months, reusable weekly blocks, and a reset page.', creem: 'prod_58bRFdZ5BVOMo82OLJezbY' },
      { name: 'Ultimate Neurodivergent Productivity Kit', summary: 'Core planner, habit pixel tracker, cleaning and chore wheel, and a Notion focus dashboard.', creem: 'prod_3e18aLbgyr8zgtFlGSM63n' },
    ],
  },
  {
    id: 'budget', name: 'Budget & Savings', tone: 'clay', formats: 'EXCEL · PDF',
    intro: 'Give your money a plan with clear monthly views and printable savings tools.',
    art: { front: 'budget-cover.webp', back: 'budget-month.webp' },
    offers: [
      { name: 'Monthly Expense Snapshot', summary: 'A single-month Excel workbook, printable expense snapshot, and 52-week savings challenge.', creem: 'prod_7jjasbxV21OhEDyoqyjlz7' },
      { name: '2027 Zero-Based Budget Planner', summary: 'A five-tab Excel dashboard and 21-page linked planner with monthly budgets and debt tracking.', creem: 'prod_3VSG2ss3h03tpPazlPiaf1' },
      { name: '2027 Personal Finance OS', summary: 'An eight-tab workbook and 27-page binder with net worth, subscriptions, and side income tools.', creem: 'prod_79nfiFhI8ugQWEuryoBOuh' },
    ],
  },
  {
    id: 'reading', name: 'Reading Journals', tone: 'ochre', formats: 'PDF · NOTION',
    intro: 'Remember what you read, save the lines that stay with you, and host the next discussion.',
    art: { front: 'reading-cover.webp', back: 'reading-review.webp' },
    offers: [
      { name: '2027 Reading Goal & 10-Book Tracker', summary: 'A three-page journal with a reading goal, a ten-book shelf, and a reading log.', creem: 'prod_5uFAgPGkDozhHom2R0Vnnn' },
      { name: '2027 Interactive Reading Journal', summary: '48-page tablet and print editions with a 50-book challenge, review cards, a quote vault, and a Notion tracker.', creem: 'prod_15Qlijk9dRogQW3RDh756s' },
      { name: 'Book Club Host & Reader Mega-Pack', summary: 'The full journal plus 50 discussion cards, ranked-choice voting sheets, and 12 printable bookmarks.', creem: 'prod_5t5jfePEni6OXvjo9DIZCj' },
    ],
  },
];

export const tiers = [
  { label: 'Freebie', price: '$0', detail: 'USD', action: 'Get the freebie' },
  { label: 'Core', price: '$10', detail: 'USD min.', action: 'View Core' },
  { label: 'Bundle', price: '$25', detail: 'USD min.', action: 'View Bundle' },
];
