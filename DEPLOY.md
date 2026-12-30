# Deploy notes

One Astro project. One Vercel project. Two domains, split by hostname.

| URL                        | Source                        |
|----------------------------|-------------------------------|
| tisviamarketing.in         | `src/pages/main/index.astro`  |
| academy.tisviamarketing.in | `src/pages/academy/index.astro` |

## Vercel
- **Root Directory: empty.** `vercel.json` sits at the repo root and sets
  `buildCommand`, `outputDirectory` and `framework` itself, so the dashboard
  settings do not need to be touched. Pointing Root Directory at a subfolder
  breaks the build.
- Deploys from `main`.
- The repo is public. On the Hobby plan a private repo blocks any deployment
  whose commit author is not the project owner.

## How the hostname split works
Neither site is built to the output root, and that is deliberate: Vercel
resolves real files **before** it applies rewrites, so an `index.html` at the
root would be served for `/` on every hostname and the routing would never run.

With both sites in folders, `/` matches no file and `vercel.json` decides —
`academy.tisviamarketing.in` is rewritten into `/academy/`, everything else
into `/main/`.

Files that *do* exist at the output root (`/_astro/*`, `/favicon.png`, the
logos) are matched by the filesystem first and so are shared by both hostnames
without any rewrite. Anything that must differ per hostname — `robots.txt`,
`sitemap.xml`, `og.jpg` — therefore lives in `public/main/` and
`public/academy/`, never at the root.

If the academy subdomain changes, update the `has.value` host in `vercel.json`;
it is an exact string match.

## Content
Agency copy lives in `src/data/agency.ts`, academy copy in
`src/data/academy.ts`, contact details and build flags in `src/data/site.ts`.

The agency page (owner's brief, 16 Dec 2026: one-line copy, few sections,
a "wow" on every scroll) runs: hero, four anonymous case studies with the
campaigns behind each, the ₹25,000 two-person plan, the six-step journey,
founder, FAQ, enquiry form. Facts come only from the owner, the policies
and the client screenshots; see the header of `agency.ts`. Never write
"24/7" for the ads manager: it is working hours.

Academy naming: always "10-day live Meta ads mentorship program", never
"course" (mentor and mentee). Sessions run on Google Meet. Payment is one
single payment by bank transfer, UPI or card, with no EMI.

Testimonials: `CLIENT_QUOTES` in `agency.ts` holds only words a client has
approved; the section is hidden while it is empty. `AUDIT_REVIEW` is an audit
client's own WhatsApp message, word for word, shown in the agency's audit
section beside the chat (`/t/t4`, no watermark: it is a client testimonial).
Never commit the uncropped screenshot: it shows a phone number and photo.

