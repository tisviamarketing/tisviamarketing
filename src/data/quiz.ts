/**
 * The entry quiz on each site: a few tap-to-answer questions that end in a
 * WhatsApp message carrying the answers. Copy is short and plain; no em dashes.
 *
 * A step is either a question (`q`, `options`) or, for the academy, a persona
 * pick whose option `to` names the question list that follows.
 */
import { AD_BUDGETS, AUDIT, MGMT_FEES, OFFER } from './agency';

/**
 * `skip` drops later questions by id (no fee question for people who run
 * their own ads); `pitch` picks the agency's price card; `big` marks a
 * bigger account (ad budget from ₹20,000, or a fee from ₹25,000), which is
 * not offered the audit (owner, 18 Dec 2026: they should go for full
 * management).
 */
export interface Opt { t: string; emoji: string; to?: string; skip?: string[]; pitch?: string; big?: boolean }
export interface Q { id?: string; q: string; hint?: string; options: Opt[] }
export interface Ending { title: string; body: string; cta: string }
/** Agency only: a price card on the result, picked from what they pay today. */
export interface Pitch { k: string; big: string; unit: string; vs: string; t: string }

export interface QuizConfig {
  site: 'agency' | 'academy';
  hello: string;
  intro: string;
  start: string;
  /** Questions every visitor sees first. */
  steps: Q[];
  /** Questions per persona, keyed by the option's `to`; they replace the questions still to come. */
  paths?: Record<string, Q[]>;
  /** The result, keyed by persona, or else by the last answer's index (agency). */
  endings: Record<string, Ending>;
  /** First line of the WhatsApp message. */
  msg: string;
  /** One line under the WhatsApp button: why sending now is worth it. */
  nudge: string;
  /** Agency only: the reality-check card, keyed by the last answer's `pitch`. */
  pitch?: Record<string, Pitch>;
  /** Agency only: a smaller second way in. */
  alt?: { label: string; msg: string };
}

