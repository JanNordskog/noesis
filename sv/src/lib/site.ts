export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://noesistest.no/sv";

export const site = {
  name: "Noēsis",
  shortName: "Noesis",
  domain: SITE_URL.replace("https://", ""),
  url: SITE_URL,
  locale: "sv_SE",
  tagline: "IQ-testet som faktiskt är gratis.",
  description:
    "Gör ett gratis IQ-test på svenska: 30 uppgifter på cirka 30 minuter. Du får uppskattat IQ, resultat per kategori och svar med förklaring direkt. Ingen registrering eller betalning.",
  questionCount: 30,
  timeLimitMinutes: 30,
  twitter: "@noesisiq",
} as const;

export const nav = [
  { href: "/test", label: "Gör testet" },
  { href: "/snabbtest", label: "Snabbtest" },
  { href: "/practice", label: "Övning" },
  { href: "/how-it-works", label: "Så fungerar det" },
  { href: "/methodology", label: "Metod" },
  { href: "/faq", label: "Vanliga frågor" },
] as const;
