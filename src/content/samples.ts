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
