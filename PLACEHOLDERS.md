# Placeholders — do not deploy as fact

`site.developmentMode` in `src/config.ts` is `true`. The site sends `noindex, nofollow`. Leave it that way until every line in this file is replaced or explicitly approved.

## Fictional brands

Used in the showcase, the homepage pillars, and `/case-studies`. They are not the hero proof. `/work` redirects to `/case-studies`.

| Brand | Sector | Slug | Sample subject line |
| --- | --- | --- | --- |
| Sable Form | Apparel | `sable-form` | Still your size |
| Vesper Room | Fragrance | `vesper-room` | The bottle you opened |
| Orchard Tin | Supplements | `orchard-tin` | Before it runs out |

These are not clients. The development banner is what identifies them in the preview. Do not present them as clients when that banner is removed.

Their colours inside the email art (rust, green, ochre) are sample-brand colours, not the Dobrevo palette.

The lines inside those emails are concept campaign copy for the demonstration layouts. They are not supplied website copy and not client work.

Nine concept campaigns are defined in `src/content/samples.ts` and drawn by `src/components/Emails.tsx`.

| Id | Brand | Kind | Subject |
| --- | --- | --- | --- |
| `sable-still` | Sable Form | Retention | Still your size |
| `sable-cut` | Sable Form | Launch | The cut is back |
| `sable-welcome` | Sable Form | Welcome | You are on the list |
| `vesper-bottle` | Vesper Room | Retention | The bottle you opened |
| `vesper-note` | Vesper Room | Education | What the dry-down does |
| `vesper-evening` | Vesper Room | Seasonal | For the evening you kept |
| `orchard-out` | Orchard Tin | Retention | Before it runs out |
| `orchard-plan` | Orchard Tin | Promotion | The weekend has a plan |
| `orchard-how` | Orchard Tin | Education | What the tin is for |

Concept photographs, generated for these fictional brands and not client work:

| File | What it shows |
| --- | --- |
| `public/brand/campaigns/sable-coat.jpg` | Dark overcoat, rust lining |
| `public/brand/campaigns/vesper-bottle.jpg` | Green glass bottle, gold cap |
| `public/brand/campaigns/orchard-tin.jpg` | Charcoal tin, ochre lid |

Each brand currently reuses one photograph across its three layouts. The layouts differ. The pictures are not product photography from a real shoot, and they are not the reference campaigns attached to the brief.

External assets that would raise the campaigns further, when a real or licensed source exists:

- Sable Form: the coat worn, a second garment, cloth detail.
- Vesper Room: the bottle with a brand label, an evening scene, a second product.
- Orchard Tin: a printed label, contents, a second tin or pouch.

Do not scrape those from other brands.

## Demonstration case studies

Fictional scenarios in `src/content/samples.ts`. Every figure is a model. Do not publish them as client results. The preview banner covers the directory and the study pages. There is no separate badge on those pages.

| Brand | Headline | Illustrative figures |
| --- | --- | --- |
| Sable Form | Repeat orders, without a discount code | Repeat purchase 19% to 26% (a 38% lift) inside a 90-day model. Discount-tied email revenue 71% to 34%. |
| Vesper Room | A list that can receive the second bottle | Inbox placement 61% to 94%. Buyer-flow revenue 4.1× a template flow. |
| Orchard Tin | Eleven days of notice, not a Friday blast | 11 days of notice before the peak. Refill rate among the due segment 22% to 41%. |

The homepage headline “They wanted results, we gave it to them.” is supplied and is kept for this private preview. It needs genuine supporting case studies before public use. It is not a public claim about these fictional studies. The eyebrow above it is “Our Case Studies”.

The same generated photographs are reused on the pillars and the study pages. Worn garments, labelled packaging, and a second product per brand are still the external assets that would raise them.

## Unverified operating model

The comparison table is a proposed Dobrevo Emails model. The checks are not audited. The 30–90 day row is a target in the supplied criterion, not a guarantee.

