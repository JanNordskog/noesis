import { Mark } from "@/components/brand/Logo";
import { LANGUAGES } from "@/lib/languages";
import { site } from "@/lib/site";
import { QUOTIENT_KEYS, pathFor } from "@/lib/quotient-score";
import { QUOTIENTS } from "@/lib/quotients";

const cols = [
  {
    title: "Testen",
    links: [
      { href: "/test", label: "Tag IQ-testen" },
      { href: "/hurtigtest", label: "Hurtigtest" },
      { href: "/how-it-works", label: "Sådan fungerer det" },
      { href: "/methodology", label: "Metode" },
    ],
  },
  {
    title: "Læs mere",
    links: [
      { href: "/practice", label: "Øvetilstand" },
      { href: "/faq", label: "Spørgsmål og svar" },
      { href: "/iq-skala", label: "IQ-skala og beregner" },
      { href: "/noesis-vs-mensa", label: "Noēsis eller Mensa" },
      { href: "/om", label: "Om Noēsis" },
      { href: "/#categories", label: "Opgavetyper" },
      { href: "/#sample", label: "Eksempelopgave" },
    ],
  },
  {
    title: "Syv intelligenser",
    links: [
      { href: "/syv-intelligenser", label: "Oversigt" },
      ...QUOTIENT_KEYS.map((key) => ({ href: pathFor(key), label: `${QUOTIENTS[key].code}-test` })),
    ],
  },
  {
    title: "Juridisk",
    links: [
      { href: "/privacy", label: "Privatliv" },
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
            {site.tagline} En kulturneutral kognitiv test, du tager på{" "}
            {site.timeLimitMinutes} minutter – uden tilmelding, uden betalingsmur.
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
                    href={`/da${l.href}`}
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
            © {new Date().getFullYear()} {site.name}. Til underholdning og selvindsigt – ikke en klinisk diagnose.
          </p>
          <p>Lavet til nysgerrige hoveder.</p>
        </div>
      </div>
    </footer>
  );
}
