# Mintwood Tax Advisors — Website Repo

This repo is the public website for Mintwood Tax Advisors, to be served at **mintwoodtax.com**.
Static HTML and CSS. No build step, no framework. The only JavaScript is `assets/js/site.js`
(mobile menu state and the scroll-in effect).

*Last reconciled with the working copy: 19 December 2026. Where this file and an older Cowork
copy disagree, this one is current.*

---

## Scope of this repo — read first

**This repo contains website files and nothing else.**

No client names, no client figures, no workpapers, no tax data, no screenshots of client
systems, no engagement letters, no pricing models. The repo is **public** and permanent — a
commit that exposes something cannot be fully unmade, because the history keeps it.

The firm's working files live in `C:\Users\TravisVincenzini\Claude Hub\` and are deliberately
**not** connected to sessions in this repo. Do not reach outside this folder for context. If a
task seems to need something from Claude Hub, say so and stop rather than going to get it.

Before any commit, this must return nothing in the site files (it will also match the two
lines of this file that quote the rule; that is expected):

```bash
grep -rinE "mailto:|@mintwoodtax|@tmvaccounting" .
```

---

## Standing content rules

These were settled over six weeks of iteration. Do not relitigate them in passing.

| Rule | Detail |
|---|---|
| **No email address, anywhere** | Not in text, not as a `mailto:`, not in the footer. Prospects reach the firm two ways only: the phone number or the scheduling link. Non-negotiable. |
| **No prices on the site** | Tiers are named and described. No dollar figures, no "starting at." |
| **No contact page, no contact form** | Every path ends at Book a Consultation or the phone. |
| **Mintwood is named alone** | Vincenzini Accounting does not appear on the public site. **One interim exception:** the Client Portal links point at the Vincenzini TaxDome login until the Mintwood portal is ready (see Placeholder links). The link text says only "Client Portal." |
| **Tier names are fixed** | Business: **Essentials / Complete / Partner**. Personal: **Filing / Planning / Advisory**. These match the firm's internal config — do not rename, abbreviate or invent new ones. |
| **The copy is the asset** | Every word came from six weeks of iteration. Edit it when asked. Never regenerate a page wholesale "to improve it." |

---

## Page set

Six pages. No contact page, no blog, no testimonials. The About page is linked from the footer only, not the header menu.

| File | Page | Structure |
|---|---|---|
| `index.html` | Home | Hero (brand tagline as headline) → three route cards → About-the-firm section with practice card → Systems band → CTA |
| `business.html` | Business Services | Hero with art → "Is this you?" → plans → scope → how it works → CTA |
| `personal.html` | Personal Services | Hero with art → plans → why a subscription with two-track figure → how it works → CTA |
| `planning.html` | Tax Planning | Hero with art → the difference → what it covers → honest sizing → CTA |
| `about.html` | About (footer link only) | Hero → what we do → who we serve (three cards) → how we work with expectations card → CTA |
| `automation.html` | Systems and Automation | Hero with art → why inside an accounting firm with before/after figure → symptoms → what we build → how it works → CTA |

Adding a page means updating: the page itself, the header nav in every page, the footer links in
every page, and `sitemap.xml`.

**Automation page copy:** adapted from the firm's earlier site, with the firm name, the
"thirty minutes, no charge" notes and the "send a question" link removed. It has not had the
line-by-line review the other four pages have had.

**Deliberately left off, from the earlier site's design:** the credentials strip under the home
hero, the "Most common" badge on the featured plan, and the Send-a-question page.

---

## How the site is built

The design follows the firm's earlier site (layout, cards with icons, timeline steps, hero and
figure artwork, footer, scroll-in motion) recoloured and re-typeset with the Mintwood brand.

| File | Holds |
|---|---|
| `assets/css/brand.css` | **Every brand value** — colours and fonts — and the contrast notes. Loaded first. The only place a hex code or a font name may appear. |
| `assets/css/style.css` | Layout and components. Uses the brand variables only. No hex codes. |
| `assets/js/site.js` | Menu state and the scroll-in effect. Does nothing if the visitor prefers reduced motion. |
| `assets/img/` | Logo, mark and favicon files (below) |

Artwork is inline SVG coloured through classes in `style.css` (`a-*` on navy, `f-*` on white), so
it follows the brand variables.

---

## Brand

Adopted 19 December 2026. **No designer is being engaged — this artwork is final.** The brand
guide is `Mintwood_Brand_Guide.md` in Claude Hub; `brand.css` is generated from it. Change the
guide first, then `brand.css`.

| Variable | Value | Use |
|---|---|---|
| `--navy` | `#021D31` | Headings, nav, links, dark bands |
| `--navy-soft` | `#0B2C45` | Supporting navy where two dark areas meet |
| `--gold` | `#BE9650` | Rules, bars, fills, buttons. **Never type** |
| `--gold-deep` | `#9C7836` | Eyebrow labels; the only gold allowed as text |
| `--green` | `#3A5736` | Growth, favourable, confirmation (the check marks) |
| `--body-text` · `--muted` · `--rule` · `--tint` | neutrals | Body copy, captions, borders, section backgrounds |
| `--urgent` | `#B3261E` | Reserved for errors and hard deadlines. Not used on the site yet |

