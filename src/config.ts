/**
 * Launch switch. While this is true the site noindexes itself and labels
 * sample brands, illustrative metrics, and placeholder contact details.
 * Do not set this to false until PLACEHOLDERS.md is cleared and the copy
 * in later prompts has been approved.
 */
export const business = {
  legalName: "Dobrevo Emails",
  contactEmail: "hello@dobrevo.example",
  registrationNumber: "",
  registeredAddress: "",
  jurisdiction: "",
  phone: "",
} as const;

export const site = {
  name: business.legalName,
  shortName: "Dobrevo",
  developmentMode: true,
  description: "Development preview of the Dobrevo Emails website.",
  email: business.contactEmail,
  socials: [
    { name: "Instagram", href: "" },
    { name: "YouTube", href: "" },
  ],
} as const;

export const nav = [
  { href: "/#philosophy", label: "Our Philosophy" },
  { href: "/#services", label: "Services" },
  { href: "/#case-studies", label: "Case Studies" },
  { href: "/#faq", label: "FAQ" },
] as const;

export const bookHref = "/#book";

export const legalLinks = [
  { href: "/legal/privacy", label: "Privacy Policy" },
  { href: "/legal/terms", label: "Terms and Conditions" },
  { href: "/legal/disclaimer", label: "Disclaimer" },
] as const;

export const legacyRedirects = [
  { from: "/process", to: "/#services" },
  { from: "/about", to: "/#philosophy" },
  { from: "/contact", to: "/#book" },
  { from: "/careers", to: "/" },
] as const;
