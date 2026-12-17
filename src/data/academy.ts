/**
 * Academy page content. Always "10-day live Meta ads mentorship program",
 * never "course": mentor and mentee, not tutor and student (owner, 16 Dec 2026).
 *
 * The page is deliberately short: every block is a few lines. Keep it that way
 * when editing — long copy is a regression here, not an improvement.
 *
 * Legal qualifiers in this file are deliberate and must survive edits:
 *  - live ad spend is separate from the fee,
 *  - the certificate is conditional on completing the program,
 *  - post-programme support is *proposed*, not promised,
 *  - no result, income or placement is guaranteed.
 */

/**
 * What you learn, in stages (owner, 16 Dec 2026: rearrange the curriculum
 * around Meta's AI systems and connecting Claude with Meta). One line each.
 * The order of days inside the 10 days is the owner's program PDF; until that
 * is matched, the page shows stages, not day numbers.
 *   Andromeda  Meta's ad retrieval engine (the owner teaches it as Andromeda 2.0).
 *   GEM        Meta's Generative Ads Recommendation Model.
 *   Lattice    Meta's unified ads ranking model architecture.
 *   Claude     Meta's official ads AI connector (MCP) works with Claude.
 */
export const MODULES = [
  {
    k: 'base',
    t: 'Foundations',
    tag: 'Most owners miss this',
    items: [
      'Meta ads and the sales funnel',
      'Meta Business Portfolio: who really owns your ad account',
      'Getting access back from an agency, the right way',
      'Pixel and Conversions API',
    ],
  },
  {
    k: 'ai',
    t: "Inside Meta's AI",
    tag: 'The new rules',
    items: [
      'Andromeda 2.0: how Meta picks which ad each person sees',
      "Meta GEM: the generative ads model, and why creative is the new targeting",
      'Meta Lattice: how Meta ranks ads and learns from every result',
    ],
  },
  {
    k: 'build',
    t: 'Build campaigns',
    tag: 'Set up right, built properly',
    items: ['Campaign setup done properly, step by step', 'Objectives and broad audiences', 'Creative and copy the algorithm can work with', 'Lead generation and WhatsApp', 'Sales and e-commerce'],
  },
  {
    k: 'live',
    t: 'Launch and scale',
    tag: 'Where most marketers fail',
    items: ['Launch a live campaign', 'Read the numbers and optimise', 'Scale what works, without breaking it'],
  },
  {
    k: 'claude',
    t: 'Claude with Meta',
    tag: 'Built live, from scratch',
    items: [
      'Screen shared, step by step: connect the Meta Ads MCP to Claude',
      'Link it to your ad account and set it up from zero',
      'Automate audits, reports and next steps',
    ],
  },
  {
    k: 'career',
    t: 'Audit and career',
    tag: 'Audit any account, plan your path',
    items: [
      'Businesses need audits: find what is wasting their money',
      'Marketers running campaigns need audits too: check your own accounts',
      'New to marketing or switching careers: your options, from clients to a job to your own brand',
    ],
  },
] as const;

export const INCLUDED = [
  '10 live sessions, 2 hours a day',
  '20 hours of live Ads Manager training',
  'Recordings, case studies, templates and checklists',
  'A Certificate of Completion',
];

/**
 * Who the program is for, in the owner's order of priority (16 Dec 2026):
 * business owners first, then marketers upskilling, newcomers and career
 * switchers. One line each, no promises of income or jobs.
 */
export const AUDIENCE = [
  { t: 'Business owners', d: 'Stop guessing. Know exactly what your ads, or your agency, should be doing.' },
  { t: 'Marketers', d: 'Get ahead on Meta’s AI and Claude with Meta before the rest catch up.' },
  { t: 'Newcomers', d: 'Start at zero. Finish running live campaigns.' },
  { t: 'Career switchers', d: 'Every business needs Meta ads. Build a new career on a skill in demand.' },
] as const;

/**
 * The next batch. Leave `date` empty until it is fixed: the page then sends
 * people to WhatsApp for it, and previews show a placeholder.
 * Example: { date: '2027-01-12', label: 'Monday 12 January 2027', seats: 20 }
 */
export const NEXT_BATCH: { date: string; label: string; seats?: number } = {
  date: '',
  label: '',
};

