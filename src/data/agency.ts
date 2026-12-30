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

/** Same figures as the founder and mentor cards (owner, 17 Dec 2026). */
export const STATS = [
  { n: '4+', s: 'Years on live Meta ad accounts', i: 'time' },
  { n: '50+', s: 'Brands, from local to global', i: 'brands' },
  { n: '₹10 Cr+', s: 'Ad spend run by our team', i: 'spend' },
  { n: 'Global', s: 'Brands in India and abroad', i: 'globe' },
] as const;

/**
 * The offer (owner, 16 Dec 2026). One plan: full Meta ads management for
 * ₹25,000 a month, with two people assigned to every client. The ads manager
 * works in working hours (the owner asked that "24/7" never be said).
 * Posters and videos are not part of it. The comparison figure (one in-house
 * professional performance marketer with 4+ years' experience costs ₹35,000 or more a month) is the owner's.
 */
export const OFFER = {
  price: '₹25,000',
  priceAmount: '25000',
  per: 'a month',
  hire: '₹35,000+',
  /** What agencies typically charge for the same service (owner, 16 Dec 2026). The price counts down from it. */
  agency: '₹45,000+',
} as const;

export const ROLES = [
  {
    k: 'manager',
    t: 'Dedicated Meta ads manager',
    lines: ['Sets up your campaigns end to end.', 'Publishes and manages them, focused on ROAS and ROI.', 'Reports results and shares what they mean.'],
  },
  {
    k: 'creative',
    t: 'Creative strategist',
    lines: ['Tells you which creatives to make next.', 'Picks the hooks and angles worth testing.', 'Reads the data, so every ad has a reason.'],
  },
] as const;

/** Fine print, consistent with the terms page. */
export const FINE = [
  'Ad spend is paid by you, directly to Meta.',
  'Posters and videos are not included.',
  "Stop any time with 15 days' notice.",
] as const;

/** From first message to live campaigns (owner, 16 Dec 2026). */
export const JOURNEY = [
  { t: 'Enquire', d: 'WhatsApp us or fill in the form.' },
  { t: 'Discovery call', d: 'We meet and get to know your business.' },
  { t: 'Deep dive', d: 'Your goals, and where Meta ads are hurting today.' },
  { t: 'Proposal', d: 'A clear plan, scope and fee, in writing.' },
  { t: 'Confirm', d: 'You say yes. Your two experts are assigned.' },
  { t: 'Go live', d: 'Campaigns launch and the work begins.' },
] as const;

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'What does ₹25,000 a month include?',
    a: 'Full Meta ads management with two people on your account: a dedicated ads manager for setup, publishing, reporting and insights, and a creative strategist who tells you which creatives to make.',
  },
  {
    q: 'What is the ₹1,999 audit?',
    a: 'A one-to-one Google Meet consultation, a report with an action plan for your Meta ads, and up to 90 days of support. You can book it even if an agency or freelancer runs your ads today.',
  },
  {
    q: 'Do you make the posters and videos?',
    a: 'No. The creative strategist tells you what to make and why. Production is separate.',
  },
  {
    q: 'Who pays for the ads?',
    a: 'You do, directly to Meta. Ad spend is separate from our fee.',
  },
  {
    q: 'Do you guarantee results?',
    a: 'No one honest can. Results depend on your offer, market and follow-up too. We commit to the work and report the numbers.',
  },
  {
    q: 'Can we see your client list?',
    a: 'Some of them scroll across this page. On the discovery call we walk you through the full list and the work behind it.',
  },
  {
    q: 'Is there a lock-in?',
    a: "No. Stop any time with 15 days' written notice, and we refund what you paid for days after the notice ends. The fee is paid in advance each month.",
  },
];

/**
 * Money bands, shared by the entry quiz and the enquiry form so a visitor
 * sees the same ranges everywhere (owner, 17 Dec 2026: fees start at
 * ₹10,000; ad budgets in steps of ₹10,000 up to ₹50,000, then ₹1 lakh+).
 */
export const AD_BUDGETS = ['Under ₹10,000', '₹10,000 to ₹20,000', '₹20,000 to ₹30,000', '₹30,000 to ₹50,000', '₹50,000 to ₹1 lakh', '₹1 lakh+'] as const;
/** What an agency or freelancer charges today to manage the ads. */
export const MGMT_FEES = ['₹10,000 to ₹25,000', '₹25,000 to ₹45,000', '₹45,000 to ₹75,000', '₹75,000 to ₹1 lakh', '₹1 lakh+'] as const;

