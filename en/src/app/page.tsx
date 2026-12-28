import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import Link from "next/link";
import { QUOTIENT_KEYS, pathFor } from "@/lib/quotient-score";
import { QUOTIENTS } from "@/lib/quotients";
import { ButtonLink } from "@/components/ui/Button";
import {
  ConstellationMind,
  FreeStamp,
  Blob,
} from "@/components/brand/illustrations";
import {
  ArrowRightIcon,
  CheckIcon,
  XIcon,
  MatrixIcon,
  SeriesIcon,
  VerbalIcon,
  LogicIcon,
  SpatialIcon,
  SparkIcon,
} from "@/components/brand/icons";
import { Stem } from "@/components/test/Stem";
import { CATEGORIES } from "@/lib/categories";
import { FAQS } from "@/lib/faq";
import { QUESTIONS } from "@/lib/questions";
import { site } from "@/lib/site";
import type { Category } from "@/lib/types";
import { JsonLd, faqLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = { alternates: alternates("/") };

const CAT_ICONS: Record<Category, typeof MatrixIcon> = {
  matrix: MatrixIcon,
  series: SeriesIcon,
  verbal: VerbalIcon,
  logic: LogicIcon,
  spatial: SpatialIcon,
};

export default function Home() {
  const sample = QUESTIONS.find((q) => q.id === "m3")!;
  return (
    <>
      <JsonLd data={faqLd(FAQS.slice(0, 4))} />

      {/* ---------------- Hero ---------------- */}
      <section className="container-x relative pt-10 md:pt-16">
        <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-gold px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide">
              <SparkIcon className="h-4 w-4" /> No sign-up · No paywall
            </span>
            <h1 className="mt-5 font-display text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">
              The free IQ test that&apos;s{" "}
              <span className="ink-underline">actually free.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">
              {site.questionCount} culture-fair questions. One honest score with
              a full cognitive breakdown — delivered the second you finish. No
              email, no $20 surprise, no nonsense.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href="/test" size="lg">
                Take the free test
                <ArrowRightIcon className="h-5 w-5" />
              </ButtonLink>
              <ButtonLink href="/quick-test" size="lg" variant="secondary">
                Quick 5-minute test
              </ButtonLink>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink-soft">
              {["Instant full results", "~30 minutes", "Works on any device"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <CheckIcon className="h-4 w-4 text-mint" /> {t}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="relative">
            <Blob className="absolute -right-10 -top-6 -z-10 h-72 w-72 opacity-10" />
            <ConstellationMind className="h-auto w-full" />
            <div className="absolute -bottom-2 left-2 animate-float">
              <FreeStamp className="h-24 w-24 drop-shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- The contrast strip ---------------- */}
      <section className="container-x mt-20">
        <div className="rounded-[var(--radius-card)] border-2 border-ink bg-grape p-7 text-paper shadow-[var(--shadow-pop)] md:p-10">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Most &ldquo;free&rdquo; IQ tests aren&apos;t.
          </h2>
          <p className="mt-3 max-w-2xl text-paper/75">
            You take a 40-minute test, type in your email, and then — surprise —
            a paywall asks for $19.99 to unlock the score you just earned. We
            built Noēsis as the opposite of that.
          </p>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            <Compare
              tone="bad"
              title="Typical IQ sites"
              points={[
                "Hide your score behind a paywall",
                "Force an email or account",
                "Sneaky recurring subscriptions",
                "Inflate scores to upsell you",
              ]}
            />
            <Compare
              tone="good"
              title="Noēsis"
              points={[
                "Full score + breakdown, free",
                "No email, no account, ever",
                "Nothing to cancel — it's just free",
                "Honest, transparent scoring",
              ]}
            />
          </div>
        </div>
      </section>

      {/* ---------------- How it works ---------------- */}
      <section className="container-x mt-20">
        <SectionHeading
          eyebrow="Three steps"
          title="From curious to your number in minutes"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              n: "01",
              t: "Answer 30 questions",
              d: "Five reasoning types, getting progressively harder. Skip and revisit freely before you submit.",
            },
            {
              n: "02",
              t: "We score it instantly",
              d: "Your weighted result maps onto the standard IQ scale (mean 100, SD 15) right in your browser.",
            },
            {
              n: "03",
              t: "See your full profile",
              d: "Your estimated IQ, where you sit on the bell curve, a category radar, and every answer explained.",
            },
          ].map((s) => (
            <div
              key={s.n}
              className="rounded-[var(--radius-card)] border-2 border-line bg-white p-6 transition-transform hover:-translate-y-1"
            >
              <div className="font-display text-3xl font-black text-violet/30">
                {s.n}
              </div>
              <h3 className="mt-2 font-display text-xl font-bold">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Categories ---------------- */}
      <section id="categories" className="container-x mt-20 scroll-mt-24">
        <SectionHeading
          eyebrow="What we measure"
          title="Five kinds of reasoning"
          sub="A balanced test draws on more than one ability. Here's what each section taps into."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => {
            const Icon = CAT_ICONS[c.key];
            return (
              <div
                key={c.key}
                className="group rounded-[var(--radius-card)] border-2 border-line bg-white p-6"
              >
                <span
                  className="grid h-12 w-12 place-items-center rounded-2xl text-white transition-transform group-hover:scale-110"
                  style={{ background: c.color }}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">{c.label}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  {c.blurb}
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-ink-soft/70">
                  Measures: {c.measures}
                </p>
              </div>
            );
          })}
          <div className="flex flex-col justify-center rounded-[var(--radius-card)] border-2 border-dashed border-violet bg-violet/5 p-6">
            <p className="font-display text-lg font-bold">Ready to try one?</p>
            <p className="mt-1 text-sm text-ink-soft">
              Here&apos;s a real question from the test.
            </p>
            <ButtonLink href="#sample" variant="ghost" className="mt-3 self-start px-0">
              See a sample <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ---------------- Sample question ---------------- */}
      <section id="sample" className="container-x mt-20 scroll-mt-24">
        <div className="grid items-center gap-8 rounded-[var(--radius-card)] border-2 border-ink bg-white p-7 shadow-[var(--shadow-pop)] md:grid-cols-2 md:p-10">
          <div>
            <SectionHeading
              eyebrow="Sample question"
              title="Which tile completes the grid?"
              align="left"
            />
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              This is a Raven&apos;s-style abstract reasoning item — the kind
              psychologists consider the purest measure of fluid intelligence
              because it needs no language or learned knowledge.
            </p>
            <details className="group mt-5 rounded-2xl border-2 border-line bg-paper-deep/40 p-4">
              <summary className="cursor-pointer list-none font-semibold text-violet">
                Reveal the answer &amp; reasoning →
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {sample.explanation}
              </p>
            </details>
            <ButtonLink href="/test" className="mt-6">
              Take the full test <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
          </div>
          <div className="rounded-2xl border-2 border-line bg-paper p-5">
            <Stem grid={sample.grid!} cols={sample.gridCols ?? 3} />
          </div>
        </div>
      </section>

      {/* ---------------- Score meaning ---------------- */}
      <section id="iq-scale" className="container-x mt-20 scroll-mt-24">
        <SectionHeading
          eyebrow="Your result"
          title="What does an IQ score mean?"
          sub="The IQ scale has a mean of 100 and a standard deviation of 15. About half of all people score between 90 and 109."
        />
        <div className="mx-auto mt-8 max-w-3xl overflow-x-auto rounded-[var(--radius-card)] border-2 border-line bg-white">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">IQ score, level and share of the population</caption>
            <thead className="border-b-2 border-line font-display">
              <tr>
                <th scope="col" className="px-5 py-3">IQ score</th>
                <th scope="col" className="px-5 py-3">Level</th>
                <th scope="col" className="px-5 py-3">Share of people</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-ink-soft">
              {[
                ["130 and above", "Very high", "about 2%"],
                ["120–129", "Well above average", "about 7%"],
                ["110–119", "Above average", "about 16%"],
                ["90–109", "Average", "about 50%"],
                ["80–89", "Below average", "about 16%"],
                ["Below 80", "Low", "about 9%"],
              ].map(([score, level, share]) => (
                <tr key={score}>
                  <th scope="row" className="px-5 py-3 font-semibold text-ink">{score}</th>
                  <td className="px-5 py-3">{level}</td>
                  <td className="px-5 py-3">{share}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-ink-soft">
          The shares follow from the normal distribution. An online test gives
          an estimate with a margin of error, not a diagnosis.{" "}
          <Link href="/iq-scale" className="font-semibold text-violet underline">
            Look up what any IQ score means
          </Link>
          {", "}
          <Link href="/methodology" className="font-semibold text-violet underline">
            see how we calculate the score
          </Link>
          , or{" "}
          <Link href="/practice" className="font-semibold text-violet underline">
            practise IQ questions with answers
          </Link>{" "}
          first.
        </p>
      </section>

      {/* ---------------- The other six ---------------- */}
      <section className="container-x mt-20">
        <SectionHeading
          eyebrow="More than IQ"
          title="Six other sides of you"
          sub="Short self-assessments about emotions, people, adversity, morals, your body and technology. They rest on your own answers and are not validated psychological tests."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {QUOTIENT_KEYS.map((key) => (
            <Link
              key={key}
              href={pathFor(key)}
              className="rounded-[var(--radius-card)] border-2 border-line bg-white p-6 transition-transform hover:-translate-y-1"
            >
              <span className="font-display text-3xl font-black text-violet">{QUOTIENTS[key].code}</span>
              <h3 className="mt-2 font-display text-lg font-bold">{QUOTIENTS[key].name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{QUOTIENTS[key].short}</p>
            </Link>
          ))}
        </div>
        <div className="mt-6 text-center">
          <ButtonLink href="/seven-intelligences" variant="secondary">
            Read about all seven
          </ButtonLink>
        </div>
      </section>

      {/* ---------------- FAQ teaser ---------------- */}
      <section className="container-x mt-20">
        <SectionHeading eyebrow="Good to know" title="Questions, answered" />
        <div className="mx-auto mt-8 max-w-3xl divide-y divide-line rounded-[var(--radius-card)] border-2 border-line bg-white">
          {FAQS.slice(0, 4).map((f) => (
            <details key={f.q} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
                {f.q}
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-line text-ink-soft transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-6 text-center">
          <ButtonLink href="/faq" variant="secondary">
            Read all FAQs
          </ButtonLink>
        </div>
      </section>

      {/* ---------------- Final CTA ---------------- */}
      <section className="container-x mt-20">
        <div className="relative overflow-hidden rounded-[var(--radius-card)] border-2 border-ink bg-violet p-10 text-center text-white shadow-[var(--shadow-pop)]">
          <Blob className="absolute -left-10 -top-12 h-56 w-56 opacity-20" color="#fff" />
          <Blob className="absolute -bottom-16 -right-10 h-64 w-64 opacity-10" color="#fff" />
          <h2 className="relative font-display text-3xl font-black sm:text-4xl">
            Find your number.
          </h2>
          <p className="relative mx-auto mt-3 max-w-md text-white/85">
            Thirty questions. One honest score. Zero catches.
          </p>
          <div className="relative mt-6 flex justify-center">
            <ButtonLink
              href="/test"
              size="lg"
              variant="secondary"
              className="border-white"
            >
              Start the free IQ test
              <ArrowRightIcon className="h-5 w-5" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

/* ----------------------------- helpers ----------------------------- */

function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : ""}>
      <span className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        {eyebrow}
      </span>
      <h2 className="mt-2 font-display text-3xl font-black leading-tight sm:text-4xl">
        {title}
      </h2>
      {sub && <p className="mt-3 text-ink-soft">{sub}</p>}
    </div>
  );
}

function Compare({
  tone,
  title,
  points,
}: {
  tone: "good" | "bad";
  title: string;
  points: string[];
}) {
  const good = tone === "good";
  return (
    <div
      className={`rounded-2xl border-2 p-5 ${good ? "border-mint bg-mint/10" : "border-paper/20 bg-paper/5"}`}
    >
      <h3 className="font-display text-lg font-bold text-paper">{title}</h3>
      <ul className="mt-3 space-y-2.5">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-2.5 text-sm text-paper/85">
            <span
              className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${good ? "bg-mint text-grape" : "bg-coral text-white"}`}
            >
              {good ? <CheckIcon className="h-3.5 w-3.5" /> : <XIcon className="h-3.5 w-3.5" />}
            </span>
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}
