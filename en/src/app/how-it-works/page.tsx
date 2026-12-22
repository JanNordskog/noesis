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
  title: "How the IQ Test Works — Question Types & Scoring Explained",
  description:
    "How the Noēsis IQ test works: 30 culture-fair questions across five reasoning types, a soft 30-minute timer, and an instant deviation-IQ score (mean 100, SD 15) with a full breakdown.",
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
          { name: "Home", path: "/" },
          { name: "How it works", path: "/how-it-works" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        How it works
      </p>
      <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">
        A real test, explained plainly
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-soft">
        No mystery, no smoke and mirrors. Here&apos;s exactly what happens from
        the moment you press start to the moment you see your number.
      </p>

      <div className="mt-10 space-y-5">
        {[
          {
            n: "1",
            t: `${site.questionCount} questions, five reasoning types`,
            d: "You'll work through abstract matrices, number series, verbal analogies, logical deductions and spatial puzzles. Each type probes a different facet of intelligence, so no single strength (or weakness) decides your score.",
          },
          {
            n: "2",
            t: "Progressive difficulty",
            d: "Like a clinical test, questions start gentle and get harder. Easy items confirm the basics; hard, multi-rule items are what separate the higher score bands. Each question carries a difficulty weight of 1, 2 or 3.",
          },
          {
            n: "3",
            t: `A soft ${site.timeLimitMinutes}-minute timer`,
            d: "Speed is part of cognitive ability, so there's a timer — but it's forgiving. You can move back and forth and change answers until you submit. If time runs out, we score what you've answered.",
          },
          {
            n: "4",
            t: "Instant, transparent scoring",
            d: "Your weighted performance is converted to a deviation IQ on the standard scale (mean 100, standard deviation 15) and shown against the bell curve, with a category radar and an explanation for every single question.",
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
        The five question types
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
        Want the statistics behind the score? Our{" "}
        <a href="/methodology" className="font-semibold text-violet underline">
          methodology page
        </a>{" "}
        shows the exact mapping from your answers to an IQ number — including its
        limits.
      </div>

      <div className="mt-8">
        <ButtonLink href="/test" size="lg">
          Take the free test <ArrowRightIcon className="h-5 w-5" />
        </ButtonLink>
      </div>
    </section>
  );
}
