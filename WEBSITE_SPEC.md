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

Avoid: generic SaaS templates, bento grids, pill-shaped cards, unnecessary gradients, neon glow, stock photography, glassmorphism, repetitive cards, random floating decoration, unnecessary icons, generic 3D, envelopes, paper planes.

## 4. Brand identity

Decided in stage 1. See the palette and type below. Assets live in `public/brand/`.

### Artistic concept

The Revenue Engine. Email is treated as a mechanism: plates of communication go into a bore, a cam turns, and a column of commercial performance comes out. The idea lives in the artwork, the mark, and the motion. It is not a headline.

### The mark

Name: the Engine D. A geometric D whose counter is a bore with a piston slot, so the letter is also the machine. It is not an envelope.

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
| Ink | `#0C1018` | Dominant dark |
| Ink raised | `#1A2333` | Panels and the engine coat |
| Ink mid | `#2C3A50` | Forward planes in the artwork |
| Bone | `#F3EEE4` | Main light background |
| Bone deep | `#E7E0D2` | Secondary paper in the artwork |
| White | `#FBF8F2` | Alternate light sections |
| Signal | `#FF4A22` | Accent for the mark, emphasis, metrics, buttons |
| Signal deep | `#C42E12` | The weight under primary buttons |
| Signal hover | `#FF6A40` | Button hover |
| Signal text | `#9E240C` | Small accent text on light backgrounds |
| Brass | `#D4A85A` | Gauges, rules, the development banner |
| Text | `#12141A` | Body on light |
| Muted | `#5E5A53` | Secondary text on light |
| On dark | `#F6F3EC` | Primary text on ink |
| On dark muted | `#C4BEB4` | Secondary text on ink |
| Success | `#1F7A46` | Confirmation |
| Error | `#C62828` | Errors, when forms need them |

Button label text is Ink on Signal, which clears contrast. Signal on Ink also clears contrast for small text. Signal on Bone is reserved for large display type.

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

- Content width: 1280px.
- Full-bleed section backgrounds, container aligned inside.
- Rhythm: Ink hero, Bone showcase, White philosophy, Ink services, Bone why, White case studies, Ink booking, Bone FAQ, Ink footer.
- Transitions: an asymmetric shear between major bands. Direction alternates.
- Buttons: 12px radius, tall, weight 800. Primary is Signal with a deep base. Secondary is an outline. Hover lifts when motion is allowed. Focus shows an Ink outline plus a Signal ring.
- Every meeting button links to `/#book`.
- Hero artwork is `src/components/Engine.tsx`: a figure whose coat is the machine. Email plates enter a bore. A column rises on the other side. The showcase below holds the campaign layouts. The hero does not repeat them.
- Motion: the cam turns, the piston travels, the column eases, and sections reveal as they enter. Reduced motion disables all of it. The static frame is the design. Smooth scroll is turned off for reduced motion. No scroll hijacking.

## 6. Navigation

Sticky mast: development banner plus the bar.

- Logo
- Our Philosophy → `/#philosophy`
- Services → `/#services`
- Case Studies → `/#case-studies`
- FAQ → `/#faq`
- Book a meeting → `/#book`

Below 980px the links collapse into a menu. Escape closes it. The directory itself is linked from the case studies section and the footer, not from the bar, so the bar scrolls.

## 7. Development mode

`site.developmentMode` in `src/config.ts` is `true`.

While it is true:

- `noindex, nofollow` is set in `index.html` and reinforced at runtime.
- A brass banner states that the preview is not for public deployment.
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

Visual direction revised around the Revenue Engine after review. Plus Jakarta Sans and Manrope replace Syne and Outfit. The hero is original engine artwork. Campaign layouts in the showcase are concept designs, still labelled as samples. Homepage section copy remains unwritten.
