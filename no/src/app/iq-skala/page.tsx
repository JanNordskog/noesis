import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { IqLookup } from "@/components/IqLookup";
import { ArrowRightIcon } from "@/components/brand/icons";
import { JsonLd, articleLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { percentBelow } from "@/lib/iq";

const title = "Hva er normal og høy IQ? IQ-skala med tabell";
const description =
  "Normal IQ er mellom 85 og 115, og gjennomsnittet er 100. Fra 130 regnes IQ som høy. Se IQ-tabellen, og finn ut hvor mange som skårer lavere enn deg.";
const MODIFIED = "2026-12-28";
const SOURCES = [
  { href: "https://snl.no/IQ", label: "Store norske leksikon: IQ" },
  { href: "https://snl.no/IQ-test", label: "Store norske leksikon: IQ-test" },
  { href: "https://dictionary.apa.org/iq", label: "APA Dictionary of Psychology: IQ" },
];

export const metadata: Metadata = pageMeta({
  title,
  description,
  path: "/iq-skala",
  type: "article",
  modified: MODIFIED,
});

const ROWS = [70, 80, 85, 90, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145];
const fmt = (n: number) =>
  n.toLocaleString("nb-NO", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** How many people it takes, on average, to find one further out on the scale. */
const rarity = (iq: number) => {
  const below = percentBelow(iq);
  const n = Math.round(100 / Math.min(below, 100 - below)).toLocaleString("nb-NO");
  return iq < 100 ? `1 av ${n} er lavere` : `1 av ${n} er høyere`;
};

export default function IqScale() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd
        data={articleLd({
          title,
          description,
          path: "/iq-skala",
          published: "2026-12-22",
          modified: MODIFIED,
          citation: SOURCES.map((s) => s.href),
        })}
      />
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

      <p className="mt-4 text-sm text-ink-soft">
        Av{" "}
        <Link href="/om" className="font-semibold text-violet underline">
          Noēsis
        </Link>
        . Oppdatert 28. desember 2026.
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
                  <th scope="col" className="px-5 py-3">Sjeldenhet</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {ROWS.map((iq) => (
                  <tr key={iq}>
                    <th scope="row" className="px-5 py-2.5 font-semibold text-ink">{iq}</th>
                    <td className="px-5 py-2.5">{fmt(percentBelow(iq))} %</td>
                    <td className="px-5 py-2.5">{fmt(100 - percentBelow(iq))} %</td>
                    <td className="px-5 py-2.5">{rarity(iq)}</td>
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
          <h2>Hva er IQ?</h2>
          <p>
            IQ står for intelligenskvotient. Tallet viser hvordan du gjør det på en
            intelligenstest sammenlignet med andre på din alder. Det er altså en plassering, ikke
            en mengde: en IQ på 120 betyr ikke at du er 20 % smartere enn en med 100.
          </p>
        </div>
        <div>
          <h2>Hva er normal IQ for en voksen?</h2>
          <p>
            Mellom 85 og 115. Der ligger rundt 68 % av alle voksne, og omtrent halvparten ligger
            mellom 90 og 110. Grensene er de samme enten du er 20 eller 60, fordi du sammenlignes
            med folk på din egen alder.
          </p>
        </div>
        <div>
          <h2>Hva betyr en IQ på 85, 115 eller 120?</h2>
          <p>
            85 er nederst i normalområdet, og rundt 16 % skårer lavere. 115 er øverst i
            normalområdet og høyere enn det rundt 84 % får. Med 120 er du over normalområdet,
            høyere enn omtrent 91 %.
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
        <div>
          <h2>Kilder</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {SOURCES.map((s) => (
              <li key={s.href}>
                <a href={s.href} className="font-semibold text-violet underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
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
