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
 * `ref` names the button that sent the visitor ("agency-hero", "academy-fee").
 * It is added as a short last line so a chat can be traced back to the page
 * and button it came from, even with no analytics running.
 */
export function wa(message: string, ref?: string): string {
  const text = ref ? `${message}\n\n(ref: ${ref})` : message;
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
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