The academy curriculum is `MODULES` in `academy.ts`, in stages (including
Meta's Andromeda, GEM and Lattice, and Claude with Meta). Match it to the
owner's course PDF before adding day numbers.

Motion lives in `Interact.astro` (word reveals, parallax, cursor ring,
scroll-scrubbed lines, count-ups). It all switches off under reduced motion,
and the pointer effects only run with a mouse or trackpad.

### Placeholders
Content the owner still has to send is wrapped in `Placeholder.astro` or
`{SHOW_PLACEHOLDERS && …}`. Placeholders render on `npm run dev` and on Vercel
**preview** deployments only (`VERCEL_ENV` is not `production`), so a missing
case study or batch date is visible while reviewing and never ships. Force
them on in a local build with `SHOW_PLACEHOLDERS=1 npm run build`.

### Next batch
Set `NEXT_BATCH` in `src/data/academy.ts`. While `date` is empty the page
sends people to WhatsApp for it; once set, the hero, the enquiry form and the
"When does the next batch start?" answer show it and the Course schema gets a
`courseSchedule`. Set `short` as well ("11 January"): it sits beside the fee in the hero.
Update the date in `public/academy/llms.txt` too. The date
does not clear itself: change or empty it once the batch has started.

## Enquiries and tracking
- WhatsApp messages are sent exactly as written, with no `(ref: …)` tag
  (owner's request, 16 Dec 2026). Each link names its button with a
  `data-cta` attribute (`agency-hero`, `academy-fee`, …), which the
  analytics click events report. Give every new wa.me link one.
- `EnquiryForm.astro` has no backend: it writes the answers into a WhatsApp
  message. Nothing is stored, which is what the privacy policies say.
- `Analytics.astro` always ships a tiny click listener that pushes
  `whatsapp_click`, `email_click` and `generate_lead` to `dataLayer`.
- **GA4 and the Meta Pixels load only when their IDs are set** as Vercel
  environment variables. They load on page view (owner's choice, 18 Dec 2026),
  with a small cookie notice bar (OK / Opt out) shown once; opting out stops
  every tag. Do not switch back to an Allow/Decline gate without asking.
  Each site has its own pixel in the Tisvia Official
  portfolio, shared to ad account BWT-1:
  - `PUBLIC_META_PIXEL_ID_AGENCY` = `1826169208491590` (Tisvia Marketing Agency Website)
  - `PUBLIC_META_PIXEL_ID_ACADEMY` = `1451044980343167` (Tisvia Marketing Academy Website)
  - `PUBLIC_GA4_ID` (`G-…`), optional
  The old shared `PUBLIC_META_PIXEL_ID` still works as a fallback for both.
  Set them for Production and redeploy. With them set, the "What this website
  collects" section of that site's privacy policy (`SiteDataPolicy.astro`)
  switches to describe the tags, and a "Cookie settings" link appears in the
  footer. Malformed IDs are ignored.
- **Conversions API**: `api/capi.js` is a Vercel function. Every Pixel event
  (PageView, Contact, Lead, QuizComplete) is also posted there with the same
  event ID, and it forwards it to Meta so both copies count once. It needs
  secret tokens, generated in Events Manager > the pixel > Settings >
  Conversions API > Generate access token:
  - `META_CAPI_TOKEN_AGENCY`, `META_CAPI_TOKEN_ACADEMY` (mark Sensitive,
    Production only, never commit)
  - `META_TEST_EVENT_CODE` optional, while checking Events Manager > Test events;
    remove it afterwards.
  Without a token the function accepts events and does nothing. It only
  accepts posts from the live domains (and a preview from its own host), and
  sends no form answers: only IP, browser, `_fbp`/`_fbc` cookies and the page
  URL. `vercel.json` rewrites skip `/api/`, so keep that when editing them.

## Redirects
`vercel.json` 301s `/main/*` and `/academy/*` to the right host, so neither
build folder is reachable as a duplicate of the other site. Only the real
hostnames are matched, so preview URLs still serve `/academy/` for review.
`www.tisviamarketing.in` and `tisviamarketing-academy.vercel.app` should be
set to redirect in the Vercel dashboard (Domains), not here. The academy page is deliberately short. Keep it that way: long copy is a
regression here.

Legal qualifiers are deliberate and must survive edits:
- Ad spend is *"₹10 Cr+"*, spent by the agency team under the founder's supervision (never "up to").
- Live advertising spend is **separate from the programme fee**.
- The certificate is conditional on completing the program (no assignments
  or final project since 16 Dec 2026, owner's decision).
- Post-programme support is *proposed*, not promised.
- No campaign result, income or client is guaranteed.

The message screenshots in `public/t/` are cropped and redacted: a student's
phone number is blurred in `t2`, and the student's name is blurred in `t3` (a student's chat, academy only).
The case studies in `src/data/agency.ts` and the crops in `public/r/` name the
sector only. Client names appear only in the names band (owner's decision,
17 Dec 2026) and on testimonials the owner confirmed. Never add a client name,
logo or identifying ad name to a case card. Do not re-crop from the originals on the
client's machine without redacting again.

## Still needed before this is advertised
- Batch start date and daily session times (the page sends people to WhatsApp
  for both). Morning and evening batches exist but are not published yet.

## Performance rules
These are the things that made the page lag, and they stay fixed:
- **CSS is inlined** (`inlineStylesheets: 'always'`): no render-blocking
  stylesheet requests.
- **No `filter: blur()` on the hero.** The moving gradient is three
  `radial-gradient` circles moved by `transform`. A blurred box re-renders an
  offscreen buffer every frame and is what killed it on a phone.
- **Inter is self-hosted** in `public/f/` — one variable woff2 per subset
  (latin, latin-ext; latin-ext carries ₹ U+20B9), preloaded. No connection to
  a font CDN, nothing third-party blocking render.
- **No `content-visibility` on sections.** It skips layout, so a jump to
  `#faq` lands in the wrong place. Sections use `contain: layout` instead.
- `backdrop-filter` on the sticky bar is **off below 880px**.
- Every image below the fold is `loading="lazy"` with a WebP `<picture>`
  source and explicit `width`/`height`.

## Icons
The favicon is the Tisvia "T" knocked out of a blue tile, not the logo PNG —
a wordmark is unreadable at 16px.

**The mark is three pieces, not two.** Shipping only the first two turns it
into a "1", which is exactly what the first version did. Geometry measured off
`logo-marketing.png` by alpha profiling, with the mark's top-left at the
origin, in a 186 x 219 box:

| piece       | geometry                            |
| ----------- | ----------------------------------- |
| left wedge  | `(0,0) (54,0) (0,102)`              |
| stem        | `x 55..139, y 0..219`               |
| right wedge | `(136,0) (186,0) (186,102)`         |

It lives in two places that must stay in step: `public/favicon.svg`
(hand-written) and `tools/mkicon.py`, which emits the PNG and ICO set —
`python3 tools/mkicon.py` from the repo root.

That script writes the `.ico` container itself rather than using Pillow's ICO
writer, which resizes one source image to the sizes it is given and silently
drops any larger than that source. Saving from the 16px frame shipped a
**single-frame 16x16 icon**; check `Image.open('public/favicon.ico').ico.sizes()`
returns all four.

The icon links carry `?v=2`. Images are served with a one-week
`Cache-Control`, so a browser that already has the old mark keeps showing it
until that query string changes — **bump it whenever the artwork changes**,
in `Layout.astro` and in both `site.webmanifest` files.

Shipped at the output root, so both hostnames share them:
`favicon.ico` (16/32/48/64), `favicon.svg`, `apple-touch-icon.png` (180,
square — iOS rounds it itself), `icon-192.png`, `icon-512.png` and
`icon-maskable.png` (mark inside the 80% safe zone).

`site.webmanifest` is per host, in `public/main/` and `public/academy/`,
because the name and theme colour differ. Its icons point at the root files.

## Link preview images
`public/main/og.jpg` and `public/academy/og.jpg` (1200 x 630) are what chat
apps show when a link is shared. Both are drawn from `tools/og.html`; the steps
are in its first comment. Each follows its own site's hero: navy with the
yellow accent for the agency, bright blue for the academy.

Apps crop the sides, so the logo and headline stay between x 285 and x 915.
Apps also cache by address: **bump `?v=` on `og.jpg` whenever the artwork
changes** (`Layout.astro` and both home pages). The old `/og.png` redirects.

## Type
Inter, not Manrope. Inter is already a tight, even face, so the tracking is
light — `-0.02em` on display, `0` on body. **Do not push headings past
`-0.025em`**; the previous `-0.045em` to `-0.06em` settings read as congested.

## Policy pages
Three per host, built from `src/components/Legal.astro`:
`/terms/`, `/privacy/`, `/refund/`. Each site has its own — the agency ones
are about retainers, project work and media spend; the academy ones are about
course enrolment, recordings, the WhatsApp group and the fee.

**The numbers in the academy refund policy are a business decision, not a
technical one**: full refund 7+ days before a batch, 50% inside 7 days and
before day 1, none once the first session is delivered, one free transfer with
48 hours' notice. Change them in `src/pages/academy/refund.astro`.

Legal qualifiers sit under the academy price box, in the FAQ and in
`/terms/` — live ad spend is separate from the fee, and the certificate is
conditional on completing the program.

## Accessibility rules that are load-bearing
- `--muted` is `#6b7284`: 4.81:1 on white and 4.53:1 on `--bg-soft`. The old
  `#767d91` was 4.11:1 and failed AA everywhere it was used.
- `.cta__p` is `#eef1ff` on `--blue` (4.56:1). `#dbe2ff` was 3.99:1.
- The phone docks are `visibility: hidden` and `tabindex="-1"` while off
  screen, so they never take keyboard focus invisibly.
- Muted text never sits on `--blue-wash` (4.41:1); use `--bg-soft`.
- The academy bar ships with `bar--over` because that is correct while the
  hero fills the screen, and JS removes it after. With JS off nothing would,
  so a `<noscript>` block forces the solid bar — otherwise white type sits
  on a white page.
- `<header>` and `<footer>` are siblings of `<main>`, never inside it;
  nested, they stop being landmarks.
- The 404 is shared by both hostnames, so every link on it is absolute, and
  it carries `noindex` with no canonical.

## DNS (GoDaddy)
| Type  | Name      | Value                                 |
|-------|-----------|---------------------------------------|
| A     | `@`       | `216.198.79.1`                        |
| CNAME | `academy` | `a28cf879de88f953.vercel-dns-017.com` |

GoDaddy **Domain Forwarding** must stay off — while it is on it adds its own
`A` records at `@` that fight Vercel's and cannot be deleted.

## Local
```
npm install
npm run dev      # http://localhost:4321/main/  and  /academy/
npm run build
```

## Round 4 (16 Dec 2026)

- The founder pill is gone from both heroes. The HACA podcast sits in both heroes instead (`PODCAST` in `src/data/site.ts`). Set `PODCAST.start` to the second where Tismin (left of frame) starts speaking. Nothing loads from YouTube until someone presses play.
- Hero result cards flip to a short back: the sector and "See campaign". Keep the back to a few words so it never crops on phones.

## Round 5 (16 Dec 2026)

- Heroes: text left, podcast right on desktop; stacked on phones. Agency result cards sit in a row under the hero.
- Self-hosted videos in `public/v/` (H.264 720x1280, 30 fps, faststart, with a .webp poster), shown by `Clip.astro`. Only posters load with the page; a video downloads when tapped. `founder` (8 s) plays muted on a loop while on screen and restarts with sound on tap; `audit` (agency ₹1,999 audit section) and `mentor` (academy Mentor section) are tap to play. Re-encode new clips the same way (ffmpeg libx264 crf 26 to 27, maxrate 1600k, aac 96k, +faststart). Never ship HEVC: Chrome on many phones can't play it.
- The Instagram reels, the founder story block and the founder pill were removed at the owner's request.

## Entry quiz (16 Dec 2026)

- `Quiz.astro` + `src/data/quiz.ts`: a tap-to-answer quiz in a native `<dialog>`, on every visit (Boss, 16 Dec: every time someone lands), once per page view, after 4 s or the first scroll. It never opens for crawlers or test browsers (navigator.webdriver); add `?quiz` to force it. The end button opens WhatsApp with the answers (data-cta `agency-quiz` / `academy-quiz`).
- Academy year-end offer: `ENROLMENT.offer` in academy.ts (ends 31 Dec 2026). The badge and the quiz banner turn off at the first build after the end date; then set the fee to the regular price.
- Agency price counts down from `OFFER.agency` (what agencies typically charge, owner's figure). Never show a struck-through former price that was never charged (the audit has always been ₹1,999). The audit price counts down from `AUDIT.typical` (₹4,999+, what agencies typically charge for an audit, owner's figure), shown as a market comparison, never as "was".

## Screenshots and in-page links (16 Dec 2026)

- Every results (public/r) and review (public/t) screenshot has a "TISVIA MARKETING" watermark and a tisviamarketing.in badge baked into the file. Any new screenshot must be watermarked the same way before it goes on the site.
- Owner's rule (17 Dec 2026): the watermark goes ONLY on Meta Ads Manager result screenshots and student chat screenshots. Never on videos, video thumbnails or the written review cards.
- Screenshots sit in `.guard` frames (no drag, long-press or right-click save) and open large in the zoom view (`data-zoom`). This only slows people down: a phone screenshot can't be blocked, which is why the watermark is in the image itself.
- In-page links (`href="#..."`) are handled in Interact.astro: a section that fits on screen is centred below the sticky header, a taller one or a lone heading starts 24px under it.

## Glass look and menu glide (16 Dec 2026)

- Surfaces use the glass tokens in global.css (--glass-d / --glass-l and their line and shadow). The look comes from translucent fills, a lit top edge and soft colour washes behind; there is no blur on cards.
- Real backdrop blur (--frost) is allowed ONLY on the sticky header, the phone dock, the quiz and the zoom view. Never on cards, sections or anything animated: that is what made phones crawl before. The results cards stay opaque because they stack over each other.
- Menu links use the glide in Interact.astro (eased, 0.9 to 1.8 s, stops on touch, wheel or key; instant under reduced motion).

## Positioning (owner, 17 Dec 2026)
- The agency is always a **Meta ads agency**, never a "performance marketing agency": titles, meta descriptions, share images, schema, manifests, llms.txt, legal pages and copy. ("Hire one performance marketer" in the price comparison is about a job role, not us.)
- No em dashes or en dashes anywhere, including titles, alt text and comments that ship in the HTML.
- Client names (owner, 17 Dec 2026): the 20 ongoing and previous clients scroll as text wordmarks at the top of Results (CLIENTS in src/data/agency.ts). Names exactly as the owner gave them; no logos. Case studies stay sector-only.

## Line breaks (owner, 17 Dec 2026)
No line may end with a lone word or two. global.css balances short text
(p, li, blockquote, figcaption, span and more); only the policy pages use
`pretty`. Keep copy short enough to sit on one line where it can. Check with a
script that flags any wrapped block whose last line is under 45% of its widest
line, at 360, 390, 768 and 1366 px.

## Quiz results (owner, 17 Dec 2026)
Every quiz ends on a result with a card (confetti on the academy only), then WhatsApp with every
answer written out, so the team knows the problem before the first call.
Agency: the card is a price reality check picked from the fee answer
(`pitch` in `src/data/quiz.ts`, prices from `OFFER`), plus a smaller link to
the audit. Academy: one ending per persona (career switchers get their own),
with the 50% off card while the offer runs. Never promise jobs, placements or
income: "a skill companies pay well for" is the limit.

## Academy on phones (owner, 27 Dec 2026)
Most visitors come from Meta ads on a phone, and the owner wants enquiries,
not reading. At 720px and below the academy page shows less:
- Hero: headline, one line, the fee and start date side by side, one WhatsApp
  button, podcast. The hero shows the fee alone: no struck price or offer badge.
- Curriculum: `<details>` that are open in the HTML and folded by a small
  script on phones. Wider screens always show everything.
- Mentor card: `brief` on `Founder.astro` (smaller video, short `xs` stat labels).
- Chat screenshots: one swipe row at 560px and below. Form: the optional question is hidden.
Keep new sections to this length on phones.

## More results view (owner, 28 Dec 2026)
- Agency page only. The first five `CASES` (agency.ts) stack on the page; the rest open in `MoreResults.astro`, a full-screen view with the same sliding cards, so the page never gets longer. `SLIDES` in `src/pages/main/index.astro` sets the split. The academy never shows these.
- New result screenshots: use `tools/watermark.html` (steps in its first comment). Take them only from ad accounts the owner has approved, cropped to the numbers and the chart, with no account or campaign names in the picture.