**Gold is a fill or a bar, never type.** A gold button carries navy text. Never put green on navy.

**Type:** Palatino Linotype → Palatino → Book Antiqua → Georgia for everything readable; Segoe UI
(sans) for small labels, buttons and navigation only. No web font is being bought — that is a
decision. It matches the firm's letters and reports. Do not add a Google Font.

**Images in `assets/img/`**

| File | Used on |
|---|---|
| `logo-color.png` | Header, all pages |
| `logo-white.png` | Footer, all pages |
| `mark-watermark.png` | Home hero, bled off the right edge |
| `favicon.ico`, `favicon-32.png`, `favicon-180.png` | Tab icon and Apple touch icon (linked on every page) |
| `favicon-192.png`, `favicon-512.png` | Web-app manifest sizes; not linked yet |
| `logo-stacked-color.png`, `mark-color.png`, `mark-white.png` | Unused. For social previews and small spaces |

**Logo rules:** clear space of one cap-height of the M on all sides; never stretch, rotate,
recolour, shadow or outline; never set the colour lockup on gold or green (use the white one).
**There is no vector master** and the wordmark's typeface is unidentified, so do not scale the
lockup past about 900px wide, do not upscale, and do not rebuild the wordmark as CSS text. If a
larger asset is needed, stop and ask.

**Tagline:** "Your partner in business, accounting, and tax strategy." Used as the home page headline
and in the footer of every page. Not in the header.

The full brand kit (guide and source files) is kept locally in `brand/`, which is git-ignored so
it cannot be committed by accident.

---

## Known gaps

1. **No vector logo master** — see above. A vector version would allow larger uses.
2. **Mintwood TaxDome portal** — not set up yet (see below).
3. **Automation page copy** — adapted, not yet reviewed line by line.
4. **Web-app manifest** — the 192 and 512 favicons exist but no manifest links them.

---

## Placeholder links

| Link | Status |
|---|---|
| Scheduling | **Done.** Every Book a Consultation button goes to `https://calendly.com/mintwoodtax/initial-client-consultation` (nav, hero, closing call-to-action and footer on all six pages). That event is set to unlisted in Calendly; the direct link works. If the Calendly profile name changes again, every one of these links must be updated. |
| Client Portal | **Interim.** All Client Portal links go to `https://vincenziniaccounting.taxdome.com/login`. Replace with the Mintwood TaxDome login when it exists. Search for `taxdome` to find every one. |

**Phone is real and confirmed:** (279) 400-1850 / `tel:+12794001850`. The old Vincenzini number
(916) 817-7607 must never appear.

---

## Hosting

**Live on Cloudflare Pages** (project `mintwoodtax`), connected to this repo's `main` branch. A push
to `main` rebuilds and publishes in about 30 seconds, with no build step. `index.html` sits at the
repo root, so the output directory is left blank.

| Address | Status |
|---|---|
| `https://mintwoodtax.com` | Live. DNS is at Cloudflare. |
| `https://www.mintwoodtax.com` | Live. |
| `mintwoodtax.pages.dev` | Cloudflare's own address for the same site. Also live. |
| `mintwoodtax.github.io` | **Off.** GitHub Pages was unpublished and its source set to None on 19 December 2026, so the site is not duplicated. Do not turn it back on. |

Cloudflare serves pages without `.html` (`/automation.html` redirects to `/automation`). The links in
the pages still use `.html`, and they work. `sitemap.xml` lists the clean addresses (no `.html`), because those are the ones that return 200 without a redirect.

To change hosting, use the Cloudflare dashboard: Workers & Pages, then `mintwoodtax`.

---

## Working style

- **Draft first, always.** Make the change locally, build a draft (the HTML pages, or a PDF)
  and send it to Travis. **Nothing is committed or pushed until he approves the draft.** A push to
  `main` publishes.
- **Show the change before making it.** Travis reviews, then approves.
- **One concern per commit** with a plain-English message. "Fix sitemap URLs," not "updates."
- **Never regenerate a whole page** to make a small edit. Edit the lines that change.
- **Ask when a content rule is in play.** Anything touching the rules above gets raised, not
  assumed.
- **Two steps at a time** when walking Travis through anything manual, click by click.
- Travis is an Enrolled Agent, not a developer. Explain the why in plain terms; skip the jargon.

---

## Pre-launch checklist

- [x] Brand logo files, colours and type applied (`brand.css`, `assets/img/`)
- [x] All Calendly links swapped for the real link
- [x] No-email grep clean in the site files
- [ ] Mintwood TaxDome portal set up and the Client Portal links swapped
- [ ] Automation page copy reviewed
- [ ] Phone (279) 400-1850 dialed and verified
- [ ] Every page read once on a phone
- [x] GitHub Pages disabled on this repo
- [x] `mintwoodtax.com` + `www` attached in Cloudflare Pages
- [ ] `sitemap.xml` submitted in Google Search Console
