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
  title: "Sådan fungerer IQ-testen: opgaver og point",
  description:
    "Sådan fungerer Noēsis' IQ-test: 30 opgaver af fem typer, en blød tidsgrænse på 30 minutter og straks resultat på IQ-skalaen med gennemsnit 100.",
  path: "/how-it-works",
});

export default function HowItWorks() {
  return (
    <section className="container-x max-w-4xl py-12 md:py-16">
      <JsonLd
        data={breadcrumbLd([
          { name: "Forside", path: "/" },
          { name: "Sådan fungerer det", path: "/how-it-works" },
        ])}
      />
      <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
        Sådan fungerer IQ-testen
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-soft">
        Det sker der, fra du starter testen, til du får resultatet.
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
            d: "Uret tæller ned, mens du svarer. Du kan gå frem og tilbage og ændre svar, indtil du afleverer. Løber tiden ud, regner vi på det, du har svaret på.",
          },
          {
            n: "4",
            t: "Åben beregning med det samme",
            d: "Dit vægtede resultat omregnes til et IQ-tal på den almindelige skala (gennemsnit 100, standardafvigelse 15) og vises på normalfordelingen med antal rigtige i hver kategori og en forklaring til hver eneste opgave.",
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
        De fem opgavetyper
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
        Vil du have statistikken bag resultatet?{" "}
        <Link href="/methodology" className="font-semibold text-accent underline">
          Vores metodeside
        </Link>{" "}
        viser præcis, hvordan dine svar bliver til et IQ-tal, og hvilke begrænsninger tallet har.
      </div>

      <div className="mt-8">
        <ButtonLink href="/test" size="lg">
          Tag gratis test
        </ButtonLink>
      </div>
    </section>
  );
}
