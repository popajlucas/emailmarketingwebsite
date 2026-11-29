/**
 * Launch switch. While this is true the site noindexes itself and labels
 * sample brands, illustrative metrics, and placeholder contact details.
 * Do not set this to false until PLACEHOLDERS.md is cleared and the copy
 * in later prompts has been approved.
 */
export const site = {
  name: "Dobrevo Emails",
  shortName: "Dobrevo",
  developmentMode: true,
  description: "Development preview of the Dobrevo Emails website.",
  email: "hello@dobrevoemails.com",
  socials: ["Instagram", "LinkedIn"],
} as const;

export const nav = [
  { href: "/#philosophy", label: "Our Philosophy" },
  { href: "/#services", label: "Services" },
  { href: "/#case-studies", label: "Case Studies" },
  { href: "/#faq", label: "FAQ" },
] as const;

export const bookHref = "/#book";

export const legalLinks = [
  { href: "/legal/privacy", label: "Privacy" },
  { href: "/legal/terms", label: "Terms" },
  { href: "/legal/disclaimer", label: "Disclaimer" },
] as const;

export const legacyRedirects = [
  { from: "/process", to: "/#services" },
  { from: "/about", to: "/#philosophy" },
  { from: "/contact", to: "/#book" },
  { from: "/careers", to: "/" },
] as const;
