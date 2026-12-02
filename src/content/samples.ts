export type BrandId = "sable" | "vesper" | "orchard";

export type IllustrativeResult = {
  figure: string;
  label: string;
  detail: string;
  from: number;
  to: number;
  unit: string;
};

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
  overview: string;
  challenge: string;
  strategy: string;
  implementation: string[];
  results: IllustrativeResult[];
  conclusion: string;
  points: string[];
};

export const comparisonCriteria = [
  "Transparent ROI Model",
  "Measurable Results Targeted Within 30–90 Days",
  "Streamlined Onboarding Process",
  "Saves You Time Instead of Taking It",
  "Communication Tailored to Your Needs",
  "Real-Time Performance Tracking for Clients",
  "Reinvests Profits into A-Players",
] as const;

export const sampleStudies: SampleStudy[] = [
  {
    slug: "sable-form",
    brand: "Sable Form",
    brandId: "sable",
    sector: "Apparel",
    title: "Repeat orders, without a discount code",
    subject: "Still your size",
    metric: "38%",
    metricLabel: "Illustrative repeat-purchase lift",
    summary:
      "An illustrative strategy for an apparel label whose second purchase arrived only when a sale did. The programme teaches the cut, confirms the size, and stops paying people to come back.",
    overview:
      "Sable Form is a fictional outerwear label. It sells one coat, in a specific cut, to people who already know their size. The demonstration treats that buyer as the audience, and the second order as the commercial problem.",
    challenge:
      "The first order was healthy. The second waited for a sitewide code. Email was a grid of the whole range, sent to the whole list, so the repeat purchase lived inside the discount. People who had just bought were mailed the same sale as people who had never ordered.",
    strategy:
      "Separate buyers from browsers. After the purchase, write about the cut and the size already chosen, then put that one coat back in front of them. Keep the sale code out of that sequence. Judge the work by repeat purchase among buyers, not by the opens on a blast. The aim of the illustration is a second order that does not depend on a markdown.",
    implementation: [
      "The first post-purchase note confirms the size and says nothing else.",
      "The second note returns one coat. There is no grid and no code.",
      "Browsers who have not bought receive the cut story, not the buyer sequence.",
      "In the model, a sale campaign is held back from anyone inside a 45-day repeat window.",
    ],
    results: [
      {
        figure: "38%",
        label: "Illustrative repeat-purchase lift",
        detail:
          "In the model, repeat purchase among first-time buyers moves from 19% to 26% inside 90 days. That is a 38% lift on the starting rate. The 90 days are the window of the illustration, not a promise.",
        from: 19,
        to: 26,
        unit: "%",
      },
      {
        figure: "34%",
        label: "Illustrative share of email revenue still tied to a code",
        detail:
          "The model starts with 71% of email revenue depending on a discount code, and ends at 34%. Both figures are constructed for the demonstration.",
        from: 71,
        to: 34,
        unit: "%",
      },
    ],
    conclusion:
      "The illustration treats the second order as a continuation of the first, and it takes the discount out of that conversation. Nothing here was measured on a live list.",
    points: [
      "Buyers and browsers are written to separately.",
      "The second email is one coat, not a grid.",
      "The repeat window is kept clear of a sitewide code.",
    ],
  },
  {
    slug: "vesper-room",
    brand: "Vesper Room",
    brandId: "vesper",
    sector: "Fragrance",
    title: "A list that can receive the second bottle",
    subject: "The bottle you opened",
    metric: "4.1×",
    metricLabel: "Illustrative flow revenue versus a template",
    summary:
      "An illustrative repair of a fragrance list that was missing the inbox, followed by a dry-down education flow for the people who had already opened a bottle.",
    overview:
      "Vesper Room is a fictional fragrance house. One bottle, a long dry-down, and a list that had been treated as if delivery were already solved. The demonstration starts with the infrastructure, then writes to the people the infrastructure can actually reach.",
    challenge:
      "Campaigns were being designed for a list that mostly did not see them. Authentication was incomplete, complaints were concentrated, and the people who had bought a bottle received the same template as the people who had only joined. Nothing in the programme explained the hour after the first spray, which is where a second bottle would have to be earned.",
    strategy:
      "Repair authentication and the complaint pattern before any new creative is asked to perform. Then separate buyers from joiners. Buyers receive the dry-down note and a second-bottle prompt. Joiners receive one plain explanation of how to wear it. The seasonal note goes only to people who have already opened a related message. The multiple below is a model against a template flow, not a measured client result.",
    implementation: [
      "Authentication and list hygiene are finished before the new flows are switched on.",
      "One plain note introduces the dry-down. One designed note follows it.",
      "The buyer flow and the joiner flow do not share a template.",
      "The evening campaign is limited to people who opened a related message.",
    ],
    results: [
      {
        figure: "94%",
        label: "Illustrative inbox placement after the hygiene work",
        detail:
          "The model moves inbox placement from 61% to 94%. These are constructed figures for the demonstration, not a reading from a live postmaster tool.",
        from: 61,
        to: 94,
        unit: "%",
      },
      {
        figure: "4.1×",
        label: "Illustrative flow revenue versus a template",
        detail:
          "On the buyer segment only, the model gives the dry-down flow 4.1 times the revenue of the template it replaces. The comparison is internal to the illustration.",
        from: 1,
        to: 4.1,
        unit: "×",
      },
    ],
    conclusion:
      "The illustration refuses to write a better email for a list that cannot receive it. The second bottle is asked for only after the first one has been explained.",
    points: [
      "Infrastructure is repaired before the new creative is judged.",
      "Buyers and joiners do not share a flow.",
      "The 4.1× figure is a model against a template, not a client result.",
    ],
  },
  {
    slug: "orchard-tin",
    brand: "Orchard Tin",
    brandId: "orchard",
    sector: "Supplements",
    title: "Eleven days of notice, not a Friday blast",
    subject: "Before it runs out",
    metric: "11 days",
    metricLabel: "Illustrative notice before a peak weekend",
    summary:
      "An illustrative replenishment programme for a supplements tin. People whose tin is due hear first. The rest of the list is not discounted to manufacture a weekend.",
    overview:
      "Orchard Tin is a fictional supplement sold as a month in a tin. The demonstration is about timing: a refill has a date, and a peak weekend is a poor substitute for that date.",
    challenge:
      "Peaks were a Friday email to everyone, with a code. Someone who had just received a tin was mailed the same offer as someone about to run out. Refills arrived late, and the weekend was doing the work the calendar should have done. The list was being trained to wait for a discount.",
    strategy:
      "Date the tin from the order. Write while some product remains. Three notes, in order: remind, refill, arrive. The peak weekend becomes a sequence for the due segment, not a blast to the file. Buyers who are not due are left out of the offer. An education note explains what the tin is for and does not carry a code. No revenue total is stated, because the illustration is about who is mailed and when.",
    implementation: [
      "A replenishment date is stored from the order, not inferred from a click.",
      "The sequence is remind, then refill, then arrive.",
      "The Friday send is limited to people inside the due window.",
      "The education note covers the three uses of the tin and carries no code.",
    ],
    results: [
      {
        figure: "11 days",
        label: "Illustrative notice before the peak weekend",
        detail:
          "In the model the first note lands 11 days before the peak weekend, while the tin still has days left. The number is a timing choice in the illustration, not a measured lead time.",
        from: 0,
        to: 11,
        unit: " days",
      },
      {
        figure: "41%",
        label: "Illustrative refill rate among subscribers who were due",
        detail:
          "Among the due segment only, the model moves the refill rate from 22% to 41%. People outside that window are not in the denominator. This is not a revenue claim.",
        from: 22,
        to: 41,
        unit: "%",
      },
    ],
    conclusion:
      "The illustration moves the ask to the moment the tin is actually ending, and it leaves the rest of the list alone. The weekend stops being the strategy.",
    points: [
      "The due date comes from the order.",
      "The peak send does not go to the whole list.",
      "The 11 days and the refill rate are a model, not a client result.",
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
