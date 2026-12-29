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
  title: "Så fungerar IQ-testet: uppgifter och poäng",
  description:
    "Så fungerar Noēsis IQ-test: 30 uppgifter av fem typer, en mjuk tidsgräns på 30 minuter och direkt resultat på IQ-skalan med medelvärde 100.",
  path: "/how-it-works",
});

export default function HowItWorks() {
  return (
    <section className="container-x max-w-4xl py-12 md:py-16">
      <JsonLd
        data={breadcrumbLd([
          { name: "Hem", path: "/" },
          { name: "Så fungerar det", path: "/how-it-works" },
        ])}
      />
      <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
        Så fungerar IQ-testet
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-soft">
        Det här händer från att du startar testet tills du får resultatet.
      </p>

      <div className="mt-10 space-y-5">
        {[
          {
            n: "1",
            t: `${site.questionCount} uppgifter, fem typer av resonemang`,
            d: "Du arbetar dig igenom abstrakta matriser, talserier, verbala analogier, logiska slutledningar och rumsliga pussel. Varje typ prövar en egen sida av intelligensen, så ingen enskild styrka (eller svaghet) avgör ditt resultat.",
          },
          {
            n: "2",
            t: "Stigande svårighetsgrad",
            d: "Precis som i ett kliniskt test börjar uppgifterna lätt och blir svårare. De lätta bekräftar grunderna, och de svåra med flera regler skiljer de högre nivåerna åt. Varje uppgift har svårighetsvikten 1, 2 eller 3.",
          },
          {
            n: "3",
            t: `En mjuk tidsgräns på ${site.timeLimitMinutes} minuter`,
            d: "Klockan räknar ner medan du svarar. Du kan gå fram och tillbaka och ändra svar tills du lämnar in. Tar tiden slut räknar vi på det du har svarat på.",
          },
          {
            n: "4",
            t: "Direkt och öppen poängberäkning",
            d: "Ditt viktade resultat räknas om till ett IQ-tal på den vanliga skalan (medelvärde 100, standardavvikelse 15) och visas mot normalfördelningen, med antal rätt i varje kategori och en förklaring till varje uppgift.",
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
        De fem uppgiftstyperna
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
        Vill du ha statistiken bakom poängen?{" "}
        <Link href="/methodology" className="font-semibold text-accent underline">
          Vår metodsida
        </Link>{" "}
        visar exakt hur dina svar blir ett IQ-tal och vilka begränsningar talet har.
      </div>

      <div className="mt-8">
        <ButtonLink href="/test" size="lg">
          Gör gratis test
        </ButtonLink>
      </div>
    </section>
  );
}
