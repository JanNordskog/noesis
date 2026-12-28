import { Mark } from "@/components/brand/Logo";
import { LANGUAGES } from "@/lib/languages";
import { site } from "@/lib/site";
import { QUOTIENT_KEYS, pathFor } from "@/lib/quotient-score";
import { QUOTIENTS } from "@/lib/quotients";

const cols = [
  {
    title: "Testen",
    links: [
      { href: "/test", label: "Ta IQ-testen" },
      { href: "/hurtigtest", label: "Hurtigtest" },
      { href: "/how-it-works", label: "Slik fungerer det" },
      { href: "/methodology", label: "Metode" },
    ],
  },
  {
    title: "Lær mer",
    links: [
      { href: "/practice", label: "Øvingsmodus" },
      { href: "/faq", label: "Vanlige spørsmål" },
      { href: "/iq-skala", label: "IQ-skala og kalkulator" },
      { href: "/noesis-vs-mensa", label: "Noēsis vs Mensa" },
      { href: "/om", label: "Om Noēsis" },
      { href: "/#categories", label: "Oppgavetyper" },
      { href: "/#sample", label: "Eksempeloppgave" },
    ],
  },
  {
    title: "Syv intelligenser",
    links: [
      { href: "/sju-intelligenser", label: "Oversikt" },
      ...QUOTIENT_KEYS.map((key) => ({ href: pathFor(key), label: `${QUOTIENTS[key].code}-test` })),
    ],
  },
  {
    title: "Juridisk",
    links: [
      { href: "/privacy", label: "Personvern" },
      { href: "/methodology#disclaimer", label: "Forbehold" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative z-10 mt-24 border-t-2 border-ink bg-grape text-paper">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <div className="flex items-center gap-2.5">
            <Mark className="h-9 w-9" />
            <span className="font-display text-2xl font-semibold">
              No<span className="text-gold">ē</span>sis
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-paper/70">
            {site.tagline} En kulturnøytral kognitiv test du tar på{" "}
            {site.timeLimitMinutes} minutter — uten registrering, uten
            betalingsmur.
          </p>
        </div>
        {cols.map((col) => (
          <div key={col.title}>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-gold">
              {col.title}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-paper/75 transition-colors hover:text-paper"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <nav className="container-x flex flex-wrap gap-x-5 gap-y-2 pb-8 text-sm">
        {LANGUAGES.map((l) => (
          <a
            key={l.code}
            href={l.url}
            hrefLang={l.code}
            lang={l.code}
            className="text-paper/75 transition-colors hover:text-paper"
          >
            {l.label}
          </a>
        ))}
      </nav>
      <div className="border-t border-paper/15">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-paper/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. For underholdning og
            selvinnsikt — ikke en klinisk diagnose.
          </p>
          <p>Laget for nysgjerrige hoder.</p>
        </div>
      </div>
    </footer>
  );
}
