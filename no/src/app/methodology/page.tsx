import { pageMeta } from "@/lib/meta";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { BellCurve } from "@/components/test/BellCurve";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Metode: slik regner vi ut IQ-en din",
  description:
    "Les hvordan svarene dine blir til et IQ-tall, med vekting etter vanskelighet og skala med snitt 100. Se også hva en test på nett ikke kan si.",
  path: "/methodology",
});

export default function Methodology() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd
        data={breadcrumbLd([
          { name: "Hjem", path: "/" },
          { name: "Metode", path: "/methodology" },
        ])}
      />
      <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
        Slik gjør vi svar om til et tall
      </h1>
      <p className="mt-4 text-lg text-ink-soft">
        Her ser du hvordan poengsummen regnes ut, og hva den ikke kan si noe om.
      </p>

      <div className="mt-10 space-y-8 leading-relaxed text-ink-soft [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_strong]:text-ink">
        <div>
          <h2>Hva en IQ-skår egentlig er</h2>
          <p className="mt-3">
            Moderne IQ er et <strong>relativt</strong> mål. Råsvarene dine
            betyr ingenting alene; det som teller, er hvordan du sammenligner
            deg med alle andre. Standardiserte tester er skalert slik at
            gjennomsnittet er <strong>100</strong> og{" "}
            <strong>standardavviket er 15</strong>. Det ene faktumet forklarer
            hele skalaen:
          </p>
          <ul className="mt-4 space-y-2">
            <li>• omtrent <strong>68 %</strong> av folk skårer mellom 85 og 115;</li>
            <li>• omtrent <strong>95 %</strong> skårer mellom 70 og 130;</li>
            <li>• grovt sett skårer de øverste <strong>2 %</strong> 130 eller mer.</li>
          </ul>
        </div>

        <div>
          <h2>Vår poengberegning, steg for steg</h2>
          <ol className="mt-3 space-y-3">
            <li>
              <strong>1. Vektet skår.</strong> Hver av de {site.questionCount}{" "}
              oppgavene har en vanskelighetsvekt (1 = lett, 2 = middels, 3 =
              vanskelig). Vi legger sammen vektene til oppgavene du svarte riktig
              på, og deler på det høyeste mulige. Det gir et prestasjonsforhold fra
              0 til 1.
            </li>
            <li>
              <strong>2. Plasser på kurven.</strong> Det forholdet gjøres om til
              en standardskår med en kalibrering der en typisk prestasjon på tid
              havner nær 100, et nesten perfekt forsøk nærmer seg det høybegavede
              området, og svakere prestasjoner faller under midtpunktet.
            </li>
            <li>
              <strong>3. Avviks-IQ.</strong> Resultatet uttrykkes som{" "}
              <code className="rounded bg-paper-deep px-1.5 py-0.5 text-sm text-ink">
                IQ = 100 + 15 × z
              </code>
              , avgrenset til et fornuftig visningsområde (55–145), og persentilen
              din leses rett av normalfordelingen.
            </li>
          </ol>
          <div className="mt-6 rounded-lg border border-line bg-white p-5">
            <BellCurve iq={122} />
            <p className="mt-1 text-center text-xs text-ink-soft">
              Eksempel: en skår på 122 ligger godt inne i den øvre halen.
            </p>
          </div>
        </div>

        <div>
          <h2>Hvorfor «kulturnøytral» betyr noe</h2>
          <p className="mt-3">
            De visuelle delene (matrisene og de romlige oppgavene) er
            laget i tradisjonen etter{" "}
            <strong>Ravens progressive matriser</strong>. De bygger på mønster-
            og regelgjenkjenning fremfor ordforråd eller skolegang, så de
            fungerer på tvers av språk og bakgrunner og kommer nærmere{" "}
            <em>flytende</em> intelligens: din rene resonneringsevne.
          </p>
        </div>

        <div>
          <h2>Kilder</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li>
              <a href="https://snl.no/IQ" className="font-semibold text-accent underline">
                Store norske leksikon: IQ
              </a>
            </li>
            <li>
              <a href="https://snl.no/IQ-test" className="font-semibold text-accent underline">
                Store norske leksikon: IQ-test
              </a>
            </li>
            <li>
              <a href="https://dictionary.apa.org/iq" className="font-semibold text-accent underline">
                APA Dictionary of Psychology: IQ
              </a>
            </li>
          </ul>
        </div>

        <div id="disclaimer" className="scroll-mt-24 rounded-lg border border-line bg-paper-deep p-6">
          <h2>Begrensninger</h2>
          <p className="mt-3">
            Dette er en{" "}
            <strong>gratis nettest</strong>,
            ikke et klinisk instrument. En ekte diagnostisk IQ-vurdering (som
            WAIS) gjennomføres én-til-én av en utdannet psykolog og er normert på
            tusenvis av mennesker. Det kan ikke en test i nettleseren erstatte. Resultatet er et estimat med feilmargin. Det er ikke en medisinsk eller psykologisk diagnose.
          </p>
        </div>
      </div>

      <div className="mt-10">
        <ButtonLink href="/test" size="lg">
          Ta gratis test
        </ButtonLink>
      </div>
    </section>
  );
}
