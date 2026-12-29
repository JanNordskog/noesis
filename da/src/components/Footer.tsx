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
    <footer className="mt-24 border-t border-line bg-paper-deep">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <div className="flex items-center gap-2.5">
            <Mark className="h-9 w-9" />
            <span className="font-display text-2xl font-semibold">
              Noēsis
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            {site.tagline} {site.questionCount} opgaver på {site.timeLimitMinutes} minutter.
          </p>
        </div>
        {cols.map((col) => (
          <div key={col.title}>
            <h3 className="font-display text-sm font-semibold">
              {col.title}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={`/da${l.href}`}
                    className="text-sm text-ink-soft hover:text-ink hover:underline"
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
            className="text-ink-soft hover:text-ink hover:underline"
          >
            {l.label}
          </a>
        ))}
      </nav>
      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-ink-soft sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. Resultatet er et skøn og ikke en klinisk diagnose.
          </p>
        </div>
      </div>
    </footer>
  );
}
