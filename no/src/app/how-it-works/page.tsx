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
  title: "Slik fungerer IQ-testen — oppgavetyper og poengberegning forklart",
  description:
    "Slik fungerer Noēsis-IQ-testen: 30 kulturnøytrale oppgaver fordelt på fem typer resonnering, en myk 30-minutters tidsgrense, og en umiddelbar avviks-IQ (gjennomsnitt 100, SD 15) med full oversikt.",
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
          { name: "Hjem", path: "/" },
          { name: "Slik fungerer det", path: "/how-it-works" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        Slik fungerer det
      </p>
      <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">
        En ekte test, forklart enkelt
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-soft">
        Ingen mystikk, ingen røyk og speil. Her er nøyaktig hva som skjer fra
        det øyeblikket du trykker start til du ser tallet ditt.
      </p>

      <div className="mt-10 space-y-5">
        {[
          {
            n: "1",
            t: `${site.questionCount} oppgaver, fem typer resonnering`,
            d: "Du jobber deg gjennom abstrakte matriser, tallrekker, verbale analogier, logiske deduksjoner og romlige puslespill. Hver type tester en ulik side av intelligensen, så ingen enkelt styrke (eller svakhet) avgjør resultatet ditt.",
          },
          {
            n: "2",
            t: "Stigende vanskelighetsgrad",
            d: "Som i en klinisk test starter oppgavene lett og blir vanskeligere. Lette oppgaver bekrefter det grunnleggende; vanskelige oppgaver med flere regler er det som skiller de høyere nivåene. Hver oppgave har en vanskelighetsvekt på 1, 2 eller 3.",
          },
          {
            n: "3",
            t: `En myk tidsgrense på ${site.timeLimitMinutes} minutter`,
            d: "Hastighet er en del av kognitiv evne, så det finnes en tidtaker — men den er forsonende. Du kan gå frem og tilbake og endre svar helt til du leverer. Går tiden ut, regner vi ut det du har svart på.",
          },
          {
            n: "4",
            t: "Umiddelbar, åpen poengberegning",
            d: "Din vektede prestasjon gjøres om til en avviks-IQ på den vanlige skalaen (gjennomsnitt 100, standardavvik 15) og vises mot normalfordelingen, med et kategoridiagram og en forklaring til hver eneste oppgave.",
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
        De fem oppgavetypene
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
        Vil du ha statistikken bak poengsummen?{" "}
        <a href="/methodology" className="font-semibold text-violet underline">
          Metodesiden vår
        </a>{" "}
        viser den nøyaktige veien fra svarene dine til et IQ-tall — inkludert
        begrensningene.
      </div>

      <div className="mt-8">
        <ButtonLink href="/test" size="lg">
          Ta gratis test <ArrowRightIcon className="h-5 w-5" />
        </ButtonLink>
      </div>
    </section>
  );
}
