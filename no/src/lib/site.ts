export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://noesistest.no";

export const site = {
  name: "Noēsis",
  shortName: "Noesis",
  domain: new URL(SITE_URL).hostname,
  url: SITE_URL,
  locale: "nb_NO",
  tagline: "Den gratis IQ-testen som faktisk er gratis.",
  description:
    "Gratis IQ-test på norsk med resultat med en gang. 30 oppgaver, estimert IQ og svar med forklaring. Ingen e-post, ingen betaling, ingen registrering.",
  questionCount: 30,
  timeLimitMinutes: 30,
} as const;

/** Open Graph locale of every language edition. */
export const OG_LOCALES = ["nb_NO", "sv_SE", "da_DK", "en_GB"];

export const nav = [
  { href: "/test", label: "Ta testen" },
  { href: "/hurtigtest", label: "Hurtigtest" },
  { href: "/sju-intelligenser", label: "Syv intelligenser" },
  { href: "/practice", label: "Øving" },
  { href: "/how-it-works", label: "Slik fungerer det" },
  { href: "/faq", label: "Vanlige spørsmål" },
] as const;
