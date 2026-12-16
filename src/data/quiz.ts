/**
 * The entry quiz on each site: a few tap-to-answer questions that end in a
 * WhatsApp message carrying the answers. Copy is short and plain; no em dashes.
 *
 * A step is either a question (`q`, `options`) or, for the academy, a persona
 * pick whose option `to` names the question list that follows.
 */
export interface Opt { t: string; emoji: string; to?: string }
export interface Q { q: string; hint?: string; options: Opt[] }
export interface Ending { title: string; body: string; cta: string }

export interface QuizConfig {
  site: 'agency' | 'academy';
  hello: string;
  intro: string;
  start: string;
  /** Questions every visitor sees first. */
  steps: Q[];
  /** Academy only: questions per persona, keyed by the option's `to`. */
  paths?: Record<string, Q[]>;
  /** The result, keyed by persona (academy) or by the last answer's index (agency). */
  endings: Record<string, Ending>;
  /** First line of the WhatsApp message. */
  msg: string;
}

export const AGENCY_QUIZ: QuizConfig = {
  site: 'agency',
  hello: 'Quick check, business owner?',
  intro: 'Four taps. We will tell you what is probably going on with your Meta ads.',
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
        { emoji: '🙋', t: 'Me, or nobody yet' },
      ],
    },
    {
      q: 'What do you pay for ads and management each month?',
      options: [
        { emoji: '💸', t: 'Under ₹25,000' },
        { emoji: '💰', t: '₹25,000 to ₹1 lakh' },
        { emoji: '🏦', t: 'More than ₹1 lakh' },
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
    '0': { title: 'Sounds like a targeting and funnel problem.', body: 'Cheap leads that never buy usually mean the wrong audience or a leaky funnel. That is exactly what our audit finds.', cta: 'Book the ₹1,999 audit on WhatsApp' },
    '1': { title: "Meta changed. Your setup didn't.", body: 'Since Andromeda, old campaign structures fade fast. We rebuild them around fresh creative and broad audiences.', cta: 'Talk to us on WhatsApp' },
    '2': { title: "If you can't see it, you can't fix it.", body: 'We set up tracking that shows ROAS and ROI, then report in plain language every week.', cta: 'Talk to us on WhatsApp' },
  },
  msg: "Hi Tisvia, I just took the quiz on your website.",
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
      ],
    },
  ],
  paths: {
    owner: [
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
    new: [
      { q: 'Where are you right now?', options: [
        { emoji: '🎓', t: 'Student or fresher' }, { emoji: '🔄', t: 'Switching from another job' }, { emoji: '✨', t: 'Just curious about ads' } ] },
      { q: 'What do you want from Meta ads?', options: [
        { emoji: '💼', t: 'A job' }, { emoji: '🧳', t: 'Freelance clients' }, { emoji: '🛍️', t: 'My own brand' } ] },
    ],
  },
  endings: {
    owner: { title: 'You should not depend on anyone to read your own ads.', body: 'In 10 live days you learn to run, read and audit your own Meta ads, on a real account.', cta: 'Ask about the next batch on WhatsApp' },
    marketer: { title: "Meta's AI changed the rules. Let's catch you up.", body: 'Andromeda, GEM, Lattice and Claude with Meta, live on screen, from someone running ads every day.', cta: 'Ask about the next batch on WhatsApp' },
    freelancer: { title: 'Better results means better clients.', body: 'Learn the setup, scaling and audits that let you charge what you are worth.', cta: 'Ask about the next batch on WhatsApp' },
    new: { title: 'Everyone starts somewhere. Start with real ads.', body: 'From the basics to live campaigns, plus the career options open to you after.', cta: 'Ask about the next batch on WhatsApp' },
  },
  msg: "Hi, I just took the quiz on the academy website. I'm interested in the 10-day live Meta ads mentorship program.",
};
