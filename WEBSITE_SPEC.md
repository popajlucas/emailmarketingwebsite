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
- Rhythm: one midnight landing (hero and the email gallery), white philosophy, midnight services, white differentiation, midnight case studies, white booking, ivory FAQ, midnight footer.
- Section boundaries are straight and horizontal. The diagonal shear is retired, and the corner wedges that used to meet a section edge are gone. Geometric planes stay inside the hero illustration column and inside the footer. Hatches stay inside their section. Principle-panel corners stay inside the panels. The hero and the email gallery are the exception: they share one midnight field and have no join. A hairline separates the white booking section from the ivory FAQ.
- Buttons: 12px radius, tall, weight 800. Primary is electric gold with a bronze base, midnight text, and a chevron. Secondary is an outline, without the chevron. Hover lifts and advances the chevron when motion is allowed. Focus shows a midnight outline plus a gold ring.
- Every meeting button links to `/#book`.
- Hero artwork is the King Midas illustration, placed directly in the right column, not inside a frame. Lighter royal folds keep the robe separate from the midnight field, and the royal planes sit behind him, inside the art column. The envelope runs from ivory to gold at the hand. The headline, the two supporting paragraphs, the unverified 150+ and $270M+ figures, and the two calls to action sit in the left column. The figures share one baseline, with the descriptions underneath. “e-commerce” is kept on one line. “Book a meeting” scrolls to `/#book`. “Explore case studies” goes to `/case-studies`.
- The email gallery is the bottom of that same midnight landing, not a separate band. It runs the full viewport width. Concept emails sit edge to edge, about 312px tall on a laptop, with the first and last designs cropped by the screen. A short “Drag to see more” line sits above them. Mouse drag, touch swipe, trackpad, and arrow keys move the row. The scrollbar is hidden. A click that is not a drag opens the campaign. The campaigns keep each brand’s own colours. There is no showcase heading, caption, or card.
- Our Philosophy is a two-column section on white. Four operating-principle panels stack on the left. The supplied paragraphs, the emphasised invitation, and “Speak to our team today” sit on the right and scroll to `/#book`. The decorative envelope plane has been removed.
- Services is one midnight composition. The left side is the supplied specialisation copy and a compact capability list. “Excellence demands focus.” and the excluded services sit in the same field, without a separate card. Each exclusion has a red cross. “Speak to our team today” scrolls to `/#book`.
- Why Dobrevo Emails is a white section. A comparison table sits on the left: seven supplied criteria, a midnight-and-gold Dobrevo column, and an Other agencies column. While `developmentMode` is true the preview shows a green tick and a red cross on every row. That is a demonstration state. When `developmentMode` is false the other-agencies cell falls back to “Varies”, so the crosses cannot ship as an unqualified claim by turning the preview off. The 30–90 day row stays a target. The supplied paragraphs and “Speak with our team today” sit on the right.
- Case studies open with the eyebrow “Our Case Studies” and the supplied headline. Three pillars share the Dobrevo palette: midnight for a closed pillar, royal blue with a gold rule for the open one. The open pillar is about three fifths of the row and the other two about one fifth each. A closed pillar shows the product image and the brand name, set horizontally. Hover, focus, or a click opens another pillar. The row keeps its height. Below 980px the pillars stack and each study is fully readable. “Book a meeting” and “See all case studies” sit under the row. The headline still needs real case studies before public use. That requirement is recorded in `PLACEHOLDERS.md`, not as a badge on the page.
- The directory is `/case-studies`. A study is `/case-studies/:slug`. `/work` and `/work/:slug` redirect there. Each study page has a hero, the challenge, the strategy, implementation, illustrative results, the brand’s concept emails, a conclusion, and a booking button back to `/#book`.
- Book a Meeting is a white two-column section. The demonstration calendar is on the left and stays sticky on a large screen during date and time selection. Angelo’s grey silhouette, the supplied audit copy, and the eight qualification points are on the right. On a narrow screen the order is avatar, headings, paragraphs, calendar, then the qualification list. The flow is date, time, details, review, and a demonstration confirmation. It creates no appointment, sends no email, and stores nothing. See `BOOKING_SETUP.md`.
- The FAQ is an ivory accordion of the five supplied questions. All start collapsed. One question stays open at a time. The heading sits on the left on a wide screen and above the accordion on a narrow one.
- The footer is midnight. It closes with the supplied headline, the gold phrase “most profitable revenue stream”, and “Book a meeting”. Under that: the wordmark and “We write emails people buy from.”, the page links, contact, and unconfigured Instagram and YouTube. The year is generated. Privacy Policy, Terms and Conditions, and the existing disclaimer draft are linked. A royal plane stays inside the footer.
- Type: Plus Jakarta Sans and Manrope stay. Eyebrows are 0.84rem, weight 700. The wordmark is 1.68rem. Navigation links are 1.05rem, weight 700. Hero support copy is 1.22rem at 1.65 line height. Operating-principle titles are 1.5rem and their descriptions 1.08rem. Comparison headers and case-study headlines sit a step above body copy. Small gold text on ivory is still avoided.
- Motion: the figure arrives once, and a narrow highlight crosses the envelope. Sections reveal as they enter. The gallery drag can ease out with a short, restrained glide. The FAQ answer opens with a short height transition. Reduced motion disables the glide, the reveal, the pillar transition, and the FAQ transition. The static frame is the design. Smooth scroll is turned off for reduced motion. Vertical page scrolling is not captured by the gallery. Anchor targets sit below the sticky mast.

