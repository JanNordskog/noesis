export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://en.noesistest.no";

export const site = {
  name: "Noēsis",
  shortName: "Noesis",
  domain: new URL(SITE_URL).hostname,
  url: SITE_URL,
  tagline: "The free IQ test that's actually free.",
  description:
    "Free IQ test with your result right away: 30 questions, an estimated IQ and explained answers. No email, no payment and no sign-up needed.",
  questionCount: 30,
  timeLimitMinutes: 30,
} as const;

export const nav = [
  { href: "/test", label: "Take the test" },
  { href: "/quick-test", label: "Quick test" },
  { href: "/seven-intelligences", label: "Seven intelligences" },
  { href: "/practice", label: "Practice" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/faq", label: "FAQ" },
] as const;
