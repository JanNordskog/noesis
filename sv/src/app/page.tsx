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
              <SparkIcon className="h-4 w-4" /> Ingen registrering · Ingen betalvägg
            </span>
            <h1 className="mt-5 font-display text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">
              Ett gratis IQ-test som{" "}
              <span className="ink-underline">faktiskt är gratis.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">
              {site.questionCount} kulturneutrala uppgifter. Ett ärligt resultat med fullständig översikt – i samma sekund som du är klar. Ingen e-post, ingen överraskning på 200 kronor, inget trams.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href="/test" size="lg">
                Gör gratis test
                <ArrowRightIcon className="h-5 w-5" />
              </ButtonLink>
              <ButtonLink href="/snabbtest" size="lg" variant="secondary">
                Snabbtest på 5 min
              </ButtonLink>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink-soft">
              {[
                "Fullständigt resultat direkt",
                "~30 minuter",
                "Fungerar på alla enheter",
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
            De flesta ”gratis” IQ-test är inte det.
          </h2>
          <p className="mt-3 max-w-2xl text-paper/75">
            Du gör ett test på 40 minuter, skriver in din e-post och så – överraskning – dyker det upp en betalvägg som kräver 199 kronor för att visa resultatet du just har förtjänat. Vi byggde Noēsis som raka motsatsen.
          </p>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            <Compare
              tone="bad"
              title="Typiska IQ-sajter"
              points={[
                "Gömmer resultatet bakom en betalvägg",
                "Kräver e-post eller konto",
                "Smyger in en löpande prenumeration",
                "Blåser upp poängen för att sälja något",
              ]}
            />
            <Compare
              tone="good"
              title="Noēsis"
              points={[
                "Fullständigt resultat och översikt, gratis",
                "Aldrig e-post, aldrig konto",
                "Inget att säga upp – det är helt enkelt gratis",
                "Ärlig, öppen poängberäkning",
              ]}
            />
          </div>
        </div>
      </section>

      {/* ---------------- How it works ---------------- */}
      <section className="container-x mt-20">
        <SectionHeading
          eyebrow="Tre steg"
          title="Från nyfiken till din siffra på några minuter"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              n: "01",
              t: "Svara på 30 uppgifter",
              d: "Fem typer av resonemang som blir gradvis svårare. Hoppa över och gå tillbaka som du vill innan du lämnar in.",
            },
            {
              n: "02",
              t: "Vi räknar direkt",
              d: "Ditt viktade resultat placeras på den vanliga IQ-skalan (medelvärde 100, standardavvikelse 15) direkt i din webbläsare.",
            },
            {
              n: "03",
              t: "Se hela din profil",
              d: "Ditt uppskattade IQ, var du ligger på normalfördelningen, ett kategoridiagram och varje svar förklarat.",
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
          eyebrow="Vad vi mäter"
          title="Fem typer av resonemang"
          sub="Ett balanserat test bygger på mer än en förmåga. Här är vad varje del prövar."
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
                  Mäter: {c.measures}
                </p>
              </div>
            );
          })}
          <div className="flex flex-col justify-center rounded-[var(--radius-card)] border-2 border-dashed border-violet bg-violet/5 p-6">
            <p className="font-display text-lg font-bold">Vill du prova en?</p>
            <p className="mt-1 text-sm text-ink-soft">
              Här är en riktig uppgift från testet.
            </p>
            <ButtonLink href="#sample" variant="ghost" className="mt-3 self-start px-0">
              Se ett exempel <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ---------------- Sample question ---------------- */}
      <section id="sample" className="container-x mt-20 scroll-mt-24">
        <div className="grid items-center gap-8 rounded-[var(--radius-card)] border-2 border-ink bg-white p-7 shadow-[var(--shadow-pop)] md:grid-cols-2 md:p-10">
          <div>
            <SectionHeading
              eyebrow="Exempeluppgift"
              title="Vilken bricka fullbordar rutnätet?"
              align="left"
            />
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Det här är en abstrakt uppgift i Raven-stil – typen som psykologer ofta ser som det renaste måttet på flytande intelligens, eftersom den inte kräver språk eller inlärd kunskap.
            </p>
            <details className="group mt-5 rounded-2xl border-2 border-line bg-paper-deep/40 p-4">
              <summary className="cursor-pointer list-none font-semibold text-violet">
                Visa svaret och förklaringen →
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {sample.explanation}
              </p>
            </details>
            <ButtonLink href="/test" className="mt-6">
              Gör hela testet <ArrowRightIcon className="h-4 w-4" />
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
          eyebrow="Ditt resultat"
          title="Vad betyder IQ-resultatet?"
          sub="IQ-skalan har medelvärdet 100 och standardavvikelsen 15. Ungefär hälften av alla får mellan 90 och 109."
        />
        <div className="mx-auto mt-8 max-w-3xl overflow-x-auto rounded-[var(--radius-card)] border-2 border-line bg-white">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">IQ-tal, nivå och andel av befolkningen</caption>
            <thead className="border-b-2 border-line font-display">
              <tr>
                <th scope="col" className="px-5 py-3">IQ-tal</th>
                <th scope="col" className="px-5 py-3">Nivå</th>
                <th scope="col" className="px-5 py-3">Andel av befolkningen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-ink-soft">
              {[
                ["130 och över", "Mycket högt", "ca. 2 %"],
                ["120–129", "Klart över medel", "ca. 7 %"],
                ["110–119", "Över medel", "ca. 16 %"],
                ["90–109", "Genomsnittligt", "ca. 50 %"],
                ["80–89", "Under medel", "ca. 16 %"],
                ["Under 80", "Lågt", "ca. 9 %"],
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
          Andelarna följer av normalfördelningen. Ett test på nätet ger en uppskattning med felmarginal, inte en diagnos.{" "}
          <Link href="/iq-skala" className="font-semibold text-violet underline">
            Ta reda på vad ett IQ-tal betyder
          </Link>
          {", "}
          <Link href="/methodology" className="font-semibold text-violet underline">
            se hur vi räknar ut poängen
          </Link>
          , eller{" "}
          <Link href="/practice" className="font-semibold text-violet underline">
            öva på IQ-uppgifter med facit
          </Link>{" "}
          först.
        </p>
      </section>

      {/* ---------------- The other six ---------------- */}
      <section className="container-x mt-20">
        <SectionHeading
          eyebrow="Mer än IQ"
          title="Sex andra sidor av dig"
          sub="Korta självskattningar om känslor, samspel, motgångar, moral, kropp och teknik. De bygger på dina egna svar och är inte utprövade psykologiska tester."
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
            Läs om alla sju
          </ButtonLink>
        </div>
      </section>

      {/* ---------------- FAQ teaser ---------------- */}
      <section className="container-x mt-20">
        <SectionHeading eyebrow="Bra att veta" title="Frågor och svar" />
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
            Läs alla frågor
          </ButtonLink>
        </div>
      </section>

      {/* ---------------- Final CTA ---------------- */}
      <section className="container-x mt-20">
        <div className="relative overflow-hidden rounded-[var(--radius-card)] border-2 border-ink bg-violet p-10 text-center text-white shadow-[var(--shadow-pop)]">
          <Blob className="absolute -left-10 -top-12 h-56 w-56 opacity-20" color="#fff" />
          <Blob className="absolute -bottom-16 -right-10 h-64 w-64 opacity-10" color="#fff" />
          <h2 className="relative font-display text-3xl font-black sm:text-4xl">
            Hitta din siffra.
          </h2>
          <p className="relative mx-auto mt-3 max-w-md text-white/85">
            Trettio uppgifter. Ett ärligt resultat. Ingen hake.
          </p>
          <div className="relative mt-6 flex justify-center">
            <ButtonLink
              href="/test"
              size="lg"
              variant="secondary"
              className="border-white"
            >
              Starta det gratis IQ-testet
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
