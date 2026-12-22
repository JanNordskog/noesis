import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import {
  ArrowRightIcon,
  MatrixIcon,
  SeriesIcon,
  VerbalIcon,
  LogicIcon,
  SpatialIcon,
} from "@/components/brand/icons";
import { CATEGORIES } from "@/lib/categories";
import { site } from "@/lib/site";
import type { Category } from "@/lib/types";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Sådan fungerer IQ-testen – opgavetyper og beregning",
  description:
    "Sådan fungerer Noēsis' IQ-test: 30 kulturneutrale opgaver af fem typer, en blød tidsgrænse på 30 minutter og et resultat med det samme på den almindelige IQ-skala (gennemsnit 100, standardafvigelse 15).",
  alternates: alternates("/how-it-works"),
};

const CAT_ICONS: Record<Category, typeof MatrixIcon> = {
  matrix: MatrixIcon,
  series: SeriesIcon,
  verbal: VerbalIcon,
  logic: LogicIcon,
  spatial: SpatialIcon,
};

export default function HowItWorks() {
  return (
    <section className="container-x max-w-4xl py-12 md:py-16">
      <JsonLd
        data={breadcrumbLd([
          { name: "Forside", path: "/" },
          { name: "Sådan fungerer det", path: "/how-it-works" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        Sådan fungerer det
      </p>
      <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">
        En rigtig test, enkelt forklaret
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-soft">
        Ingen hokuspokus. Her er præcis, hvad der sker, fra du trykker start, til du ser dit tal.
      </p>

      <div className="mt-10 space-y-5">
        {[
          {
            n: "1",
            t: `${site.questionCount} opgaver, fem typer ræsonnement`,
            d: "Du arbejder dig gennem abstrakte matricer, talrækker, verbale analogier, logiske slutninger og rumlige opgaver. Hver type tester en egen side af intelligensen, så ingen enkelt styrke (eller svaghed) afgør dit resultat.",
          },
          {
            n: "2",
            t: "Stigende sværhedsgrad",
            d: "Ligesom i en klinisk test begynder opgaverne let og bliver sværere. De lette bekræfter det grundlæggende, og de svære med flere regler skiller de højere niveauer ad. Hver opgave har en sværhedsvægt på 1, 2 eller 3.",
          },
          {
            n: "3",
            t: `En blød tidsgrænse på ${site.timeLimitMinutes} minutter`,
            d: "Hastighed er en del af den kognitive evne, så der er et ur – men det er tilgivende. Du kan gå frem og tilbage og ændre svar, indtil du afleverer. Løber tiden ud, regner vi på det, du har svaret på.",
          },
          {
            n: "4",
            t: "Åben beregning med det samme",
            d: "Dit vægtede resultat omregnes til et IQ-tal på den almindelige skala (gennemsnit 100, standardafvigelse 15) og vises på normalfordelingen med et kategoridiagram og en forklaring til hver eneste opgave.",
          },
        ].map((s) => (
          <div
            key={s.n}
            className="flex gap-5 rounded-[var(--radius-card)] border-2 border-line bg-white p-6"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-violet font-display text-lg font-black text-white">
              {s.n}
            </span>
            <div>
              <h2 className="font-display text-xl font-bold">{s.t}</h2>
              <p className="mt-1.5 leading-relaxed text-ink-soft">{s.d}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-14 font-display text-2xl font-black">
        De fem opgavetyper
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {CATEGORIES.map((c) => {
          const Icon = CAT_ICONS[c.key];
          return (
            <div
              key={c.key}
              className="rounded-2xl border-2 border-line bg-white p-5"
            >
              <div className="flex items-center gap-3">
                <span
                  className="grid h-10 w-10 place-items-center rounded-xl text-white"
                  style={{ background: c.color }}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold">{c.label}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {c.blurb} <span className="text-ink-soft/70">({c.measures}.)</span>
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-12 rounded-[var(--radius-card)] border-2 border-line bg-paper-deep/50 p-6 text-sm leading-relaxed text-ink-soft">
        Vil du have statistikken bag resultatet?{" "}
        <a href="/da/methodology" className="font-semibold text-violet underline">
          Vores metodeside
        </a>{" "}
        viser præcis, hvordan dine svar bliver til et IQ-tal – inklusive begrænsningerne.
      </div>

      <div className="mt-8">
        <ButtonLink href="/test" size="lg">
          Tag gratis test <ArrowRightIcon className="h-5 w-5" />
        </ButtonLink>
      </div>
    </section>
  );
}
