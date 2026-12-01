# Dobrevo Emails — website master specification

This file is the persistent brief. Later prompts append requirements here. Supplied copy is copied exactly when it arrives. It is not rewritten.

## 1. Objective

Build a distinctive, high-converting site for Dobrevo Emails, a specialist email marketing agency for established ecommerce brands.

The site must communicate competence, an obsessive focus on email, authority, unconventional thinking, a performance culture, and reliability.

- Primary conversion: book a free 15-minute email marketing audit call.
- Secondary conversion: explore case studies.

## 2. Structure

The marketing site is one continuous homepage. There are no separate pages for services, philosophy, about, or contact.

Supplementary pages only:

- Case study directory
- Individual case study pages
- Legal pages

Homepage order:

1. Navigation
2. Hero
3. Email design showcase and credibility bridge
4. Our Philosophy
5. What We Offer — Email Marketing
6. Why Dobrevo Emails
7. Case Studies
8. Book a Meeting
9. Frequently Asked Questions
10. Footer

Homepage navigation scrolls to sections. Case study directory and legal links go to their own pages.

## 3. Visual direction

Reference: the attached IAG Media screenshots, for principles only. Do not clone their site, brand, illustrations, pink and purple palette, or assets.

Principles to keep: bold type, dark and light contrast, a consistent identity, custom graphics, two-column compositions, prominent calls to action, substantial organised sections, geometric transitions, a simple journey.

Mix: 50% performance agency, 35% unconventional studio, 15% premium editorial. Contemporary and custom. Not a sterile consultancy, and not the previous letter-on-a-desk concept.

Avoid: generic SaaS templates, bento grids, pill-shaped cards, unnecessary gradients, neon glow, stock photography, glassmorphism, repetitive cards, random floating decoration, unnecessary icons, generic 3D, and a scatter of envelopes. The hero uses one envelope, because that is the object being transformed.

## 4. Brand identity

Decided in stage 1. See the palette and type below. Assets live in `public/brand/`.

### Artistic concept

King Midas and the golden touch. The myth is already understood: what he touches turns to gold. Here that stands for turning an existing email channel into a valuable commercial one. It is a metaphor for transformation, not a promise of guaranteed revenue, and it is not a headline.

The hero figure is `public/brand/midas.png`. He is a geometric editorial king in royal blue, with a gold crown and ornaments. One hand meets a single envelope. The paper is ivory until the point of contact, where it becomes gold. He is not repeated through the other sections. The Revenue Engine, and its mechanical artwork, are retired.

### The wordmark

The logo is the words Dobrevo Emails and nothing beside them. No symbol, envelope, crown, or monogram sits next to the name. Dobrevo is Plus Jakarta Sans 800. Emails is the same face at 700, in gold on dark backgrounds and in bronze text on light backgrounds. The two words share a baseline.

Files:

- `public/brand/logo-horizontal.svg` — primary horizontal wordmark, for light backgrounds
- `public/brand/logo-on-light.svg` — light-background variation
- `public/brand/logo-on-dark.svg` — dark-background variation
- `public/brand/logo-mono.svg` — monochrome
- `public/brand/favicon.svg` and `public/favicon.svg` — a typographic D taken from the wordmark, for the browser tab only

The live logo is `src/components/Logo.tsx`. King Midas remains the illustrative face of the brand. The favicon initial is not used beside the wordmark.

### Colour

| Role | Hex | Use |
| --- | --- | --- |
| Deep midnight | `#080F25` | Dominant dark background, button label text, body text on light |
| Rich royal | `#16357A` | Broad planes and secondary dark surfaces |
| Vibrant royal | `#234B96` | Selected angular accents, the development banner, the fourth philosophy panel |
| Midnight raised | `#101A36` | Depth between midnight and royal |
| Bright ivory | `#FFF6E8` | Main light background |
| Ivory deep | `#F3E6CC` | Secondary paper in supporting graphics |
| White | `#FFFFFF` | Alternate light sections |
| On dark | `#FFFCF5` | Primary text on midnight |
| Electric gold | `#FFC83D` | Buttons, emphasis, metrics, the word Emails on dark |
| Bronze | `#A8792D` | The weight under buttons, and the antique gold already inside the King Midas illustration |
| Gold hover | `#FFE07A` | Button hover |
| Bronze text | `#6B4A12` | Small accent text and the word Emails on ivory. Bright gold fails there |
| Muted | `#334056` | Secondary text on light |
| On dark muted | `#D5DEEE` | Secondary text on midnight |
| Success | `#1F7A46` | Confirmation |
| Error | `#C62828` | Errors, when forms need them |