## 6. Navigation

Sticky mast: development banner plus the bar.

- Logo
- Our Philosophy → `/#philosophy`
- Services → `/#services`
- Case Studies → `/#case-studies`
- FAQ → `/#faq`
- Book a meeting → `/#book`

The wordmark is typography only, set at 1.68rem, with the links at 1.05rem and a gold booking button. The bar stays a single line on desktop. Below 980px the links collapse into a menu. Escape closes it. The directory is linked from the hero (“Explore case studies”), the case studies section, and the footer, not from the bar, so the bar scrolls. The directory address is `/case-studies`.

## 7. Development mode

`site.developmentMode` in `src/config.ts` is `true`.

While it is true:

- `noindex, nofollow` is set in `index.html` and reinforced at runtime.
- A royal banner states that the preview is not for public deployment. That banner is the identification for sample brands, unverified figures, and the demonstration comparison. The designed sections do not repeat it as inline badges.
- The comparison table’s red crosses exist only in this preview. See `PLACEHOLDERS.md`.

Do not deploy publicly during this stage. Do not set `developmentMode` to false until `PLACEHOLDERS.md` is cleared.

## 8. Copy rule

Supplied sentences are inserted verbatim. Line breaks and emphasis may change. Wording may not.

Until that copy arrives, open slots are marked `data-copy-slot` and labelled “Supplied copy”. They are not draft marketing.

## 9. Technical decisions

- Vite, React 19, TypeScript, React Router. No framework change.
- Routes: `/`, `/case-studies`, `/case-studies/:slug`, `/legal/:page`. `/work` and `/work/:slug` redirect to the case-study routes.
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

### Stage 7

The email gallery is now the full-width continuation of the midnight hero: no heading, no cards, no captions, drag and arrow keys, hidden scrollbar. Philosophy panels, the navigation, and the supporting type are heavier. Services is one midnight field, with red crosses on the exclusions. The comparison table uses green ticks and red crosses as a development-only demonstration, and falls back to “Varies” when development mode is off. Case-study pillars use the Dobrevo palette at about 60/20/20, with the eyebrow “Our Case Studies”. Inline development badges are removed from the composition. The preview banner, `noindex`, and `PLACEHOLDERS.md` still carry that identification.

### Stage 8

Booking, the FAQ, and the footer are written. The booking calendar is a demonstration with a replaceable mock provider. The FAQ is the five supplied questions. The footer is the closing conversion, the navigation, and the legal line. `BOOKING_SETUP.md` and `BUSINESS_SETUP.md` record what still has to be connected. The site is still not for public deployment.
