import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import {
} from "@/components/brand/icons";
import { CATEGORIES } from "@/lib/categories";
import { site } from "@/lib/site";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Slik fungerer IQ-testen: oppgaver og poeng",
  description:
    "Se hvordan IQ-testen er bygget opp: 30 oppgaver, fem typer resonnering, 30 minutters tidsgrense og poengberegning på skalaen med snitt 100.",
  path: "/how-it-works",
});

export default function HowItWorks() {
  return (
    <section className="container-x max-w-4xl py-12 md:py-16">
      <JsonLd
        data={breadcrumbLd([
          { name: "Hjem", path: "/" },
          { name: "Slik fungerer det", path: "/how-it-works" },
        ])}
      />
      <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
        Slik fungerer IQ-testen
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-soft">
        Dette skjer fra du starter testen til du får resultatet.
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
            t: `Tidsgrense på ${site.timeLimitMinutes} minutter`,
            d: "Klokken teller ned mens du svarer. Du kan gå frem og tilbake og endre svar helt til du leverer. Går tiden ut, regner vi ut det du har svart på.",
          },
          {
            n: "4",
            t: "Slik regnes resultatet ut",
            d: "Din vektede prestasjon gjøres om til en avviks-IQ på den vanlige skalaen (gjennomsnitt 100, standardavvik 15) og vises mot normalfordelingen, sammen med antall riktige i hver kategori og en forklaring til hver oppgave.",
          },
        ].map((s) => (
          <div
            key={s.n}
            className="flex gap-4"
          >
            <span className="w-6 shrink-0 text-xl font-bold text-ink-soft">{s.n}.</span>
            <div>
              <h2 className="font-display text-xl font-bold">{s.t}</h2>
              <p className="mt-1.5 leading-relaxed text-ink-soft">{s.d}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-14 font-display text-2xl font-bold">
        De fem oppgavetypene
      </h2>
      <dl className="mt-4 divide-y divide-line border-y border-line">
        {CATEGORIES.map((c) => (
          <div key={c.key} className="gap-6 py-4 sm:grid sm:grid-cols-[14rem_1fr]">
            <dt className="font-semibold">{c.label}</dt>
            <dd className="mt-1 text-ink-soft sm:mt-0">
              {c.blurb} ({c.measures}.)
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 leading-relaxed text-ink-soft">
        Vil du ha statistikken bak poengsummen?{" "}
        <Link href="/methodology" className="font-semibold text-accent underline">
          Metodesiden vår
        </Link>{" "}
        viser den nøyaktige veien fra svarene dine til et IQ-tall, og hvilke begrensninger tallet har.
      </div>

      <div className="mt-8">
        <ButtonLink href="/test" size="lg">
          Ta gratis test
        </ButtonLink>
      </div>
    </section>
  );
}
