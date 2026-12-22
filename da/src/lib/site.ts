export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://noesistest.no/da";

export const site = {
  name: "Noēsis",
  shortName: "Noesis",
  domain: SITE_URL.replace("https://", ""),
  url: SITE_URL,
  locale: "da_DK",
  tagline: "IQ-testen, der faktisk er gratis.",
  description:
    "Tag en gratis IQ-test på dansk: 30 opgaver på cirka 30 minutter. Du får anslået IQ, resultat pr. kategori og svar med forklaring med det samme. Ingen tilmelding eller betaling.",
  questionCount: 30,
  timeLimitMinutes: 30,
  twitter: "@noesisiq",
} as const;

export const nav = [
  { href: "/test", label: "Tag testen" },
  { href: "/hurtigtest", label: "Hurtigtest" },
  { href: "/practice", label: "Øvelser" },
  { href: "/how-it-works", label: "Sådan fungerer det" },
  { href: "/methodology", label: "Metode" },
  { href: "/faq", label: "Spørgsmål og svar" },
] as const;