export const ENQUIRY_FIELDS = [
  { name: 'name', label: 'Your name', type: 'text', required: true, autocomplete: 'name' },
  { name: 'biz', label: 'Business and what you sell', type: 'text', required: true, placeholder: 'e.g. Interior design studio, Kochi', autocomplete: 'organization' },
  {
    name: 'goal',
    label: 'Main goal',
    type: 'choice',
    required: true,
    options: ['More leads', 'More online sales', 'More WhatsApp enquiries', 'Fix my current ads', 'Not sure yet'],
  },
  {
    name: 'budget',
    label: 'Monthly ad budget',
    type: 'select',
    required: true,
    options: [...AD_BUDGETS, 'Not decided yet'],
  },
  {
    name: 'now',
    label: 'Ads management fee',
    type: 'select',
    options: ['Not running ads yet', 'We run them ourselves', ...MGMT_FEES],
  },
  { name: 'msg', label: 'Anything else', type: 'textarea', placeholder: 'Your website, current results, what you have tried…' },
] as const;

/**
 * Case studies, read straight off Meta Ads Manager screenshots the owner sent
 * (16 Dec 2026). Only figures visible in the screenshots are used. Each case
 * lists the campaigns behind it (the owner asked for the campaign types to be
 * shown: broad, retargeting, product combos, WhatsApp).
 * Clients stay anonymous (owner's decision, 16 Dec 2026): describe each by
 * sector only on the case cards and never in the screenshots. Named
 * testimonials (owner's choice, 16 Dec 2026) are the only place names appear.
 * The first five show on the page; the rest open in the "more results" view
 * (owner, 28 Dec 2026), so the page never gets longer.
 */
