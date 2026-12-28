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
              <SparkIcon className="h-4 w-4" /> Ingen registrering · Ingen
              betalingsmur
            </span>
            <h1 className="mt-5 font-display text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">
              Den gratis IQ-testen som{" "}
              <span className="ink-underline">faktisk er gratis.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">
              {site.questionCount} kulturnøytrale oppgaver. Én ærlig poengsum med
              full kognitiv oversikt — levert i det sekundet du er ferdig. Ingen
              e-post, ingen overraskelse på 200 kroner, intet tull.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href="/test" size="lg">
                Ta gratis test
                <ArrowRightIcon className="h-5 w-5" />
              </ButtonLink>
              <ButtonLink href="/hurtigtest" size="lg" variant="secondary">
                Hurtigtest på 5 min
              </ButtonLink>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink-soft">
              {[
                "Umiddelbart fullt resultat",
                "~30 minutter",
                "Fungerer på alle enheter",
              ].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <CheckIcon className="h-4 w-4 text-mint" /> {t}
                </li>
              ))}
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
            De fleste «gratis» IQ-tester er det ikke.
          </h2>
          <p className="mt-3 max-w-2xl text-paper/75">
            Du tar en 40-minutters test, skriver inn e-posten din, og så —
            overraskelse — kommer en betalingsmur som krever 199 kroner for å
            låse opp poengsummen du nettopp har gjort deg fortjent til. Vi bygde
            Noēsis som det motsatte.
          </p>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            <Compare
              tone="bad"
              title="Typiske IQ-sider"
              points={[
                "Skjuler poengsummen bak en betalingsmur",
                "Tvinger frem e-post eller konto",
                "Snikende, løpende abonnement",
                "Blåser opp skår for å selge deg noe",
              ]}
            />
            <Compare
              tone="good"
              title="Noēsis"
              points={[
                "Full skår + oversikt, gratis",
                "Aldri e-post, aldri konto",
                "Ingenting å si opp — det er bare gratis",
                "Ærlig, åpen poengberegning",
              ]}
            />
          </div>
        </div>
      </section>

      {/* ---------------- How it works ---------------- */}
      <section className="container-x mt-20">
        <SectionHeading
          eyebrow="Tre steg"
          title="Fra nysgjerrig til tallet ditt på minutter"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              n: "01",
              t: "Svar på 30 oppgaver",
              d: "Fem typer resonnering som blir gradvis vanskeligere. Hopp over og gå tilbake fritt før du leverer.",
            },
            {
              n: "02",
              t: "Vi regner det ut umiddelbart",
              d: "Det vektede resultatet ditt plasseres på den vanlige IQ-skalaen (gjennomsnitt 100, SD 15) rett i nettleseren din.",
            },
            {
              n: "03",
              t: "Se hele profilen din",
              d: "Din estimerte IQ, hvor du ligger på normalfordelingen, et kategoridiagram, og hvert svar forklart.",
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
          eyebrow="Hva vi måler"
          title="Fem typer resonnering"
          sub="En balansert test bygger på mer enn én evne. Her er hva hver del tester."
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
                  Måler: {c.measures}
                </p>
              </div>
            );
          })}
          <div className="flex flex-col justify-center rounded-[var(--radius-card)] border-2 border-dashed border-violet bg-violet/5 p-6">
            <p className="font-display text-lg font-bold">Vil du prøve en?</p>
            <p className="mt-1 text-sm text-ink-soft">
              Her er en ekte oppgave fra testen.
            </p>
            <ButtonLink href="#sample" variant="ghost" className="mt-3 self-start px-0">
              Se et eksempel <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ---------------- Sample question ---------------- */}
      <section id="sample" className="container-x mt-20 scroll-mt-24">
        <div className="grid items-center gap-8 rounded-[var(--radius-card)] border-2 border-ink bg-white p-7 shadow-[var(--shadow-pop)] md:grid-cols-2 md:p-10">
          <div>
            <SectionHeading
              eyebrow="Eksempeloppgave"
              title="Hvilken brikke fullfører rutenettet?"
              align="left"
            />
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Dette er en abstrakt oppgave i Raven-stil — den typen psykologer
              regner som det reneste målet på flytende intelligens, fordi den
              ikke krever språk eller innlært kunnskap.
            </p>
            <details className="group mt-5 rounded-2xl border-2 border-line bg-paper-deep/40 p-4">
              <summary className="cursor-pointer list-none font-semibold text-violet">
                Vis svaret og forklaringen →
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {sample.explanation}
              </p>
            </details>
            <ButtonLink href="/test" className="mt-6">
              Ta hele testen <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
          </div>
          <div className="rounded-2xl border-2 border-line bg-paper p-5">
            <Stem grid={sample.grid!} cols={sample.gridCols ?? 3} />
          </div>
        </div>
      </section>

      {/* ---------------- Score meaning ---------------- */}
      <section id="iq-skala" className="container-x mt-20 scroll-mt-24">
        <SectionHeading
          eyebrow="Resultatet ditt"
          title="Hva betyr IQ-resultatet?"
          sub="IQ-skalaen har et gjennomsnitt på 100 og et standardavvik på 15. Omtrent halvparten av alle skårer mellom 90 og 109."
        />
        <div className="mx-auto mt-8 max-w-3xl overflow-x-auto rounded-[var(--radius-card)] border-2 border-line bg-white">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">IQ-skår, nivå og andel av befolkningen</caption>
            <thead className="border-b-2 border-line font-display">
              <tr>
                <th scope="col" className="px-5 py-3">IQ-skår</th>
                <th scope="col" className="px-5 py-3">Nivå</th>
                <th scope="col" className="px-5 py-3">Andel av befolkningen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-ink-soft">
              {[
                ["130 og over", "Svært høy", "ca. 2 %"],
                ["120–129", "Betydelig over gjennomsnittet", "ca. 7 %"],
                ["110–119", "Over gjennomsnittet", "ca. 16 %"],
                ["90–109", "Gjennomsnittlig", "ca. 50 %"],
                ["80–89", "Under gjennomsnittet", "ca. 16 %"],
                ["Under 80", "Lavt", "ca. 9 %"],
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
          Andelene følger av normalfordelingen. En nettest gir et estimat med
          feilmargin, ikke en diagnose.{" "}
          <Link href="/iq-skala" className="font-semibold text-violet underline">
            Finn ut hva et IQ-tall betyr
          </Link>
          {", "}
          <Link href="/methodology" className="font-semibold text-violet underline">
            se hvordan vi regner ut poengsummen
          </Link>
          , eller{" "}
          <Link href="/practice" className="font-semibold text-violet underline">
            øv på IQ-oppgaver med fasit
          </Link>{" "}
          først.
        </p>
      </section>

      {/* ---------------- The other six ---------------- */}
      <section className="container-x mt-20">
        <SectionHeading
          eyebrow="Mer enn IQ"
          title="Seks andre sider ved deg"
          sub="Korte egenvurderinger av følelser, samspill, motgang, moral, kropp og teknologi. De bygger på dine egne svar og er ikke utprøvde psykologiske tester."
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
          <ButtonLink href="/sju-intelligenser" variant="secondary">
            Les om alle syv
          </ButtonLink>
        </div>
      </section>

      {/* ---------------- FAQ teaser ---------------- */}
      <section className="container-x mt-20">
        <SectionHeading eyebrow="Greit å vite" title="Spørsmål, besvart" />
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
            Les alle spørsmål
          </ButtonLink>
        </div>
      </section>

      {/* ---------------- Final CTA ---------------- */}
      <section className="container-x mt-20">
        <div className="relative overflow-hidden rounded-[var(--radius-card)] border-2 border-ink bg-violet p-10 text-center text-white shadow-[var(--shadow-pop)]">
          <Blob className="absolute -left-10 -top-12 h-56 w-56 opacity-20" color="#fff" />
          <Blob className="absolute -bottom-16 -right-10 h-64 w-64 opacity-10" color="#fff" />
          <h2 className="relative font-display text-3xl font-black sm:text-4xl">
            Finn tallet ditt.
          </h2>
          <p className="relative mx-auto mt-3 max-w-md text-white/85">
            Tretti oppgaver. Én ærlig poengsum. Null hake.
          </p>
          <div className="relative mt-6 flex justify-center">
            <ButtonLink
              href="/test"
              size="lg"
              variant="secondary"
              className="border-white"
            >
              Start den gratis IQ-testen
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
