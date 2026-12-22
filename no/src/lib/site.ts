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
    "Ta en gratis IQ-test på norsk: 30 oppgaver på rundt 30 minutter. Du får estimert IQ, resultat per kategori og svar med forklaring med en gang. Ingen registrering eller betaling.",
  questionCount: 30,
  timeLimitMinutes: 30,
  twitter: "@noesisiq",
} as const;

export const nav = [
  { href: "/test", label: "Ta testen" },
  { href: "/hurtigtest", label: "Hurtigtest" },
  { href: "/practice", label: "Øving" },
  { href: "/how-it-works", label: "Slik fungerer det" },
  { href: "/methodology", label: "Metode" },
  { href: "/faq", label: "Vanlige spørsmål" },
] as const;
