import Link from "next/link";
import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { IqLookup } from "@/components/IqLookup";
import { ArrowRightIcon } from "@/components/brand/icons";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { percentBelow } from "@/lib/iq";

const title = "IQ-skala: velg et tall og se hvor mange du slår";
const description =
  "Velg et IQ-tall og se hvor mange prosent som skårer lavere. Se også hva som er normal og høy IQ, med tabell over persentiler. Gjennomsnittet er 100.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternates("/iq-skala"),
  openGraph: { title, description, url: "/iq-skala", type: "article", images: ["/opengraph-image"] },
};

const ROWS = [70, 80, 85, 90, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145];
const fmt = (n: number) =>
  n.toLocaleString("nb-NO", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export default function IqScale() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd
        data={breadcrumbLd([
          { name: "Hjem", path: "/" },
          { name: "IQ-skala", path: "/iq-skala" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        IQ-skala
      </p>
      <h1 className="mt-2 font-display text-4xl font-black leading-tight sm:text-5xl">
        Hva er normal og høy IQ?
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">
        <strong className="text-ink">Gjennomsnittlig IQ er 100.</strong> Rundt to av
        tre skårer mellom 85 og 115, og det regnes som normalt. En IQ på 130 eller
        mer er høyere enn det omtrent 98 av 100 får.
      </p>

      <div className="mt-8">
        <IqLookup />
      </div>

      <div className="mt-12 space-y-10 leading-relaxed text-ink-soft [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_p]:mt-3">
        <div>
          <h2>IQ-tabell med persentiler</h2>
          <div className="mt-4 overflow-x-auto rounded-[var(--radius-card)] border-2 border-line bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b-2 border-line font-display text-ink">
                <tr>
                  <th scope="col" className="px-5 py-3">IQ</th>
                  <th scope="col" className="px-5 py-3">Skårer lavere</th>
                  <th scope="col" className="px-5 py-3">Skårer høyere</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {ROWS.map((iq) => (
                  <tr key={iq}>
                    <th scope="row" className="px-5 py-2.5 font-semibold text-ink">{iq}</th>
                    <td className="px-5 py-2.5">{fmt(percentBelow(iq))} %</td>
                    <td className="px-5 py-2.5">{fmt(100 - percentBelow(iq))} %</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm">
            Regnet ut fra normalfordelingen med gjennomsnitt 100 og standardavvik 15.
          </p>
        </div>
        <div>
          <h2>Hva regnes som høy IQ?</h2>
          <p>
            Det finnes ingen offisiell grense, men 130 brukes ofte. Da skårer du
            høyere enn rundt 98 % av befolkningen, som også er kravet for å bli
            medlem i Mensa. En IQ på 120 er høyere enn omtrent ni av ti.
          </p>
        </div>
        <div>
          <h2>Hvorfor har noen 148 og andre 130 for det samme?</h2>
          <p>
            Ulike tester bruker ulikt standardavvik. De fleste bruker 15, mens
            Cattell-skalaen bruker 24. Derfor tilsvarer 148 på Cattell-skalaen 130
            på den vanlige skalaen. Persentilen er lik, og det er den du bør
            sammenligne.
          </p>
        </div>
        <div>
          <h2>Endrer IQ seg med alderen?</h2>
          <p>
            På profesjonelle tester sammenlignes du med folk på din egen alder.
            Gjennomsnittet er derfor 100 i alle aldersgrupper. Testen vår er laget
            for voksne og har ikke egne aldersnormer, så den passer ikke til å måle
            IQ hos barn. Tester for barn, som WISC, gjennomføres av en psykolog
            eller annen fagperson.
          </p>
        </div>
        <div>
          <h2>Hvor nøyaktig er et IQ-tall?</h2>
          <p>
            Alle IQ-tester har en feilmargin. Får du 112, er det bedre å tenke
            «omtrent 106 til 118» enn et nøyaktig tall. En gratis nettest gir et
            estimat og kan ikke erstatte en test hos psykolog.{" "}
            <Link href="/methodology" className="font-semibold text-violet underline">
              Slik regner vi ut poengsummen
            </Link>
            .
          </p>
        </div>
        <div>
          <h2>Finnes det andre mål enn IQ?</h2>
          <p>
            IQ handler om resonnering. Du kan også lese om{" "}
            <Link href="/sju-intelligenser" className="font-semibold text-violet underline">
              EQ, SQ, AQ, MQ, PQ og TQ
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="mt-12 rounded-[var(--radius-card)] border-2 border-ink bg-violet p-8 text-center text-white shadow-[var(--shadow-pop)]">
        <h2 className="font-display text-3xl font-black">Hvor ligger du?</h2>
        <p className="mt-2 text-white/90">
          30 oppgaver, resultat og svar med en gang. Ingen registrering.
        </p>
        <ButtonLink href="/test" size="lg" variant="secondary" className="mt-5">
          Ta den gratis IQ-testen <ArrowRightIcon className="h-5 w-5" />
        </ButtonLink>
      </div>
    </section>
  );
}
