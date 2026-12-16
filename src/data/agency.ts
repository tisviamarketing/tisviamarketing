/**
 * Agency page content (tisviamarketing.in).
 *
 * Audience: business owners deciding whether to hand their ads to someone.
 * Every fact here is taken from what already exists on the sites, the terms
 * and the client screenshots. Anything the owner still has to supply is a
 * placeholder in the page (see Placeholder.astro) and never reaches production.
 *
 * Facts that come from the policies and must stay consistent with them:
 *  - ad spend is paid by the client to the platform, separate from our fee,
 *  - scope, deliverables, fees and timelines are agreed in writing first,
 *  - a retainer ends with 15 days' written notice,
 *  - no result is guaranteed; past results are not a promise.
 */

/** Same figures as the academy mentor block. Owner to reconfirm. */
export const STATS = [
  { n: '4+', s: 'years running live ad accounts' },
  { n: '100+', s: 'clients worked with' },
  { n: '₹10 Cr', s: 'ad spend managed, up to' },
] as const;

/** One verified client result: the WhatsApp screenshot in public/t/t3. */
export const CASE = {
  before: '₹23',
  after: '₹7',
  metric: 'Cost per result',
  leads: '74',
  spend: '₹550',
  src: '/t/t3',
  w: 342,
  h: 605,
  alt: 'WhatsApp message from a client reporting cost per result falling from ₹23 to ₹7 and 74 enquiries from ₹550 spent.',
} as const;

/** Problems a business owner recognises. Copy, not claims. */
export const PAINS = [
  {
    t: 'Spending on ads, unsure what comes back',
    d: 'Money goes out every month and nobody can say what a lead or a sale actually costs.',
  },
  {
    t: 'Boosted posts that bring likes, not customers',
    d: 'Reach and followers look busy. The phone and the WhatsApp inbox stay quiet.',
  },
  {
    t: 'Leads, but the wrong ones',
    d: 'Enquiries arrive that never buy, and your team spends the day chasing them.',
  },
  {
    t: 'No time to learn Ads Manager',
    d: 'You run the business. Campaigns, tracking and testing need someone on them every week.',
  },
] as const;

/**
 * What we do. Meta only: the owner asked for Google Ads to be removed
 * (16 Dec 2026) and replaced with the audit and growth consultation, which
 * leads the list as the low-commitment way in.
 */
export const SERVICES = [
  {
    k: 'audit',
    t: 'Meta ads audit and growth consultation',
    s: 'Start here',
    d: 'A review of your ad account — structure, tracking, audiences, creative and spend — and a clear, prioritised plan to grow. Run it yourself, or have us run it.',
  },
  {
    k: 'meta',
    t: 'Meta ads management',
    s: 'Facebook and Instagram',
    d: 'Campaigns built around one goal — leads, messages or sales — with audiences, creative and budgets tested and moved to what works.',
  },
  {
    k: 'leads',
    t: 'Lead generation and WhatsApp',
    s: 'Enquiries, not impressions',
    d: 'Lead forms and click-to-WhatsApp campaigns that put real enquiries in front of your sales team.',
  },
  {
    k: 'sales',
    t: 'Sales and e-commerce',
    s: 'Return on ad spend',
    d: 'Sales campaigns for online stores, judged on cost per sale and return on ad spend, not clicks.',
  },
  {
    k: 'tracking',
    t: 'Tracking and measurement',
    s: 'Pixel, Conversions API, analytics',
    d: 'Set up so every lead and sale is counted, and the ad platforms learn from the right signal.',
  },
  {
    k: 'creative',
    t: 'Creative and copy direction',
    s: 'Ads people stop for',
    d: 'Hooks, angles and ad copy briefed and tested, so spend goes behind the creative that converts.',
  },
] as const;

/** How an engagement runs. Step 2 is the written agreement from the terms. */
export const PROCESS = [
  {
    t: 'Talk',
    d: 'Tell us what you sell, who buys it, what you spend today and what a good month looks like.',
  },
  {
    t: 'Plan in writing',
    d: 'We look at your accounts and tracking, then agree scope, deliverables, fees and timelines in writing before any work starts.',
  },
  {
    t: 'Set up and launch',
    d: 'Tracking first, so results can be measured. Then campaigns, audiences and creative go live.',
  },
  {
    t: 'Optimise and report',
    d: 'We cut what does not work, scale what does, and report on cost per lead, cost per sale and return on ad spend.',
  },
] as const;

/** Terms of engagement, straight from the policies. */
export const TERMS = [
  { t: 'Monthly retainers or one-off projects', d: 'Ongoing management, or a defined piece of work.' },
  { t: 'Ad spend stays yours', d: 'You pay Meta directly. It is separate from our fee.' },
  { t: 'No long lock-in', d: "End a retainer with 15 days' written notice." },
  { t: 'Your data, your accounts', d: 'Lead data belongs to you. Access is handed back when we finish.' },
] as const;

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Do you guarantee results?',
    a: 'No. Nobody honest can. Performance depends on your offer, pricing, market, competition and sales follow-up as well as the ads. What we commit to is the work: planning, running, testing and reporting on the numbers that matter.',
  },
  {
    q: 'Who pays for the advertising?',
    a: 'You do, directly to Meta. Ad spend is separate from our fee and never passes through us unless we have agreed otherwise in writing.',
  },
  {
    q: 'Which platforms do you work on?',
    a: 'Meta — Facebook and Instagram ads, including click-to-WhatsApp campaigns. It is all we do, so it is what we are best at.',
  },
  {
    q: 'What is the audit and growth consultation?',
    a: 'A review of your Meta ad account — campaign structure, tracking, audiences, creative and spend — followed by a plan of what to fix and where to grow. You can run the plan yourself or hire us to run it. Message us on WhatsApp to book one.',
  },
  {
    q: 'Do you work with businesses outside Kerala?',
    a: 'Yes. We are based in Kerala and work with clients across India and abroad.',
  },
  {
    q: 'Is there a minimum contract?',
    a: "Every engagement is agreed in writing first. A monthly retainer can be ended by either side with 15 days' written notice.",
  },
  {
    q: 'Who owns the ad accounts and the leads?',
    a: 'You do. Lead data from your campaigns belongs to you, and our access to your accounts is handed back or removed when the engagement ends.',
  },
  {
    q: 'How do we start?',
    a: 'Send a message on WhatsApp or fill in the short form on this page. We talk through your business, then put scope, deliverables and fees in writing before anything begins.',
  },
];