Button labels are deep midnight on electric gold, about 12:1. Gold on midnight clears contrast for both large emphasis and small text. Small accent text on ivory uses bronze text, because `#FFC83D` on ivory is about 1.5:1. The illustration keeps its antique gold and bronze. The interface gold is brighter on purpose, and it is reserved for the touch, the buttons, the statistics, and the word Emails.

### Type

- Headings and buttons: Plus Jakarta Sans, 800. Loaded latin 600, 700, and 800.
- Body and navigation: Manrope, 400 and 600, with 700 available.

| Style | Size | Notes |
| --- | --- | --- |
| Hero headline | `clamp(2.6rem, 3.25vw, 3.9rem)` | Plus Jakarta 800, tracking `-0.03em`, line-height `1.02`. The measure stays wide enough for the supplied sentence |
| Section heading | `clamp(2.2rem, 4.4vw, 3.7rem)` | Plus Jakarta 800 |
| Subheading | `clamp(1.45rem, 2vw, 1.85rem)` | Plus Jakarta 800 |
| Eyebrow | `0.75rem` | Manrope 700, uppercase, tracking `0.16em` |
| Body | `1.0625rem` / line-height `1.6` | Manrope 400 |
| Button | `1.08rem`, weight 800 | Plus Jakarta, tall hit area, 12px radius, deep signal base |
| Caption | `0.78–0.92rem` | Manrope |

## 5. Layout system

Tokens are in `src/styles.css`.

- Content width: 1440px on large screens, with the gutter tightening on smaller ones.
- Full-bleed section backgrounds, container aligned inside.
- Rhythm: midnight hero, ivory showcase, white philosophy, midnight services, white differentiation, raised-midnight case studies, midnight booking, ivory FAQ, midnight footer.
- Section boundaries are straight and horizontal. The diagonal shear between bands is retired. Geometric planes, hatches, and corner marks stay inside a section. Two midnight bands meet with a gold horizontal rule, on the booking section.
- Buttons: 12px radius, tall, weight 800. Primary is electric gold with a bronze base, midnight text, and a chevron. Secondary is an outline, without the chevron. Hover lifts and advances the chevron when motion is allowed. Focus shows a midnight outline plus a gold ring.
- Every meeting button links to `/#book`.
- Hero artwork is the King Midas illustration, placed directly in the right column, not inside a frame. Lighter royal folds keep the robe separate from the midnight field, and a royal plane sits behind him. The envelope runs from ivory to gold at the hand. The headline, the two supporting paragraphs, the unverified 150+ and $270M+ figures, and the two calls to action sit in the left column. “Book a meeting” scrolls to `/#book`. “Explore case studies” goes to `/case-studies`.
- The showcase is a short horizontal rail of concept emails for the three fictional brands. The heading is “Selected concept email designs”. A dialog opens the full campaign. The campaigns keep each brand’s own colours.
- Our Philosophy is a two-column section on white. Four operating-principle panels stack on the left. The supplied paragraphs, the emphasised invitation, and “Speak to our team today” sit on the right and scroll to `/#book`. The decorative envelope plane has been removed.
- Services is a midnight two-column section. The left side is the supplied specialisation copy and a compact capability list. The right side is “Excellence demands focus.” and the services outside the practice, each marked with a cross. “Speak to our team today” scrolls to `/#book`.
- Why Dobrevo Emails is a white section. A comparison table sits on the left: seven supplied criteria, a green check for the proposed Dobrevo model, and “Varies” for other agencies. The checks are labelled unverified. The supplied paragraphs and “Speak with our team today” sit on the right.
- Case studies use three expanding pillars. The first is open. Hover or focus opens another and the row keeps its height. Below 980px the pillars stack and each study is fully readable. “Book a meeting” and “See all case studies” sit under the row. The homepage headline is flagged as requiring approval.
- The directory is `/case-studies`. A study is `/case-studies/:slug`. `/work` and `/work/:slug` redirect there. Each study page has a hero, the challenge, the strategy, implementation, illustrative results, the brand’s concept emails, a conclusion, and a booking button back to `/#book`.
- Motion: the figure arrives once, and a narrow highlight crosses the envelope. Sections reveal as they enter. Reduced motion disables all of it. The static frame is the design. Smooth scroll is turned off for reduced motion. No scroll hijacking.

