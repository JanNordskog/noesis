import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { IqLookup } from "@/components/IqLookup";
import { ArrowRightIcon } from "@/components/brand/icons";
import { JsonLd, articleLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { percentBelow } from "@/lib/iq";

const title = "Hvad er normal og høj IQ? IQ-skala med tabel";
const description =
  "Normal IQ er mellem 85 og 115, og gennemsnittet er 100. Fra 130 regnes IQ for høj. Se IQ-tabellen, og find ud af, hvor mange der ligger lavere end dig.";
const MODIFIED = "2026-12-28";
const SOURCES = [
  { href: "https://lex.dk/intelligenskvotient", label: "Lex: intelligenskvotient" },
  { href: "https://dictionary.apa.org/iq", label: "APA Dictionary of Psychology: IQ (på engelsk)" },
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
  n.toLocaleString("da-DK", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** How many people it takes, on average, to find one further out on the scale. */
const rarity = (iq: number) => {
  const below = percentBelow(iq);
  const n = Math.round(100 / Math.min(below, 100 - below)).toLocaleString("da-DK");
  return iq < 100 ? `1 ud af ${n} er lavere` : `1 ud af ${n} er højere`;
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
          { name: "Forside", path: "/" },
          { name: "IQ-skala", path: "/iq-skala" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        IQ-skala
      </p>
      <h1 className="mt-2 font-display text-4xl font-black leading-tight sm:text-5xl">
        Hvad er normal og høj IQ?
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">
        <strong className="text-ink">Gennemsnitlig IQ er 100.</strong> Cirka to ud af tre ligger mellem 85 og 115, og det regnes for normalt. En IQ på 130 eller mere er højere end det, cirka 98 ud af 100 får.
      </p>

      <p className="mt-4 text-sm text-ink-soft">
        Af{" "}
        <Link href="/om" className="font-semibold text-violet underline">
          Noēsis
        </Link>
        . Opdateret 28. december 2026.
      </p>

      <div className="mt-8">
        <IqLookup />
      </div>

      <div className="mt-12 space-y-10 leading-relaxed text-ink-soft [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_p]:mt-3">
        <div>
          <h2>IQ-tabel med percentiler</h2>
          <div className="mt-4 overflow-x-auto rounded-[var(--radius-card)] border-2 border-line bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b-2 border-line font-display text-ink">
                <tr>
                  <th scope="col" className="px-5 py-3">IQ</th>
                  <th scope="col" className="px-5 py-3">Ligger lavere</th>
                  <th scope="col" className="px-5 py-3">Ligger højere</th>
                  <th scope="col" className="px-5 py-3">Sjældenhed</th>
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
            Beregnet ud fra normalfordelingen med gennemsnit 100 og standardafvigelse 15.
          </p>
        </div>
        <div>
          <h2>Hvad er IQ?</h2>
          <p>
            IQ står for intelligenskvotient. Tallet viser, hvordan du klarer en intelligenstest
            sammenlignet med andre på din alder. Det er altså en placering, ikke en mængde: En IQ
            på 120 betyder ikke, at du er 20 % klogere end en med 100.
          </p>
        </div>
        <div>
          <h2>Hvad er en normal IQ for en voksen?</h2>
          <p>
            Mellem 85 og 115. Her ligger cirka 68 % af alle voksne, og omkring halvdelen ligger
            mellem 90 og 110. Grænserne er de samme, uanset om du er 20 eller 60, fordi du
            sammenlignes med folk på din egen alder.
          </p>
        </div>
        <div>
          <h2>Er en IQ på 120 høj?</h2>
          <p>
            Ja, den er over normalområdet. En IQ på 120 er højere end den, cirka 91 % får. En IQ
            på 115 er øverst i normalområdet, og 85 er nederst, hvor cirka 16 % ligger lavere.
          </p>
        </div>
        <div>
          <h2>Hvad regnes for høj IQ?</h2>
          <p>
            Der findes ingen officiel grænse, men 130 bruges ofte. Så ligger du højere end cirka 98 % af befolkningen, som også er kravet for at blive medlem af Mensa. En IQ på 120 er højere end cirka ni ud af ti.
          </p>
        </div>
        <div>
          <h2>Hvorfor har nogle 148 og andre 130 for det samme?</h2>
          <p>
            Forskellige test bruger forskellig standardafvigelse. De fleste bruger 15, mens Cattell-skalaen bruger 24. Derfor svarer 148 på Cattell-skalaen til 130 på den almindelige skala. Percentilen er den samme, og det er den, du bør sammenligne.
          </p>
        </div>
        <div>
          <h2>Ændrer IQ sig med alderen?</h2>
          <p>
            I professionelle test sammenlignes du med folk på din egen alder. Gennemsnittet er derfor 100 i alle aldersgrupper. Vores test er lavet til voksne og har ikke egne aldersnormer, så den egner sig ikke til at måle IQ hos børn. Test til børn, som WISC, udføres af en psykolog eller en anden fagperson.
          </p>
        </div>
        <div>
          <h2>Hvor præcist er et IQ-tal?</h2>
          <p>
            Alle IQ-test har en fejlmargen. Får du 112, er det bedre at tænke »cirka 106 til 118« end et præcist tal. En gratis test på nettet giver et skøn og kan ikke erstatte en test hos en psykolog.{" "}
            <Link href="/methodology" className="font-semibold text-violet underline">
              Sådan beregner vi resultatet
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
          30 opgaver, resultat og svar med det samme. Ingen tilmelding.
        </p>
        <ButtonLink href="/test" size="lg" variant="secondary" className="mt-5">
          Tag den gratis IQ-test <ArrowRightIcon className="h-5 w-5" />
        </ButtonLink>
      </div>
    </section>
  );
}
