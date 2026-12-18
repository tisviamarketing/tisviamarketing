/**
 * Single source of truth for contact details, links and build flags.
 *
 * `whatsapp` is digits only, country code first, no "+" and no spaces.
 */
export const CONTACT = {
  whatsapp: '918891365571',
  email: 'tisviamarketing@gmail.com',
  /** The academy site uses its own inbox (owner, 17 Dec 2026). */
  academyEmail: 'tisviamarketingacademy@gmail.com',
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
const PIXEL = /^\d{8,20}$/;
// Each site has its own Meta Pixel (owner, 18 Dec 2026). The old shared
// PUBLIC_META_PIXEL_ID still works as a fallback for both.
const sharedPixel = pick(process.env.PUBLIC_META_PIXEL_ID, PIXEL);
export const ANALYTICS = {
  ga4: pick(process.env.PUBLIC_GA4_ID, /^G-[A-Z0-9]{4,16}$/),
  pixels: {
    agency: pick(process.env.PUBLIC_META_PIXEL_ID_AGENCY, PIXEL) || sharedPixel,
    academy: pick(process.env.PUBLIC_META_PIXEL_ID_ACADEMY, PIXEL) || sharedPixel,
  },
};
export type Site = 'agency' | 'academy';
/** The Meta Pixel ID for one site, or '' when none is set. */
export const pixelFor = (site: Site) => ANALYTICS.pixels[site];
/** True when any tag loads on this site, so the banner and policy apply. */
export const trackingOn = (site: Site) => Boolean(ANALYTICS.ga4 || pixelFor(site));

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


/**
 * The self-hosted videos (public/v/NAME.mp4, cover NAME.webp), described once
 * so the page and its VideoObject structured data say the same thing.
 */
export const VIDEOS = {
  founder: { name: 'Tools don’t build brands: Tismin Manoj on the HACA podcast', description: 'A short clip of Tisvia Marketing founder Tismin Manoj on the HACA podcast.', duration: 'PT8S' },
  audit: { name: 'A real Meta ads audit that became a client', description: 'Tismin Manoj walks through a Meta ad account audit and growth consultation, and the results that followed.', duration: 'PT45S' },
  mentor: { name: 'The ugly truth about Meta ads and performance marketing in Kerala', description: 'Mentor Tismin Manoj on performance marketing in Kerala, and the 10-day live Meta ads mentorship program.', duration: 'PT59S' },
} as const;

/** VideoObject structured data for one of VIDEOS, served from `origin`. */
export function videoSchema(key: keyof typeof VIDEOS, origin: string) {
  const v = VIDEOS[key];
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.name,
    description: v.description,
    thumbnailUrl: `${origin}/v/${key}.webp`,
    contentUrl: `${origin}/v/${key}.mp4`,
    uploadDate: '2026-12-16',
    duration: v.duration,
    inLanguage: 'en-IN',
  };
}
