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
    "Gratis IQ-test på svenska: 30 uppgifter på cirka 30 minuter. Uppskattat IQ och svar med förklaring direkt. Ingen registrering eller betalning.",
  questionCount: 30,
  timeLimitMinutes: 30,
} as const;

/** Open Graph locale of every language edition. */
export const OG_LOCALES = ["nb_NO", "sv_SE", "da_DK", "en_GB"];

export const nav = [
  { href: "/test", label: "Gör testet" },
  { href: "/snabbtest", label: "Snabbtest" },
  { href: "/sju-intelligenser", label: "Sju intelligenser" },
  { href: "/practice", label: "Övning" },
  { href: "/how-it-works", label: "Så fungerar det" },
  { href: "/faq", label: "Vanliga frågor" },
] as const;
