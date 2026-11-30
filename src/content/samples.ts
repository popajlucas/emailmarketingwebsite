export type BrandId = "sable" | "vesper" | "orchard";

export type SampleStudy = {
  slug: string;
  brand: string;
  brandId: BrandId;
  sector: string;
  title: string;
  subject: string;
  metric: string;
  metricLabel: string;
  summary: string;
  points: string[];
};

export const sampleStudies: SampleStudy[] = [
  {
    slug: "sable-form",
    brand: "Sable Form",
    brandId: "sable",
    sector: "Apparel",
    title: "The order after the first",
    subject: "Still your size",
    metric: "38%",
    metricLabel: "Illustrative repeat-purchase lift",
    summary:
      "Demonstration layout for a fictional apparel label. The figure is invented so the page has a metric to design around.",
    points: [
      "Sample post-purchase sequence, written as a layout, not a client result.",
      "One product in the second email, instead of a grid.",
      "A peak weekend is out of scope for this sample.",
    ],
  },
  {
    slug: "vesper-room",
    brand: "Vesper Room",
    brandId: "vesper",
    sector: "Fragrance",
    title: "The click that stayed warm",
    subject: "The bottle you opened",
    metric: "4.1×",
    metricLabel: "Illustrative flow revenue versus a template",
    summary:
      "Demonstration layout for a fictional fragrance brand. Welcome, cart, and browse flows are shown as a system, with an invented multiple.",
    points: [
      "Sample split between people who bought and people who only joined.",
      "A plain email before a designed one.",
      "No claim is made that a real list produced this multiple.",
    ],
  },
  {
    slug: "orchard-tin",
    brand: "Orchard Tin",
    brandId: "orchard",
    sector: "Supplements",
    title: "A weekend with a plan",
    subject: "Before it runs out",
    metric: "11 days",
    metricLabel: "Illustrative build-up before a peak weekend",
    summary:
      "Demonstration layout for a fictional supplements brand. The peak program is a sequence, and the timing figure is illustrative.",
    points: [
      "Sample tease, offer, and a separate Monday.",
      "Cold subscribers and repeat buyers are not mailed the same way.",
      "The revenue this would imply is intentionally not stated.",
    ],
  },
];

export function studyBySlug(slug: string | undefined) {
  return sampleStudies.find((study) => study.slug === slug);
}

export type CampaignKind =
  | "retention"
  | "launch"
  | "welcome"
  | "education"
  | "seasonal"
  | "promotion";

export type Campaign = {
  id: string;
  brandId: BrandId;
  brand: string;
  kind: CampaignKind;
  subject: string;
  kicker: string;
  headline: string;
  body: string;
  cta: string;
  image: string;
  imageAlt: string;
};

