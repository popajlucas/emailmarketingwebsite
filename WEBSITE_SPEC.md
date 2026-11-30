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

### The mark

Name: the Turning D. A geometric D whose lower rim is gold, so the letter itself carries the touch. It is not a crown, and it is not an envelope.

Files:

- `public/brand/logo-horizontal.svg` — primary horizontal logo, for light backgrounds
- `public/brand/logo-on-light.svg` — light-background variation
- `public/brand/logo-on-dark.svg` — dark-background variation
- `public/brand/logo-mono.svg` — monochrome
- `public/brand/symbol.svg` — standalone symbol in Signal
- `public/brand/symbol-mono.svg` — monochrome symbol
- `public/brand/favicon.svg` and `public/favicon.svg`

The live logo is `src/components/Logo.tsx`, using the same path as the SVG files, set in Plus Jakarta Sans.

### Colour

| Role | Hex | Use |
| --- | --- | --- |
| Midnight | `#101C33` | Dominant dark background, button label text |
| Royal | `#223D66` | Layered planes, the development banner, secondary surfaces |
| Midnight raised | `#1A3054` | Depth between midnight and royal |
| Ivory | `#F8F4E9` | Main light background |
| Ivory deep | `#E7E0CC` | Secondary paper in supporting graphics |
| White | `#FFFFFF` | Alternate light sections |
| Gold | `#E5B849` | Primary accent: buttons, emphasis, metrics, the touch |
| Bronze | `#A8792D` | Illustration shading, rules, the weight under buttons |
| Gold hover | `#F0CC6E` | Button hover |
| Bronze text | `#5C4212` | Small accent text on ivory. Bright gold fails there |
| Text | `#101C33` | Body on light |
| Muted | `#3E4C63` | Secondary text on light |
| On dark | `#F8F4E9` | Primary text on midnight |
| On dark muted | `#C5D0E2` | Secondary text on midnight |
| Success | `#1F7A46` | Confirmation |
| Error | `#C62828` | Errors, when forms need them |

Button labels are midnight on gold. Gold on midnight is used for large emphasis and for small text on dark sections. Small accent text on ivory uses bronze text, because gold on ivory does not clear contrast. Gold is reserved for the touch, the buttons, selected emphasis, and the mark's rim.

### Type

- Headings and buttons: Plus Jakarta Sans, 800. Loaded latin 600, 700, and 800.
- Body and navigation: Manrope, 400 and 600, with 700 available.

| Style | Size | Notes |
| --- | --- | --- |
| Hero headline | `clamp(3.1rem, 5.5vw, 4.9rem)` | Plus Jakarta 800, tracking `-0.03em`, line-height `1.02` |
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
- Rhythm: midnight hero, ivory showcase, white philosophy, midnight services, ivory why, white case studies, midnight booking, ivory FAQ, midnight footer.
- Transitions: an asymmetric shear between major bands. Direction alternates.
- Buttons: 12px radius, tall, weight 800. Primary is gold with a bronze base and midnight text. Secondary is an outline. Hover lifts when motion is allowed. Focus shows a midnight outline plus a gold ring.
- Every meeting button links to `/#book`.
- Hero artwork is the King Midas illustration, placed directly in the right column, not inside a frame. Lighter royal folds keep the robe separate from the midnight field, and a royal plane sits behind him. The envelope runs from ivory to gold at the hand. The headline, the two supporting paragraphs, the unverified 150+ and $270M+ figures, and the two calls to action sit in the left column. “Book a meeting” scrolls to `/#book`. “Explore case studies” goes to `/work`.
- The showcase is a short horizontal rail of concept emails for the three fictional brands. The heading is “Selected concept email designs”. A dialog opens the full campaign. The campaigns keep each brand’s own colours.
- Our Philosophy is a two-column section on white. Four operating-principle panels stack on the left. The supplied paragraphs, the emphasised invitation, and “Speak to our team today” sit on the right and scroll to `/#book`. The decorative envelope plane has been removed. Light sections still carry gold edges on the diagonal cuts and gold rules on the case-study cards. Gold stays on the accent, the cuts, and the results.
- Motion: the figure arrives once, and a narrow highlight crosses the envelope. Sections reveal as they enter. Reduced motion disables all of it. The static frame is the design. Smooth scroll is turned off for reduced motion. No scroll hijacking.

## 6. Navigation

Sticky mast: development banner plus the bar.

- Logo
- Our Philosophy → `/#philosophy`
- Services → `/#services`
- Case Studies → `/#case-studies`
- FAQ → `/#faq`
- Book a meeting → `/#book`

Below 980px the links collapse into a menu. Escape closes it. The directory is linked from the hero (“Explore case studies”), the case studies section, and the footer, not from the bar, so the bar scrolls.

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