export const CASES = [
  {
    sector: 'Hair and skincare brand',
    big: '1,014',
    unit: 'online sales',
    line: 'From one broad campaign, at ₹93.67 a sale.',
    runs: [
      { t: 'Broad, Kerala', r: '1,014 sales in 3 months' },
      { t: 'Retargeting', r: '198 sales at 4.7x ROAS' },
      { t: 'Awareness, max reach', r: '2.3M people at ₹3.84 per 1,000' },
    ],
    img: { src: '/r/r1', w: 900, h: 402, alt: 'Meta Ads Manager performance overview: 1,014 website purchases at ₹93.67 per purchase, ₹94,982.12 spent between 2 June and 29 August 2026.' },
  },
  {
    sector: 'Car care accessories',
    big: '9.0x',
    unit: 'return on ad spend',
    line: 'Six product and combo campaigns, every one above 3.8x.',
    runs: [
      { t: '5-in-1 combo', r: '99 sales at 9.0x ROAS' },
      { t: '4-in-1 combo', r: '123 sales at 7.6x ROAS' },
      { t: 'Single products', r: '3.8x to 4.8x ROAS' },
    ],
    img: { src: '/r/r2', w: 900, h: 318, alt: 'Meta Ads Manager results: 99 website purchases at ₹60.25 each, ₹5,964.74 spent, purchase ROAS 9.00, 77,030 people reached.' },
  },
  {
    sector: 'Home and kitchen products',
    big: '4.46x',
    unit: 'return on ad spend',
    line: '105 sales in 30 days from one hero product.',
    runs: [
      { t: 'Sales, scaling', r: '105 sales on ₹11,859' },
      { t: 'WhatsApp enquiries', r: '44 chats at ₹4.66 each' },
      { t: 'Traffic to product page', r: '4,180 visits at ₹0.46' },
    ],
    img: { src: '/r/r3', w: 900, h: 661, alt: 'Meta Ads Manager performance overview: 105 website purchases, ₹11,858.97 spent, purchase ROAS 4.46, between 2 September and 1 October 2026.' },
  },
  {
    sector: 'F1 simulator gaming hub, Kochi',
    big: '500',
    unit: 'WhatsApp enquiries',
    line: 'Racing fans starting real chats, at ₹11.88 each.',
    runs: [
      { t: 'Click to WhatsApp', r: '500 chats on ₹5,939' },
      { t: 'Interest based, Kochi', r: '87,981 local people reached' },
    ],
    img: { src: '/r/r4', w: 900, h: 274, alt: 'Meta Ads Manager results: 500 messaging conversations started at ₹11.88 each, ₹5,939.25 spent, 87,981 people reached.' },
  },
  {
    sector: 'Event company',
    big: '4,053',
    unit: 'chat enquiries',
    line: 'From one campaign, at ₹77.17 a chat.',
    runs: [
      { t: 'Click to message', r: '4,053 chats on ₹312,757' },
      { t: 'Always on, 14 months', r: '429,106 people reached' },
    ],
    img: { src: '/r/r5', w: 900, h: 399, alt: 'Meta Ads Manager performance overview: 4,053 messaging conversations started at ₹77.17 each, ₹312,757.09 spent between 15 January 2024 and 14 April 2025.' },
  },
  {
    sector: 'Event company',
    big: '3,295',
    unit: 'WhatsApp enquiries',
    line: 'A steady flow of enquiries, at ₹89.13 a chat.',
    runs: [
      { t: 'Click to WhatsApp', r: '3,295 chats on ₹293,686' },
      { t: 'Carousels and reels', r: '352,649 people reached' },
    ],
    img: { src: '/r/r6', w: 900, h: 399, alt: 'Meta Ads Manager performance overview: 3,295 messaging conversations started at ₹89.13 each, ₹293,685.84 spent between 16 May 2025 and 27 December 2026.' },
  },
  {
    sector: 'Ticketed music event, Kerala',
    big: '1.27M',
    unit: 'people reached',
    line: 'In three weeks, at ₹15.52 per 1,000 people.',
    runs: [
      { t: 'Awareness, high frequency', r: '1.27M people on ₹19,753' },
      { t: 'Average views per person', r: '3.1 times' },
    ],
    img: { src: '/r/r8', w: 900, h: 399, alt: 'Meta Ads Manager performance overview: 1,272,804 people reached at ₹15.52 per 1,000, ₹19,753.00 spent between 6 and 27 December 2026.' },
  },
  {
    sector: 'Ticketed music event, Kerala',
    big: '1,943',
    unit: 'booking page visits',
    line: 'In two days, at ₹2.77 a visit.',
    runs: [
      { t: 'Local, ages 18 to 45', r: '1,943 visits at ₹2.77' },
      { t: 'Retargeting', r: '1,458 visits at ₹2.62' },
    ],
    img: { src: '/r/r9', w: 900, h: 399, alt: 'Meta Ads Manager performance overview: 1,943 landing page views at ₹2.77 each, ₹5,376.52 spent on 22 and 23 December 2026.' },
  },
  {
    sector: 'Event company',
    big: '1.3M',
    unit: 'people reached',
    line: 'In seven weeks, at ₹2.90 per 1,000 people.',
    runs: [
      { t: 'Awareness, max reach', r: '1.3M people on ₹3,767' },
      { t: 'Second awareness campaign', r: '764,916 people on ₹2,591' },
    ],
    img: { src: '/r/r7', w: 900, h: 379, alt: 'Meta Ads Manager performance overview: 1,300,323 people reached at ₹2.90 per 1,000, ₹3,767.32 spent between 17 January and 4 March 2024.' },
  },
  {
    sector: 'Business automation company, UAE',
    big: '80',
    unit: 'WhatsApp enquiries',
    line: 'From UAE businesses, at AED 26.97 a chat.',
    runs: [
      { t: 'Click to WhatsApp', r: '80 chats on AED 2,158' },
      { t: 'Clinics, FMCG, real estate', r: '19,541 people reached' },
    ],
    img: { src: '/r/r10', w: 900, h: 399, alt: 'Meta Ads Manager performance overview: 80 messaging conversations started at AED 26.97 each, AED 2,157.99 spent between 5 September and 27 December 2026.' },
  },
] as const;

/**
 * The ₹1,999 Meta ad account audit and growth consultation (owner, 16 Dec
 * 2026). Agency site only: the academy stays on the mentorship program.
 * For businesses that do not need monthly management, and the natural step
 * before it. Bookable even when an agency, freelancer or in-house marketer
 * runs the ads today. The bonus PDFs are a surprise at the end of the call,
 * so the page only hints at them.
 */
