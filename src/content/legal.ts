export const legalPages = {
  privacy: {
    title: "Privacy policy",
    kicker: "Draft layout",
    sections: ["Who operates the site", "What a booking would collect", "How long it would be kept", "Who to write to"],
  },
  terms: {
    title: "Terms",
    kicker: "Draft layout",
    sections: ["Using the site", "The audit call", "Sample case studies", "Liability"],
  },
  disclaimer: {
    title: "Disclaimer",
    kicker: "Draft layout",
    sections: ["Sample brands", "Illustrative metrics", "Not a client list", "Approved copy"],
  },
} as const;

export type LegalSlug = keyof typeof legalPages;
