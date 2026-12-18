/**
 * Meta Conversions API relay for both sites (Vercel Node function).
 *
 * The browser fires each Pixel event and posts a copy here with the same
 * event_id, so Meta deduplicates the pair and still counts the event when the
 * Pixel is blocked. Analytics.astro only calls this after the visitor presses
 * Allow on the consent banner.
 *
 * Vercel environment variables (never commit them):
 *   PUBLIC_META_PIXEL_ID_AGENCY / PUBLIC_META_PIXEL_ID_ACADEMY   pixel IDs
 *   META_CAPI_TOKEN_AGENCY      / META_CAPI_TOKEN_ACADEMY        access tokens
 *   META_TEST_EVENT_CODE   optional, routes events to Events Manager > Test events
 *   META_GRAPH_VERSION     optional, defaults to v26.0
 *
 * No form answers, names or phone numbers are sent: only what the Pixel
 * itself would see (IP address, browser, Meta's _fbp/_fbc cookies, page URL).
 */

const HOSTS = {
  'tisviamarketing.in': 'agency',
  'www.tisviamarketing.in': 'agency',
  'academy.tisviamarketing.in': 'academy',
};
const EVENTS = new Set(['PageView', 'Contact', 'Lead', 'QuizComplete']);
const ID = /^\d{8,20}$/;

const env = (k) => (process.env[k] || '').trim();
const str = (v, n) => (typeof v === 'string' ? v.slice(0, n) : undefined);

function cookies(header) {
  const out = {};
  for (const part of (header || '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

function hostOf(url) {
  try { return new URL(url).hostname; } catch { return ''; }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  if (!body || typeof body !== 'object') return res.status(400).end();

  // Only our own pages may post. On the live domains the host decides the
  // site; on Vercel previews the page says which site it is.
  const origin = hostOf(req.headers.origin || req.headers.referer || '');
  const host = (req.headers['x-forwarded-host'] || req.headers.host || '').split(':')[0];
  const preview = host.endsWith('.vercel.app') && origin === host;
  if (!HOSTS[origin] && !preview) return res.status(403).end();
  const site = HOSTS[origin] || (body.site === 'academy' ? 'academy' : 'agency');

  const name = body.event_name;
  const eventId = str(body.event_id, 64);
  if (!EVENTS.has(name) || !eventId) return res.status(400).end();

  const key = site.toUpperCase();
  const pixel = env(`PUBLIC_META_PIXEL_ID_${key}`) || env('PUBLIC_META_PIXEL_ID');
  const token = env(`META_CAPI_TOKEN_${key}`) || env('META_CAPI_TOKEN');
  // Not configured yet: accept quietly so the page never sees an error.
  if (!ID.test(pixel) || !token) return res.status(204).end();

  const url = str(body.event_source_url, 1000);
  if (url && hostOf(url) !== origin) return res.status(400).end();

  const jar = cookies(req.headers.cookie);
  let fbc = jar._fbc;
  if (!fbc && url) {
    const clid = new URL(url).searchParams.get('fbclid');
    if (clid) fbc = `fb.1.${Date.now()}.${clid}`;
  }

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const user_data = {
    client_ip_address: ip || undefined,
    client_user_agent: str(req.headers['user-agent'], 512),
    fbp: str(jar._fbp, 200),
    fbc: str(fbc, 400),
  };

  const cd = body.custom_data || {};
  const custom_data = {
    content_name: str(cd.content_name, 100),
    content_category: site,
  };

  const payload = {
    data: [{
      event_name: name,
      event_time: Math.floor(Date.now() / 1000),
      event_id: eventId,
      event_source_url: url,
      action_source: 'website',
      user_data,
      custom_data,
    }],
  };
  const test = env('META_TEST_EVENT_CODE');
  if (test) payload.test_event_code = test;

  const version = env('META_GRAPH_VERSION') || 'v26.0';
  try {
    const r = await fetch(`https://graph.facebook.com/${version}/${pixel}/events?access_token=${encodeURIComponent(token)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(4000),
    });
    if (!r.ok) console.error('capi', site, name, r.status, (await r.text()).slice(0, 300));
  } catch (e) {
    console.error('capi', site, name, String(e).slice(0, 200));
  }
  return res.status(204).end();
}