export const ENQUIRY_FIELDS = [
  { name: 'name', label: 'Your name', type: 'text', required: true, autocomplete: 'name' },
  {
    name: 'who',
    label: 'I am a',
    type: 'choice',
    required: true,
    options: ['Business owner', 'Marketer', 'New to marketing', 'Switching careers', 'Other'],
  },
  {
    name: 'batch',
    label: 'Preferred batch',
    type: 'choice',
    required: true,
    options: ['Morning', 'Evening', 'Either'],
  },
  { name: 'msg', label: 'Your question', type: 'textarea', placeholder: 'Anything you want to know before joining' },
] as const;

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Do I need any experience?',
    a: 'No. It starts at zero and ends with live campaigns. Business owners, marketers, newcomers and career switchers learn side by side.',
  },
  {
    q: 'Are the sessions live?',
    a: 'Yes. Ten live sessions on Google Meet, two hours each, with Ads Manager on screen. Every session is recorded and the recordings are yours.',
  },
  {
    q: 'What language are they in?',
    a: 'Malayalam and English.',
  },
  {
    q: 'Will I run real ads?',
    a: 'Yes, you build and launch campaigns during the program. Live ad spend is separate from the fee.',
  },
  {
    q: 'How do I pay?',
    a: 'One single payment, by bank transfer, UPI or card. There is no EMI or instalment option.',
  },
  {
    q: 'When does the next batch start?',
    a: 'Message us on WhatsApp for the next start date and session times. Seats in each batch are limited.',
  },
  {
    q: 'Do I get a certificate?',
    a: 'A Certificate of Completion from Tisvia Marketing Academy, once you complete the program.',
  },
  {
    q: 'Are results guaranteed?',
    a: 'No. You get mentoring, practice and feedback. Campaign performance, income and clients depend on your own execution.',
  },
];

/** Enrolment terms. Morning and evening batches exist but are not published yet. */
export const ENROLMENT = {
  pay: 'One single payment by bank transfer, UPI or card. No EMI or instalments.',
  fee: '₹9,999',
  feeUnit: 'per person',
  feeAmount: '9999',
  currency: 'INR',
  /**
   * Year-end offer. The fee counts down from `regular` and shows "50% off"
   * only while the offer runs: set `ends` (YYYY-MM-DD) and `endsLabel`. With no
   * end date it shows on previews only. After the end date, set fee to the
   * regular price, since a permanent "50% off" is not a real discount.
   */
  offer: { regular: '₹19,999', label: '50% off', note: 'Christmas and year-end offer', ends: '2026-12-31', endsLabel: '31 December 2026' },
} as const;

/** Founder and mentor figures, owner's own wording (17 Dec 2026). Shared by both sites. */
export const MENTOR_STATS = [
  { n: '4+', s: 'Years on live Meta ad accounts, across currencies and regions' },
  { n: '50+', s: 'Clients, from small businesses to global brands' },
  { n: '₹10 Cr+', s: 'Ad spend by his team, under his supervision' },
  { n: '100+', s: 'Mentees: business owners, marketers and beginners' },
] as const;

/**
 * Message screenshots supplied by the client.
 * The phone number visible in the class-group screenshot is blurred in the
 * cropped file; do not re-crop from the originals without redacting it again.
 */
export const TESTIMONIALS = [
  {
    src: '/t/t1',
    w: 620,
    h: 672,
    alt: 'LinkedIn message from a performance marketing student: "I am one of your performance marketing student from HACA, your classes are interesting and happy to to learn from you."',
    // This student studied with the mentor at HACA, another institute, not
    // at Tisvia Marketing Academy. The caption has to say so.
    cap: 'A student from the mentor’s Meta ads classes at HACA Marketing School, on LinkedIn.',
  },
  {
    src: '/t/t2',
    w: 620,
    h: 954,
    alt: 'WhatsApp class group showing a session reminder and a student replying "It was great session. Great insights."',
    cap: 'Inside a live class group.',
  },
  {
    src: '/t/t3',
    w: 342,
    h: 605,
    // A student's chat (owner, Dec 2026), not an agency client. Academy only.
    alt: 'WhatsApp chat with a student who used a creative the mentor suggested, reporting cost per result falling from ₹23 to ₹7 and 74 enquiries from ₹550 spent.',
    cap: 'A student, after trying a creative the mentor suggested.',
  },
] as const;

/**
 * Mentee testimonials. The owner confirmed (16 Dec 2026) that every mentee
 * consented to these words. Published only once `who` holds the name the
 * owner gives; previews show the number so names can be matched.
 */
export const MENTEE_QUOTES: { n: number; quote: string; who: string; role: string }[] = [
  { n: 6, quote: 'I started with zero Ads Manager experience. By day ten I had launched my own live campaign.', who: 'Joshua Vijayan', role: 'Newcomer' },
  { n: 7, quote: 'As a business owner, I finally know what my agency should be doing, and what to ask them.', who: 'Anees Fithan', role: 'Business owner' },
  { n: 8, quote: 'The sessions on Andromeda and GEM changed how I plan creatives. Nobody else was teaching this.', who: 'Sandra', role: 'Marketer' },
  { n: 9, quote: 'Connecting Claude to my Meta ad account changed how I do audits and reports.', who: 'Shabin', role: 'Marketer' },
  { n: 10, quote: 'One creative change from my mentor took my cost per result from ₹23 to ₹7.', who: 'Afrin Sulthana', role: 'Mentee' },
  { n: 11, quote: 'Live sessions, feedback on my own campaigns, and a mentor who actually runs ads every day.', who: 'Rida', role: 'Career switcher' },
];
