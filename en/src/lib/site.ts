export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://noesis-iq.com";

export const site = {
  name: "Noēsis",
  shortName: "Noesis",
  domain: "noesis-iq.com",
  url: SITE_URL,
  tagline: "The free IQ test that's actually free.",
  description:
    "Take a genuinely free IQ test — 30 culture-fair questions, instant full results with a per-category breakdown. No sign-up, no email, no paywall.",
  questionCount: 30,
  timeLimitMinutes: 30,
  twitter: "@noesisiq",
} as const;

export const nav = [
  { href: "/test", label: "Take the test" },
  { href: "/practice", label: "Practice" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/methodology", label: "Methodology" },
  { href: "/faq", label: "FAQ" },
] as const;
