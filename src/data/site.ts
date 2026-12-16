/**
 * Single source of truth for contact details, links and build flags.
 *
 * `whatsapp` is digits only, country code first, no "+" and no spaces.
 */
export const CONTACT = {
  whatsapp: '918891365571',
  email: 'tisviamarketing@gmail.com',
  instagram: 'https://www.instagram.com/tisviamarketing/',
  linkedin: 'https://www.linkedin.com/in/tisminmanoj/',
  location: 'Kerala, India',
  /** The agency's Google Business Profile, as shared by the owner. */
  gbp: 'https://share.google/NZ4V6SyCsB03i59zs',
} as const;

export const SITES = {
  agency: 'https://tisviamarketing.in',
  academy: 'https://academy.tisviamarketing.in',
} as const;

/**
 * Builds a wa.me link with a prefilled message.
 *
 * The message is sent exactly as written: no tracking tag is added to it
 * (the owner asked for that). Label the link with data-cta instead, which
 * analytics reads to name the button.
 */
export function wa(message: string): string {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

/**
 * Placeholders show on `npm run dev` and on Vercel preview deployments, so the
 * owner can see where real content is still missing. They are never built
 * into production: VERCEL_ENV is "production" only on the live deployment.
 * Set SHOW_PLACEHOLDERS=1 to force them on in a local `npm run build`.
 */
const vercelEnv = process.env.VERCEL_ENV;
export const SHOW_PLACEHOLDERS: boolean =
  import.meta.env.DEV ||
  vercelEnv === 'preview' ||
  vercelEnv === 'development' ||
  process.env.SHOW_PLACEHOLDERS === '1';

/**
 * Tracking IDs come from Vercel environment variables, never from the repo.
 * With neither set, no tag, no cookie and no consent banner is shipped, and
 * the privacy policies keep saying so.
 */
// Anything that is not a well-formed ID is dropped, because it is written
// straight into an inline script.
const pick = (v: string | undefined, shape: RegExp) => {
  const s = (v ?? '').trim();
  return shape.test(s) ? s : '';
};
export const ANALYTICS = {
  ga4: pick(process.env.PUBLIC_GA4_ID, /^G-[A-Z0-9]{4,16}$/),
  pixel: pick(process.env.PUBLIC_META_PIXEL_ID, /^\d{8,20}$/),
};
export const TRACKING_ON = Boolean(ANALYTICS.ga4 || ANALYTICS.pixel);

/**
 * The founder's podcast with HACA on YouTube. Paste the video id (the part
 * after v= or youtu.be/) when the owner sends the link; until then the
 * section shows on previews only. The player loads from YouTube only when
 * someone presses play.
 */
/**
 * start: seconds into the video where playback begins (the part where Tismin,
 * on the left of the frame, speaks). 0 plays from the beginning.
 */
export const PODCAST = { id: 'VM0BM-9alHQ', start: 0, title: 'Tismin Manoj on the HACA podcast' };

/** The founder's Instagram reels, played in place only when someone presses play. */
export const REELS = ['DWOf3rxkQ-D', 'DWBULxuEZii'] as const;

/** One line of founder credibility, shown near the top of both sites. */
export const FOUNDER = {
  name: 'Tismin Manoj',
  facts: ['4+ years on live Meta ad accounts', 'Guest lecturer and Meta ads mentor, HACA Marketing School'],
  /** In the founder's own words (owner brief, 16 Dec 2026). */
  story: [
    'Marketing is about one thing: return. ROI and ROAS.',
    'I do not chase reach, impressions or awareness. Traffic that never buys is a cost, not a result.',
    'I want the right people clicking your ad, with a proper strategy behind it, and turning into sales.',
    'Conversion is what I focus on. Every campaign we run is judged by it.',
  ],
} as const;
