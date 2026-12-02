# Business setup

Temporary business values live in one place: `src/business` is exported from `src/config.ts`.

| What | Where | Current value |
| --- | --- | --- |
| Legal name | `business.legalName` | Dobrevo Emails |
| Public email | `business.contactEmail` and `site.email` | hello@dobrevo.example |
| Registration number | `business.registrationNumber` | empty |
| Registered address | `business.registeredAddress` | empty |
| Jurisdiction | `business.jurisdiction` | empty |
| Phone | `business.phone` | empty |
| Instagram | `site.socials` | name only, `href` empty |
| YouTube | `site.socials` | name only, `href` empty |
| Angelo portrait | `public/brand/angelo.svg` and `bookingConfig.avatar` | grey silhouette |
| Host, duration, slots | `src/booking/config.ts` | see `BOOKING_SETUP.md` |
| Privacy draft | `src/content/legal.ts`, route `/legal/privacy` | draft |
| Terms draft | `src/content/legal.ts`, route `/legal/terms` | draft |
| Disclaimer draft | `src/content/legal.ts`, route `/legal/disclaimer` | draft |

Empty social `href` values are not links. Put a full `https` URL in `href` when the account exists. Do not point them at another brand’s accounts.

Do not invent a registration number, address, phone number, or jurisdiction. Leave the field empty until it is confirmed. The legal pages print “Not confirmed” for an empty field.

The footer, the mailto link, and the legal draft pages read these values. Change them here rather than in the components.

`site.developmentMode` stays `true` until `PLACEHOLDERS.md` is cleared. That flag keeps `noindex` and the preview banner. It is not a password.