## 6. Navigation

Sticky mast: development banner plus the bar.

- Logo
- Our Philosophy → `/#philosophy`
- Services → `/#services`
- Case Studies → `/#case-studies`
- FAQ → `/#faq`
- Book a meeting → `/#book`

Below 980px the links collapse into a menu. Escape closes it. The directory is linked from the hero (“Explore case studies”), the case studies section, and the footer, not from the bar, so the bar scrolls. The directory address is `/case-studies`.

## 7. Development mode

`site.developmentMode` in `src/config.ts` is `true`.

While it is true:

- `noindex, nofollow` is set in `index.html` and reinforced at runtime.
- A royal banner states that the preview is not for public deployment.
- Sample brands and metrics are flagged.

Do not deploy publicly during this stage. Do not set `developmentMode` to false until `PLACEHOLDERS.md` is cleared.

## 8. Copy rule

Supplied sentences are inserted verbatim. Line breaks and emphasis may change. Wording may not.

Until that copy arrives, open slots are marked `data-copy-slot` and labelled “Supplied copy”. They are not draft marketing.

## 9. Technical decisions

- Vite, React 19, TypeScript, React Router. No framework change.
- Routes: `/`, `/work`, `/work/:slug`, `/legal/:page`.
- Old `/process`, `/about`, `/contact`, and `/careers` redirect to the matching section or home.
- The production build still writes an `index.html` per route so static hosts can open them.
- Replaceable content: `src/config.ts`, `src/content/samples.ts`, `src/content/legal.ts`.
- Sample brands used everywhere: Sable Form, Vesper Room, Orchard Tin.
- Booking calendar is a demonstration. It stores nothing and books nothing.
- Angelo’s portrait is `public/brand/angelo.svg`, a grey silhouette.

## 10. Stage log

### Stage 1

Identity, design system, global chrome, homepage section anchors, sample case studies, draft legal layouts, demonstration calendar. Homepage body copy is intentionally not written.

### Stage 2

Visual direction was briefly revised around a Revenue Engine. That direction was rejected and is no longer in the site. Plus Jakarta Sans and Manrope remain.

### Stage 3

The artistic concept is King Midas and the golden touch. The palette is midnight, royal blue, gold, bronze, ivory, and white. The hero illustration is `public/brand/midas.png`. The mark is the Turning D. Fictional campaign colours are unchanged.

### Stage 4

Hero, showcase, and Our Philosophy now use the supplied copy. The hero figures and the philosophy performance claims stay marked unverified. Nine concept emails live in `src/content/samples.ts` and render from `src/components/Emails.tsx`, with generated concept photographs in `public/brand/campaigns/`. Services, why, case studies, booking, FAQ, and the footer still wait for their supplied copy.

### Stage 5

The palette is deeper midnight, richer royal planes, a vibrant royal accent, and a brighter gold. The Turning D symbol is retired. The logo is a typography-only wordmark, Dobrevo in 800 and Emails in 700. The favicon is a D from that wordmark. King Midas, the section layouts, and the supplied copy are unchanged.

### Stage 6

Section boundaries are straight. Services, Why Dobrevo Emails, and the case studies are written. The case studies are three expanding pillars and a directory at `/case-studies`, with one page per fictional brand. Booking, FAQ, and the footer still wait for their supplied copy.