export const AGENCY_QUIZ: QuizConfig = {
  site: 'agency',
  hello: 'Quick check, business owner?',
  intro: 'A few quick taps. We will tell you what is holding your Meta ads back, or how to start right.',
  start: "Let's go",
  steps: [
    {
      q: 'What do you sell?',
      options: [
        { emoji: '🛒', t: 'Products online (e-commerce)' },
        { emoji: '📍', t: 'A local business or service' },
        { emoji: '📞', t: 'Something people enquire about first' },
      ],
    },
    {
      q: 'Who runs your Meta ads right now?',
      options: [
        { emoji: '🏢', t: 'An agency' },
        { emoji: '🧑‍💻', t: 'A freelancer or my own marketer' },
        { emoji: '🙋', t: 'I run them myself', skip: ['fee'], pitch: 'diy' },
        { emoji: '🌱', t: "I've never run ads yet", to: 'never', pitch: 'never' },
      ],
    },
    {
      id: 'budget',
      q: 'Your monthly Meta ad budget?',
      hint: 'What goes to Meta for ads each month, or what you plan to spend.',
      options: AD_BUDGETS.map((t, i) => ({ emoji: ['🌱', '💵', '💰', '📈', '🚀', '🏦'][i], t, big: i >= 2 })),
    },
    {
      id: 'fee',
      q: 'What do they charge to manage your ads?',
      hint: 'Their monthly fee, not the ad budget.',
      options: [
        ...MGMT_FEES.map((t, i) => ({ emoji: ['💸', '💰', '💳', '🏦', '👑'][i], t, pitch: ['0', '1', '2', '2', '2'][i], big: i >= 1 })),
        { emoji: '🙋', t: 'Nothing, I run them myself', pitch: 'diy' },
      ],
    },
    {
      q: 'Be honest. How are the results?',
      options: [
        { emoji: '🤷', t: 'Lots of leads, very few buyers' },
        { emoji: '📉', t: 'Results were good, now they are dropping' },
        { emoji: '🙈', t: 'I honestly cannot tell what is working' },
      ],
    },
  ],
  endings: {
    '0': { title: 'Sounds like a targeting and funnel problem.', body: 'Cheap leads that never buy usually mean the wrong audience or a leaky funnel. That is exactly what we fix first.', cta: 'Send on WhatsApp' },
    '1': { title: "Meta changed. Your setup didn't.", body: 'Since Andromeda, old campaign structures fade fast. We rebuild them around fresh creative and broad audiences.', cta: 'Send on WhatsApp' },
    never: { title: 'Start right. Skip the costly mistakes.', body: 'We set up your ad account, tracking and first campaigns properly, so your first rupee on Meta works for you.', cta: 'Send on WhatsApp' },
    '2': { title: "If you can't see it, you can't fix it.", body: 'We set up tracking that shows ROAS and ROI, then report in plain language every week.', cta: 'Send on WhatsApp' },
  },
  // owners who have never run ads get their own questions (owner, 18 Dec 2026)
  paths: {
    never: [
      { q: 'What should Meta ads bring you?', options: [
        { emoji: '🛒', t: 'Online sales' }, { emoji: '💬', t: 'WhatsApp enquiries and leads' }, { emoji: '🚶', t: 'More people at my shop or office' }, { emoji: '🤷', t: 'Not sure yet' } ] },
      { q: "What has held you back so far?", options: [
        { emoji: '🧭', t: 'Not sure where to start' }, { emoji: '💸', t: 'Scared of wasting money' }, { emoji: '⏳', t: 'No time to learn it' }, { emoji: '🤝', t: "Haven't found someone I trust" } ] },
      { id: 'budget', q: 'What could you spend on ads each month?', hint: 'To start with. Starting small is fine.',
        options: AD_BUDGETS.map((t, i) => ({ emoji: ['🌱', '💵', '💰', '📈', '🚀', '🏦'][i], t, big: i >= 2 })) },
    ],
  },
  msg: "Hi Tisvia, I just took the quiz on your website. Here are my answers:",
  nudge: 'Your answers go with the message, so the first chat is about your fix, not a sales pitch.',
  pitch: {
    '0': { k: 'What ₹25,000 gets you', big: OFFER.price, unit: OFFER.per, vs: 'Two specialists, not one person stretched thin', t: 'A dedicated Meta ads manager and a creative strategist, reporting ROAS and ROI.' },
    '1': { k: 'Reality check', big: OFFER.price, unit: OFFER.per, vs: `Agencies typically charge ${OFFER.agency}`, t: 'Two dedicated experts on your account, for one fee.' },
    '2': { k: 'Reality check', big: OFFER.price, unit: OFFER.per, vs: `Agencies typically charge ${OFFER.agency}`, t: 'Two dedicated experts on your account. Keep the difference for ad spend.' },
    never: { k: 'Start with experts', big: OFFER.price, unit: OFFER.per, vs: `One hire with 4+ years costs ${OFFER.hire}`, t: 'Your account, tracking and first campaigns set up properly from day one.' },
    diy: { k: 'Reality check', big: OFFER.price, unit: OFFER.per, vs: `One hire with 4+ years costs ${OFFER.hire}`, t: 'Two specialists for less: a Meta ads manager and a creative strategist.' },
  },
  alt: { label: `Not ready? Start with the ${AUDIT.price} audit`, msg: AUDIT.msg },
};

