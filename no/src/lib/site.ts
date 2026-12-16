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
    "Ta en helt gratis IQ-test — 30 kulturnøytrale oppgaver med umiddelbare resultater og full kategorioversikt. Ingen registrering, ingen e-post, ingen betalingsmur.",
  questionCount: 30,
  timeLimitMinutes: 30,
  twitter: "@noesisiq",
} as const;

export const nav = [
  { href: "/test", label: "Ta testen" },
  { href: "/practice", label: "Øving" },
  { href: "/how-it-works", label: "Slik fungerer det" },
  { href: "/methodology", label: "Metode" },
  { href: "/faq", label: "Vanlige spørsmål" },
] as const;
