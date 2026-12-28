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
    "Gratis IQ-test på dansk: 30 opgaver på cirka 30 minutter. Anslået IQ og svar med forklaring med det samme. Ingen tilmelding eller betaling.",
  questionCount: 30,
  timeLimitMinutes: 30,
} as const;

/** Open Graph locale of every language edition. */
export const OG_LOCALES = ["nb_NO", "sv_SE", "da_DK", "en_GB"];

export const nav = [
  { href: "/test", label: "Tag testen" },
  { href: "/hurtigtest", label: "Hurtigtest" },
  { href: "/syv-intelligenser", label: "Syv intelligenser" },
  { href: "/practice", label: "Øvelser" },
  { href: "/how-it-works", label: "Sådan fungerer det" },
  { href: "/faq", label: "Spørgsmål og svar" },
] as const;
