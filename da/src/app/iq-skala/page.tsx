import Link from "next/link";
import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { IqLookup } from "@/components/IqLookup";
import { ArrowRightIcon } from "@/components/brand/icons";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { percentBelow } from "@/lib/iq";

const title = "IQ-skala: normal og høj IQ, med beregner";
const description =
  "Gennemsnitlig IQ er 100, og cirka to ud af tre ligger mellem 85 og 115. Indtast et IQ-tal, og se hvor mange der ligger lavere, eller find det i tabellen.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternates("/iq-skala"),
  openGraph: { title, description, url: "/iq-skala", type: "article", images: ["/opengraph-image"] },
};

const ROWS = [70, 80, 85, 90, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145];
const fmt = (n: number) =>
  n.toLocaleString("da-DK", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export default function IqScale() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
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
            Beregnet ud fra normalfordelingen med gennemsnit 100 og standardafvigelse 15.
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
