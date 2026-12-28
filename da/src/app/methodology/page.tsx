import { pageMeta } from "@/lib/meta";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/brand/icons";
import { BellCurve } from "@/components/test/BellCurve";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Metode: sådan anslår vi din IQ",
  description:
    "Metoden bag Noēsis' IQ-test: point vægtet efter sværhedsgrad på IQ-skalaen, og hvorfor en test på nettet er et skøn og ikke en diagnose.",
  path: "/methodology",
});

export default function Methodology() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd
        data={breadcrumbLd([
          { name: "Forside", path: "/" },
          { name: "Metode", path: "/methodology" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        Metode
      </p>
      <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">
        Sådan bliver svar til et tal
      </h1>
      <p className="mt-4 text-lg text-ink-soft">
        Vi forklarer hellere for meget end lover for meget. Her er hele den lidet glamourøse sandhed om, hvordan beregningen fungerer – og hvor den ikke gør.
      </p>

      <div className="mt-10 space-y-8 leading-relaxed text-ink-soft [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_strong]:text-ink">
        <div>
          <h2>Hvad et IQ-tal egentlig er</h2>
          <p className="mt-3">
            Moderne IQ er et <strong>relativt</strong> mål. Dine rå point betyder intet i sig selv; det afgørende er, hvordan du ligger i forhold til alle andre. Standardiserede test er skaleret, så gennemsnittet er <strong>100</strong> og{" "}
            <strong>standardafvigelsen er 15</strong>. Det forklarer hele skalaen:
          </p>
          <ul className="mt-4 space-y-2">
            <li>• cirka <strong>68 %</strong> ligger mellem 85 og 115;</li>
            <li>• cirka <strong>95 %</strong> ligger mellem 70 og 130;</li>
            <li>• groft sagt får de øverste <strong>2 %</strong> 130 eller mere.</li>
          </ul>
        </div>

        <div>
          <h2>Vores beregning, trin for trin</h2>
          <ol className="mt-3 space-y-3">
            <li>
              <strong>1. Vægtede point.</strong> Hver af de {site.questionCount}{" "}
              opgaver har en sværhedsvægt (1 = let, 2 = middel, 3 = svær). Vi lægger vægtene sammen for de opgaver, du svarede rigtigt på, og dividerer med den højest mulige sum. Det giver en andel fra 0 til 1.
            </li>
            <li>
              <strong>2. Placering på kurven.</strong> Andelen omregnes til en standardscore med en kalibrering, hvor et typisk resultat på tid ender tæt på 100, et næsten fejlfrit forsøg nærmer sig det højeste niveau, og svagere resultater falder under midten.
            </li>
            <li>
              <strong>3. IQ-tal.</strong> Resultatet udtrykkes som{" "}
              <code className="rounded bg-paper-deep px-1.5 py-0.5 text-sm text-ink">
                IQ = 100 + 15 × z
              </code>
              , begrænset til et fornuftigt interval (55–145), og din percentil aflæses direkte på normalfordelingen.
            </li>
          </ol>
          <div className="mt-6 rounded-2xl border-2 border-line bg-white p-5">
            <BellCurve iq={122} />
            <p className="mt-1 text-center text-xs text-ink-soft">
              Eksempel: et resultat på 122 ligger et godt stykke ude i den øvre hale.
            </p>
          </div>
        </div>

        <div>
          <h2>Hvorfor »kulturneutral« betyder noget</h2>
          <p className="mt-3">
            Vores visuelle dele – matricerne og de rumlige opgaver – er lavet i traditionen fra{" "}
            <strong>Ravens progressive matricer</strong>. De bygger på at genkende mønstre og regler frem for ordforråd eller skolegang, så de fungerer på tværs af sprog og baggrunde og kommer tættere på{" "}
            <em>flydende</em> intelligens: din rene evne til at ræsonnere.
          </p>
        </div>

        <div>
          <h2>Kilder</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li>
              <a href="https://lex.dk/intelligenskvotient" className="font-semibold text-violet underline">
                Lex: intelligenskvotient
              </a>
            </li>
            <li>
              <a href="https://dictionary.apa.org/iq" className="font-semibold text-violet underline">
                APA Dictionary of Psychology: IQ (på engelsk)
              </a>
            </li>
          </ul>
        </div>

        <div id="disclaimer" className="scroll-mt-24 rounded-[var(--radius-card)] border-2 border-coral bg-coral/10 p-6">
          <h2>De ærlige begrænsninger</h2>
          <p className="mt-3">
            Dette er en{" "}
            <strong>gratis test til nysgerrighed og selvindsigt</strong>, ikke et klinisk instrument. En rigtig diagnostisk IQ-vurdering (som WAIS) udføres en til en af en uddannet psykolog og er normeret på tusindvis af mennesker. Det kan vi ikke genskabe i en browser, og vi lader ikke som om. Se dit resultat som et sjovt og nogenlunde informativt skøn med en reel fejlmargen – aldrig som en medicinsk eller psykologisk diagnose, og aldrig som et mål for dit værd.
          </p>
        </div>
      </div>

      <div className="mt-10">
        <ButtonLink href="/test" size="lg">
          Tag gratis test <ArrowRightIcon className="h-5 w-5" />
        </ButtonLink>
      </div>
    </section>
  );
}