export const ENQUIRY_FIELDS = [
  { name: 'name', label: 'Your name', type: 'text', required: true, autocomplete: 'name' },
  { name: 'biz', label: 'Business and what you sell', type: 'text', required: true, placeholder: 'e.g. Interior design studio, Kochi', autocomplete: 'organization' },
  {
    name: 'goal',
    label: 'Main goal',
    type: 'choice',
    required: true,
    options: ['More leads', 'More online sales', 'More WhatsApp enquiries', 'An audit of my ads', 'Not sure yet'],
  },
  {
    name: 'budget',
    label: 'Monthly ad budget',
    type: 'select',
    required: true,
    options: ['Under ₹25,000', '₹25,000 – ₹1 lakh', '₹1 lakh – ₹5 lakh', 'Above ₹5 lakh', 'Not decided yet'],
  },
  {
    name: 'now',
    label: 'Running ads today?',
    type: 'select',
    options: ['No', 'Yes, ourselves', 'Yes, with an agency or freelancer'],
  },
  { name: 'msg', label: 'Anything else', type: 'textarea', placeholder: 'Your website, current results, what you have tried…' },
] as const;

/**
 * Client names. Shown, and matched to the results below, only once the owner
 * confirms the spelling and that each client may be named. Until then
 * production shows the sector instead, and previews show the names for review.
 */
export const NAMES_CONFIRMED = false;
export const CLIENTS = ['Henzocare', 'Race Grid Kochi', 'Woodova', 'Topper Car Care'] as const;

/**
 * Case studies, read straight off Meta Ads Manager screenshots the owner sent
 * (16 Dec 2026). Only figures visible in the screenshots are used. The
 * `client` match is inferred from the products and still needs confirming.
 */
export const CASES = [
  {
    client: 'Henzocare',
    sector: 'Hair and skincare brand',
    goal: 'Online sales',
    headline: '1,014 online sales in three months',
    stats: [
      { n: '1,014', s: 'website purchases' },
      { n: '₹93.67', s: 'cost per purchase' },
      { n: '₹94,982', s: 'ad spend' },
    ],
    period: '2 June – 29 August 2026, one Kerala campaign',
    note: "Meta's own benchmark put this cost per purchase 7.5% below similar advertisers.",
    img: { src: '/r/r1', w: 900, h: 402, alt: 'Meta Ads Manager performance overview: 1,014 website purchases at ₹93.67 per purchase, ₹94,982.12 spent between 2 June and 29 August 2026.' },
  },
  {
    client: 'Topper Car Care',
    sector: 'Car care accessories',
    goal: 'Online sales',
    headline: '9x return on ad spend',
    stats: [
      { n: '9.0x', s: 'purchase ROAS' },
      { n: '99', s: 'website purchases' },
      { n: '₹60.25', s: 'cost per purchase' },
    ],
    period: 'One product campaign, Kerala, from 3 September 2026',
    note: 'Five more product campaigns for the same brand returned between 3.8x and 7.6x.',
    img: { src: '/r/r2', w: 900, h: 318, alt: 'Meta Ads Manager results: 99 website purchases at ₹60.25 each, ₹5,964.74 spent, purchase ROAS 9.00, 77,030 people reached.' },
  },
  {
    client: 'Woodova',
    sector: 'Home and kitchen products',
    goal: 'Online sales',
    headline: '105 sales in 30 days at 4.46x ROAS',
    stats: [
      { n: '105', s: 'website purchases' },
      { n: '4.46x', s: 'purchase ROAS' },
      { n: '₹11,859', s: 'ad spend' },
    ],
    period: '2 September – 1 October 2026, one product',
    note: 'A WhatsApp enquiry campaign for the same product brought conversations at ₹4.66 each.',
    img: { src: '/r/r3', w: 900, h: 661, alt: 'Meta Ads Manager performance overview: 105 website purchases, ₹11,858.97 spent, purchase ROAS 4.46, between 2 September and 1 October 2026.' },
  },
  {
    client: 'Race Grid Kochi',
    sector: 'Local business, Kochi',
    goal: 'WhatsApp enquiries',
    headline: '500 WhatsApp enquiries at ₹11.88 each',
    stats: [
      { n: '500', s: 'WhatsApp conversations' },
      { n: '₹11.88', s: 'per conversation' },
      { n: '87,981', s: 'people reached' },
    ],
    period: 'One campaign targeting Kochi, ₹5,939 spent',
    note: 'Every result is a person who started a WhatsApp chat with the business.',
    img: { src: '/r/r4', w: 900, h: 274, alt: 'Meta Ads Manager results: 500 messaging conversations started at ₹11.88 each, ₹5,939.25 spent, 87,981 people reached.' },
  },
] as const;
