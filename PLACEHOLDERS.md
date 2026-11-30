# Placeholders — do not deploy as fact

`site.developmentMode` in `src/config.ts` is `true`. The site sends `noindex, nofollow`. Leave it that way until every line in this file is replaced or explicitly approved.

## Fictional brands

Used in the hero, the showcase, the credibility row, and the case studies.

| Brand | Sector | Slug | Sample subject line |
| --- | --- | --- | --- |
| Sable Form | Apparel | `sable-form` | Still your size |
| Vesper Room | Fragrance | `vesper-room` | The bottle you opened |
| Orchard Tin | Supplements | `orchard-tin` | Before it runs out |

These are not clients. Do not remove the sample flags until real brands replace them.

Their colours inside the email art (rust, green, ochre) are sample-brand colours, not the Dobrevo palette.

The lines inside those emails (“The coat from the last order…”, “A second note…”, “The weekend is a sequence…”) are concept campaign copy for the demonstration layouts. They are not supplied website copy and not client work.

The garments, bottle, and tin are vector concept illustrations. Real product photography would replace them when the brands are real.

## Illustrative metrics

Invented for layout. Not results.

| Brand | Figure | Label |
| --- | --- | --- |
| Sable Form | 38% | Illustrative repeat-purchase lift |
| Vesper Room | 4.1× | Illustrative flow revenue versus a template |
| Orchard Tin | 11 days | Illustrative build-up before a peak weekend |

Source: `src/content/samples.ts`.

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
| `hero-headline` | Homepage H1 |
| `hero-body` | Hero |
| `showcase-heading` | Showcase H2 |
| `showcase-body` | Credibility bridge |
| `philosophy-body` | Our Philosophy |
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
