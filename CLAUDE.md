# Mintwood Tax Advisors — Website Repo

This repo is the public website for Mintwood Tax Advisors, served at **mintwoodtax.com**.
Static HTML and CSS. No build step, no framework, no JavaScript beyond the mobile nav toggle.

---

## Scope of this repo — read first

**This repo contains website files and nothing else.**

No client names, no client figures, no workpapers, no tax data, no screenshots of client
systems, no engagement letters, no pricing models. The repo is **public** and permanent — a
commit that exposes something cannot be fully unmade, because the history keeps it.

The firm's working files live in `C:\Users\TravisVincenzini\Claude Hub\` and are deliberately
**not** connected to sessions in this repo. Do not reach outside this folder for context. If a
task seems to need something from Claude Hub, say so and stop rather than going to get it.

Before any commit, this must return nothing:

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
| **Mintwood is named alone** | Vincenzini Accounting does not appear on the public site. |
| **Tier names are fixed** | Business: **Essentials / Complete / Partner**. Personal: **Filing / Planning / Advisory**. These match the firm's internal config — do not rename, abbreviate or invent new ones. |
| **The copy is the asset** | Every word came from six weeks of iteration on the prior site. Edit it when asked. Never regenerate a page wholesale "to improve it." |

---

## Page set

Four pages. No about page, no contact page, no blog, no testimonials.

| File | Page | Structure |
|---|---|---|
| `index.html` | Home | Hero → three route cards → About → CTA |
| `business.html` | Business Services | Hero → plans → scope → how it works → CTA |
| `personal.html` | Personal Services | Same structure |
| `planning.html` | Tax Planning | Same structure |

Adding a page means updating: the page itself, the header nav in all four files, the footer
links in all four files, and `sitemap.xml`.

---

## Brand

All colors are CSS custom properties in `assets/css/style.css`, in `:root`. Change them there
and nowhere else — no page should carry a hard-coded color.

| Variable | Value | Use |
|---|---|---|
| `--navy` | `#021D31` | Primary, headers, dark bands |
| `--gold` | `#BE9650` | Accents, primary buttons, rules |
| `--gold-deep` | `#9C7836` | Hover states |
| `--green` | `#3A5736` | Secondary accent |

**These are sampled from a draft AI-generated logo and are placeholders.** A designer is
expected to replace them. When that happens, change the four values here and drop the new image
files into `assets/img/` using the same filenames — no HTML needs to change.

| Image | Used on |
|---|---|
| `logo-navy.png` | Header, all pages — horizontal lockup |
| `logo-white.png` | Footer, all pages — reversed |
| `mark-watermark.png` | Home hero background, bled off the right edge |
| `shield-navy.png` | Favicon |
| `shield-color.png` | Unused, kept for the designer |

**Typography is `Cambria, Georgia, serif` and Travis does not like it.** It is a placeholder
chosen because it loads from nowhere. The real face comes from the designer as a web font. Do
not substitute a different system font to "improve" it — raise it instead.

---

## Known gaps — do not treat as finished

1. **Typography** — placeholder, see above.
2. **No motion anywhere** — no scroll reveals, no transitions beyond button hovers. The prior
   site had more life. Open for the designer.
3. **Visual treatment** — layout and card rhythm were built from scratch rather than matched to
   what was already working on the prior site.

So: **the words are settled, the structure is settled, the brand is not, the visual execution is
open.**

---

## Placeholder links — must be swapped before the domain is attached

| Placeholder | Count | Replace with |
|---|---|---|
| `https://calendly.com/mintwood/consultation` | 11 | The real Calendly consultation link |
| `https://mintwood.taxdome.com` | 8 | The real Mintwood TaxDome portal subdomain |

**Phone is real and confirmed:** (279) 400-1850 / `tel:+12794001850`. The old Vincenzini number
(916) 817-7607 must never appear.

---

## Hosting

**Cloudflare Pages**, deploying from this repo. Push to `main` and Cloudflare rebuilds and
publishes automatically, roughly 30 seconds.

DNS for mintwoodtax.com is managed at Cloudflare.

Serving is from the repo root — `index.html` sits at the top level, not in a subfolder.

⚠️ **GitHub Pages is also enabled on this repo and must be turned off** once Cloudflare is
serving. Two live copies of the same site at different URLs is duplicate content, and search
engines will pick one at random.

---

## Working style

- **Show the change before making it.** Travis reviews, then approves.
- **One concern per commit** with a plain-English message. "Fix sitemap URLs," not "updates."
- **Never regenerate a whole page** to make a small edit. Edit the lines that change.
- **Ask when a content rule is in play.** Anything touching the rules above gets raised, not
  assumed.
- **Two steps at a time** when walking Travis through anything manual, click by click.
- Travis is an Enrolled Agent, not a developer. Explain the why in plain terms; skip the jargon.

---

## Pre-launch checklist

- [ ] Designer logo files in `assets/img/`, same filenames
- [ ] Brand colors updated in `style.css` `:root`
- [ ] All 11 Calendly links swapped
- [ ] All 8 TaxDome links swapped
- [ ] Phone (279) 400-1850 dialed and verified
- [ ] No-email grep returns nothing
- [ ] Every page read once on a phone
- [ ] GitHub Pages disabled on this repo
- [ ] `mintwoodtax.com` + `www` attached in Cloudflare Pages
- [ ] `sitemap.xml` submitted in Google Search Console