export const AUDIT = {
  price: '₹1,999',
  priceAmount: '1999',
  /** What agencies typically charge for an audit (owner's figure, 17 Dec 2026).
   *  The price counts down from it. A market comparison, not a former price. */
  typical: '₹4,999+',
  core: [
    'A one-to-one growth consultation on Google Meet',
    'A report with an action plan: what is failing, where your funnel leaks, the campaign structure and budget to run, and how to track ROAS and ROI',
    'Up to 90 days of support after the call',
  ],
  extras: ['A campaign drafted for you, if you want one', 'And a little surprise at the end of the call'],
  note: 'Book it even if an agency, a freelancer or your own marketer runs your ads today.',
  msg: "Hi Tisvia, I'd like to book the ₹1,999 Meta ad account audit and growth consultation.",
} as const;

/**
 * A client's own review, sent on WhatsApp right after their audit and growth
 * consultation (owner, 30 Dec 2026). Word for word: do not edit the quote.
 * The website and ad spend come from the owner (30 Dec 2026); the spend is
 * the client's own budget, not a result of the audit. The chat image is
 * cropped so the client's phone number and photo are not in it: never
 * re-crop it from the original with the top bar showing.
 */
export const AUDIT_REVIEW = {
  quote: 'Thank you for the wonderful session. The audit and consultation were very informative and helpful. I learned a lot about how to analyse my ads, identify mistakes, and improve targeting to get better results. Definitely, I would recommend this session to other business owners. It was worth the time.',
  who: 'Raoof',
  brand: 'FOSA, online jewellery store',
  site: { href: 'https://fosaofficial.com', label: 'fosaofficial.com' },
  spend: 'Ad spend up to ₹2 lakh a month',
  img: { src: '/t/t4', w: 1000, h: 597, alt: 'WhatsApp chat after a 3-hour session: asked how the audit and consultation was, the client replies with the review quoted here.' },
  cap: 'The real chat, after the session.',
} as const;

/**
 * Client testimonials. The owner confirmed (16 Dec 2026) that every client
 * consented to these words. A quote is published only once `who` holds the
 * name the owner gives for it; until then it shows on previews only, marked
 * with its number so the owner can match names to quotes.
 */
export const CLIENT_QUOTES: { n: number; quote: string; who: string; role: string }[] = [
  { n: 1, quote: 'Over a thousand online sales from one broad campaign in three months. They knew when to scale and when to switch an ad off.', who: 'Badusha', role: 'Owner, Henzo Care' },
  { n: 2, quote: 'Our 5-in-1 combo returned 9x on ad spend, and every product campaign made back far more than it cost.', who: 'Althaf', role: 'Owner, Topper Car Care' },
  { n: 3, quote: '105 sales in 30 days from one product. The WhatsApp campaign brought us chats for under ₹5 each.', who: 'Ashique', role: 'Owner, Woodova' },
  { n: 4, quote: 'Five hundred people messaged us on WhatsApp about racing on our F1 simulators, at under ₹12 a chat.', who: 'Kiran', role: 'Owner, Race Grid Kochi' },
  { n: 5, quote: 'Having an ads manager and a creative strategist on our account meant we always knew what to make next.', who: 'Sahal', role: 'Owner, Solinify' },
  { n: 6, quote: 'The leads we get now are people who really want the treatment, and we get them without overspending.', who: 'Zayd', role: 'Owner, Hairloom' },
];

/**
 * Brands the founder and team have worked with, names exactly as the owner
 * gave them (17 Dec 2026). Some are agency clients, some are companies the
 * founder worked at as an employee, so the band never calls them all
 * clients (owner, 17 Dec 2026). Shown as text wordmarks in a scrolling band; no logos.
 * The case studies stay sector-only.
 */
export const CLIENTS = [
  'Venu Events', 'Henzo Care', 'Race Grid Kochi', 'Topper Car Care', 'Hair Loom',
  'Mayhem Entertainments', 'Headz Hair Fixing', 'Hopefy', 'Woodova', 'Solinify',
  'Feel The Foam', 'Quantec AI', 'Home Deals Canada', 'Elanza Unisex Salon', 'Kaps Luxe & Kaps Cars',
  'Veloura Skin & Hair Clinic', 'Dermis Aesthetics', 'Acadex Academy', 'Hyson Tata', 'Encreators',
] as const;