export const campaigns: Campaign[] = [
  {
    id: "sable-still",
    brandId: "sable",
    brand: "Sable Form",
    kind: "retention",
    subject: "Still your size",
    kicker: "The coat, again",
    headline: "Still your size",
    body: "The coat from the last order is still the one. Same cut. The second introduction is the one you do not pay twice for.",
    cta: "Return to it",
    image: "/brand/campaigns/sable-coat.jpg",
    imageAlt: "Concept photograph of a dark overcoat with a rust lining, made for the fictional brand Sable Form.",
  },
  {
    id: "sable-cut",
    brandId: "sable",
    brand: "Sable Form",
    kind: "launch",
    subject: "The cut is back",
    kicker: "A new arrival",
    headline: "One coat. No grid.",
    body: "Sable Form is introducing the cut on its own. No carousel. The cloth is the argument.",
    cta: "See the cut",
    image: "/brand/campaigns/sable-coat.jpg",
    imageAlt: "Concept photograph of a dark overcoat with a rust lining, made for the fictional brand Sable Form.",
  },
  {
    id: "sable-welcome",
    brandId: "sable",
    brand: "Sable Form",
    kind: "welcome",
    subject: "You are on the list",
    kicker: "Welcome",
    headline: "We will not send you a catalogue.",
    body: "One letter when there is something worth wearing. The list is short on purpose.",
    cta: "Stay for the next cut",
    image: "/brand/campaigns/sable-coat.jpg",
    imageAlt: "Concept photograph of a dark overcoat with a rust lining, made for the fictional brand Sable Form.",
  },
  {
    id: "vesper-bottle",
    brandId: "vesper",
    brand: "Vesper Room",
    kind: "retention",
    subject: "The bottle you opened",
    kicker: "A second note",
    headline: "The bottle you opened",
    body: "A second note for the person who looked, and left. The bottle stays specific. The list does the rest.",
    cta: "See the bottle",
    image: "/brand/campaigns/vesper-bottle.jpg",
    imageAlt: "Concept photograph of a green glass perfume bottle with a gold cap, made for the fictional brand Vesper Room.",
  },
  {
    id: "vesper-note",
    brandId: "vesper",
    brand: "Vesper Room",
    kind: "education",
    subject: "What the dry-down does",
    kicker: "How to wear it",
    headline: "Wait for the dry-down.",
    body: "The first minute is the introduction. The hour after is the reason the bottle exists. Wear it on skin, not on a scarf.",
    cta: "Read the note",
    image: "/brand/campaigns/vesper-bottle.jpg",
    imageAlt: "Concept photograph of a green glass perfume bottle with a gold cap, made for the fictional brand Vesper Room.",
  },
  {
    id: "vesper-evening",
    brandId: "vesper",
    brand: "Vesper Room",
    kind: "seasonal",
    subject: "For the evening you kept",
    kicker: "This week",
    headline: "One evening. One bottle.",
    body: "Vesper Room is not a set. If the week has one dinner worth dressing for, this is the bottle that goes with you.",
    cta: "Keep the evening",
    image: "/brand/campaigns/vesper-bottle.jpg",
    imageAlt: "Concept photograph of a green glass perfume bottle with a gold cap, made for the fictional brand Vesper Room.",
  },
  {
    id: "orchard-out",
    brandId: "orchard",
    brand: "Orchard Tin",
    kind: "retention",
    subject: "Before it runs out",
    kicker: "A refill, on time",
    headline: "Before it runs out",
    body: "The tin is a month, not a mood. This note arrives while there is still some left, which is the only useful time to send it.",
    cta: "Refill the tin",
    image: "/brand/campaigns/orchard-tin.jpg",
    imageAlt: "Concept photograph of a charcoal tin with an ochre lid, made for the fictional brand Orchard Tin.",
  },
  {
    id: "orchard-plan",
    brandId: "orchard",
    brand: "Orchard Tin",
    kind: "promotion",
    subject: "The weekend has a plan",
    kicker: "A peak, in order",
    headline: "The weekend is a sequence.",
    body: "Remind. Refill. Arrive. Orchard Tin does not shout at the whole list on Friday. The people who are due a tin hear it first.",
    cta: "See the plan",
    image: "/brand/campaigns/orchard-tin.jpg",
    imageAlt: "Concept photograph of a charcoal tin with an ochre lid, made for the fictional brand Orchard Tin.",
  },
  {
    id: "orchard-how",
    brandId: "orchard",
    brand: "Orchard Tin",
    kind: "education",
    subject: "What the tin is for",
    kicker: "A plain explanation",
    headline: "Three uses. One tin.",
    body: "Morning, the long afternoon, and the day you travel. The tin is built for a rhythm, which is why the email is a list and not a banner.",
    cta: "Read the three",
    image: "/brand/campaigns/orchard-tin.jpg",
    imageAlt: "Concept photograph of a charcoal tin with an ochre lid, made for the fictional brand Orchard Tin.",
  },
];

export function campaignsFor(brandId: BrandId) {
  return campaigns.filter((campaign) => campaign.brandId === brandId);
}