export const ACADEMY_QUIZ: QuizConfig = {
  site: 'academy',
  hello: 'Which one are you?',
  intro: 'Pick one. We have a question or two you will relate to.',
  start: '',
  steps: [
    {
      q: 'Which one are you?',
      options: [
        { emoji: '🧑‍💼', t: 'Business owner', to: 'owner' },
        { emoji: '📊', t: 'Marketer', to: 'marketer' },
        { emoji: '💻', t: 'Freelancer', to: 'freelancer' },
        { emoji: '🌱', t: 'New to marketing or switching careers', to: 'new' },
        { emoji: '🤷', t: "I don't know what Meta ads are yet", to: 'zero' },
      ],
    },
  ],
  paths: {
    owner: [
      { q: 'How much do you spend on Meta ads a month?', options: [
        { emoji: '🌱', t: 'Not running ads yet' }, { emoji: '💵', t: 'Under ₹10,000' }, { emoji: '💰', t: '₹10,000 to ₹30,000' }, { emoji: '📈', t: '₹30,000 to ₹1 lakh' }, { emoji: '🚀', t: '₹1 lakh+' } ] },
      { q: "Ever felt your agency's report looks great but sales don't?", options: [
        { emoji: '😤', t: 'All the time' }, { emoji: '🤔', t: 'Sometimes' }, { emoji: '🙋', t: 'I run my own ads' } ] },
      { q: 'What would you rather do?', options: [
        { emoji: '🚀', t: 'Run my own ads, properly' }, { emoji: '🔍', t: "Check my agency's work" }, { emoji: '✅', t: 'Both' } ] },
    ],
    marketer: [
      { q: 'Since Andromeda, what happened to your campaigns?', options: [
        { emoji: '📈', t: 'Costs went up' }, { emoji: '💥', t: 'Scaling broke them' }, { emoji: '😶', t: 'Not sure what changed' } ] },
      { q: 'Claude building your audits and reports. Interested?', options: [
        { emoji: '🙌', t: 'Yes please' }, { emoji: '👀', t: 'Curious' }, { emoji: '🛠️', t: 'Already trying it' } ] },
    ],
    freelancer: [
      { q: 'Biggest headache right now?', options: [
        { emoji: '⏱️', t: 'Clients want results yesterday' }, { emoji: '📉', t: 'Scaling without breaking things' }, { emoji: '🔎', t: 'Finding good clients' } ] },
      { q: 'Your next goal?', options: [
        { emoji: '💸', t: 'Charge more' }, { emoji: '🤝', t: 'Land more clients' }, { emoji: '🏆', t: 'Get better results' } ] },
    ],
    // people who do not know what Meta ads are yet (owner, 18 Dec 2026)
    zero: [
      { q: "Seen posts marked 'Sponsored' on Instagram or Facebook?", options: [
        { emoji: '👀', t: 'Yes, all the time' }, { emoji: '🤔', t: 'Maybe, never noticed' }, { emoji: '🙈', t: 'No idea what that is' } ] },
      { q: 'What would you like Meta ads to do for you?', options: [
        { emoji: '💼', t: 'Help me get a job' }, { emoji: '🛍️', t: 'Grow my business or idea' }, { emoji: '🧳', t: 'Earn as a freelancer' }, { emoji: '✨', t: 'Just understand how it works' } ] },
    ],
    new: [
      { q: 'Where are you right now?', options: [
        { emoji: '🎓', t: 'Student or fresher' }, { emoji: '🔄', t: 'Switching from another job' }, { emoji: '✨', t: 'Just curious about ads' } ] },
      { q: 'What do you want from Meta ads?', options: [
        { emoji: '💼', t: 'A job' }, { emoji: '🧳', t: 'Freelance clients' }, { emoji: '🛍️', t: 'My own brand' } ] },
    ],
  },
  endings: {
    owner: { title: 'Stop paying for ads you cannot read.', body: `Agencies typically charge ${OFFER.agency} a month. In 10 live days you learn to run and audit your own Meta ads, for a one-time fee.`, cta: 'Ask about the next batch on WhatsApp' },
    marketer: { title: "Be the marketer who knows Meta's new rules.", body: 'Andromeda, GEM, Lattice and Claude with Meta, live on screen. The skills brands pay more for.', cta: 'Ask about the next batch on WhatsApp' },
    freelancer: { title: 'Better results. Better clients. Higher fees.', body: 'Learn the setup, scaling and audits that clients pay well for, from someone running ads every day.', cta: 'Ask about the next batch on WhatsApp' },
    new: { title: 'Start with a skill every business pays for.', body: 'Meta ads is a high-income skill. Go from zero to running real campaigns in 10 live days.', cta: 'Ask about the next batch on WhatsApp' },
    zero: { title: 'Perfect. That is exactly where we start.', body: "Those 'Sponsored' posts are Meta ads. In 10 live days you go from what they are to running your own, step by step.", cta: 'Ask about the next batch on WhatsApp' },
    switcher: { title: 'Switch into a skill every business needs.', body: 'Meta ads is a skill companies pay well for. Go from zero to running real campaigns in 10 live days.', cta: 'Ask about the next batch on WhatsApp' },
  },
  msg: "Hi, I just took the quiz on the academy website. I'm interested in the 10-day live Meta ads mentorship program.",
  nudge: 'Your answers go with the message, so we can suggest the right batch for you.',
};
