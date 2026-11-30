# Placeholders — do not deploy as fact

`site.developmentMode` in `src/config.ts` is `true`. The site sends `noindex, nofollow`. Leave it that way until every line in this file is replaced or explicitly approved.

## Fictional brands

Used in the showcase, the case studies, and the work directory. They are not the hero proof.

| Brand | Sector | Slug | Sample subject line |
| --- | --- | --- | --- |
| Sable Form | Apparel | `sable-form` | Still your size |
| Vesper Room | Fragrance | `vesper-room` | The bottle you opened |
| Orchard Tin | Supplements | `orchard-tin` | Before it runs out |

These are not clients. Do not remove the sample flags until real brands replace them.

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

## Illustrative metrics

Invented for layout. Not results.

| Brand | Figure | Label |
| --- | --- | --- |
| Sable Form | 38% | Illustrative repeat-purchase lift |
| Vesper Room | 4.1× | Illustrative flow revenue versus a template |
| Orchard Tin | 11 days | Illustrative build-up before a peak weekend |

Source: `src/content/samples.ts`.

## Unverified performance claims

Shown in the development preview and labelled unverified. They are not audited results. Verify or replace them before any public deployment.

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
| Email | hello@dobrevoemails.com | Unverified placeholder |
| Instagram | Label only, no URL | Not connected |
| LinkedIn | Label only, no URL | Not connected |
| Phone | None | Missing |
| Address | None | Missing |

## People

Angelo is named because the booking section needs a portrait. `public/brand/angelo.svg` is a grey silhouette. Role, biography, and a real photograph are missing. Do not invent them.

## Booking

`src/components/Booking.tsx` is a demonstration calendar. Choosing a day and “Hold this slot” schedules nothing and sends nothing. A real calendar, host, and confirmation email are not connected.

## Legal

`/legal/privacy`, `/legal/terms`, and `/legal/disclaimer` are section scaffolds. The sentences on those pages say they are drafts. They are not a privacy policy, terms, or disclaimer.

## Copy still to be supplied

These slots are labelled “Supplied copy” in the interface. Do not fill them with invented marketing.

| Slot id | Where |
| --- | --- |
| `services-body` | What We Offer |
| `services-aside` | Services panel |
| `why-body` | Why Dobrevo Emails |
| `cases-intro` | Case studies |
| `book-intro` | Book a Meeting |
| `faq-body` | FAQ |

Section titles already set from the brief, and not to be rewritten unless the brief changes:

- Our Philosophy
- What We Offer — Email Marketing
- Why Dobrevo Emails
- Case Studies
- Book a Meeting
- Frequently Asked Questions
- Book a meeting

## Launch checks

- Replace or approve every row above.
- Set `site.developmentMode` to `false`.
- Remove the robots noindex tag in `index.html`.
- Only then is a public deploy appropriate.
