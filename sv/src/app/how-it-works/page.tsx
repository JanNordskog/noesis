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
  title: "Så fungerar IQ-testet – uppgiftstyper och poängberäkning",
  description:
    "Så fungerar Noēsis IQ-test: 30 kulturneutrala uppgifter av fem typer, en mjuk tidsgräns på 30 minuter och ett direkt resultat på den vanliga IQ-skalan (medelvärde 100, standardavvikelse 15).",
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
          { name: "Hem", path: "/" },
          { name: "Så fungerar det", path: "/how-it-works" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        Så fungerar det
      </p>
      <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">
        Ett riktigt test, enkelt förklarat
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-soft">
        Inget hokuspokus. Här är exakt vad som händer från att du trycker på start tills du ser din siffra.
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
            d: "Snabbhet är en del av den kognitiva förmågan, så det finns en klocka – men den är förlåtande. Du kan gå fram och tillbaka och ändra svar tills du lämnar in. Tar tiden slut räknar vi på det du har svarat på.",
          },
          {
            n: "4",
            t: "Direkt och öppen poängberäkning",
            d: "Ditt viktade resultat räknas om till ett IQ-tal på den vanliga skalan (medelvärde 100, standardavvikelse 15) och visas mot normalfördelningen, med ett kategoridiagram och en förklaring till varje uppgift.",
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
        De fem uppgiftstyperna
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
        Vill du ha statistiken bakom poängen?{" "}
        <a href="/sv/methodology" className="font-semibold text-violet underline">
          Vår metodsida
        </a>{" "}
        visar exakt hur dina svar blir ett IQ-tal – inklusive begränsningarna.
      </div>

      <div className="mt-8">
        <ButtonLink href="/test" size="lg">
          Gör gratis test <ArrowRightIcon className="h-5 w-5" />
        </ButtonLink>
      </div>
    </section>
  );
}