While `site.developmentMode` is true, every row shows a green tick under Dobrevo Emails and a red cross under Other agencies. That pair is a private demonstration so the comparison can be reviewed visually. It is not a verified finding about other agencies. The screen-reader caption says so. Setting `developmentMode` to false replaces the red cross with the word “Varies”. Do not turn the preview off, and do not deploy, until each negative comparison is either substantiated or replaced with an accurate description of the difference in operating models.

- Transparent ROI Model
- Measurable Results Targeted Within 30–90 Days
- Streamlined Onboarding Process
- Saves You Time Instead of Taking It
- Communication Tailored to Your Needs
- Real-Time Performance Tracking for Clients
- Reinvests Profits into A-Players

The Why Dobrevo paragraphs compare the practice with “other agencies”. That comparison is supplied copy. It is not a survey of competitors.

SMS is not listed as an excluded service. The scope of SMS, including whether it is a complementary retention channel in the pricing model, is unconfirmed and must be decided before any public description of it.

## Illustrative metrics

The figures above replace the earlier layout-only metrics. They are still invented. Source: `src/content/samples.ts`.

## Unverified performance claims

Shown in the development preview without an inline badge. The banner at the top of every page, and this file, are what identify them. They are not audited results. Verify or replace them before any public deployment.

Hero, split into two figures, wording kept:

- Trusted by 150+ brands
- $270M+ generated for our clients

Our Philosophy, inside the supplied paragraphs:

- “We've helped generate millions of dollars in email ROI”
- “turned email into the top sales channel for our clients”
- “designed industry-leading retention systems”

## Contact

| Item | Current value | Status |
| --- | --- | --- |
| Email | hello@dobrevo.example | Reserved example. Replace in `src/config.ts` |
| Instagram | Name and icon, no URL | Not connected |
| YouTube | Name and icon, no URL | Not connected |
| Phone | None | Do not invent one |
| Address | None | Do not invent one |
| Registration | None | Do not invent one |
| Jurisdiction | None | Do not invent one |

## People

Angelo is named because the booking section needs a portrait. `public/brand/angelo.svg` is a grey circular silhouette. It is not a photograph. Role, biography, and a real photograph are missing. Do not invent them. Replace the file at the same path, or change `avatar` in `src/booking/config.ts`.

## Booking

`src/components/Booking.tsx` runs a demonstration. Date, time, time zone, the qualification form, review, and the confirmation screen are interactive. Nothing is scheduled, emailed, or stored. The confirmation says so. `fail@example.com` is a development hook that shows the error state. The production confirmation sentences live in `src/booking/config.ts` and must not be shown as a real booking until a provider creates the appointment and sends the email. See `BOOKING_SETUP.md`.

## Legal

`/legal/privacy`, `/legal/terms`, and `/legal/disclaimer` are drafts inside the site chrome. They name the unconfirmed business fields. They are not a privacy policy, terms, or disclaimer, and they do not claim compliance.

## Copy still to be supplied

The booking introduction and the FAQ answers from Prompt 4 are now on the page. Do not invent further marketing.

Section titles already set from the brief, and not to be rewritten unless the brief changes:

- Our Philosophy
- What we offer / Email Marketing
- Why Dobrevo Emails / We aren't another run-of-the-mill agency
- They wanted results, we gave it to them.
- Book a Meeting
- Frequently Asked Questions
- Book a meeting

## Launch checks

- Replace or approve every row above.
- Replace the demonstration red crosses, or substantiate them. Turning `developmentMode` off switches those cells to “Varies” and does not by itself make the comparison publishable.
- Connect a real scheduling provider, confirmation email, and calendar invitation. See `BOOKING_SETUP.md`.
- Replace `hello@dobrevo.example`, add real social URLs, and confirm the legal identity in `BUSINESS_SETUP.md`.
- Replace the legal drafts with approved text.
- Replace Angelo’s silhouette when a photograph exists.
- Set `site.developmentMode` to `false`.
- Remove the robots noindex tag in `index.html`.
- Only then is a public deploy appropriate. The preview banner and `noindex` are not an access control.
