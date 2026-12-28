import { Mark } from "@/components/brand/Logo";
import { LANGUAGES } from "@/lib/languages";
import { site } from "@/lib/site";
import { QUOTIENT_KEYS, pathFor } from "@/lib/quotient-score";
import { QUOTIENTS } from "@/lib/quotients";

const cols = [
  {
    title: "The test",
    links: [
      { href: "/test", label: "Take the IQ test" },
      { href: "/quick-test", label: "Quick test" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/methodology", label: "Methodology" },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/practice", label: "Practice mode" },
      { href: "/faq", label: "FAQ" },
      { href: "/iq-scale", label: "IQ scale and calculator" },
      { href: "/noesis-vs-mensa", label: "Noēsis vs Mensa" },
      { href: "/about", label: "About Noēsis" },
      { href: "/#categories", label: "Question types" },
      { href: "/#sample", label: "Sample question" },
    ],
  },
  {
    title: "Seven intelligences",
    links: [
      { href: "/seven-intelligences", label: "Overview" },
      ...QUOTIENT_KEYS.map((key) => ({ href: pathFor(key), label: `${QUOTIENTS[key].code} test` })),
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/methodology#disclaimer", label: "Disclaimer" },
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
            {site.tagline} A culture-fair cognitive test you can take in{" "}
            {site.timeLimitMinutes} minutes — no sign-up, no paywall.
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
            © {new Date().getFullYear()} {site.name}. For entertainment &
            self-insight — not a clinical diagnosis.
          </p>
          <p>Made for curious minds.</p>
        </div>
      </div>
    </footer>
  );
}
