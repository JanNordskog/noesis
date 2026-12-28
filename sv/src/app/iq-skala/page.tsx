import Link from "next/link";
import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { IqLookup } from "@/components/IqLookup";
import { ArrowRightIcon } from "@/components/brand/icons";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { percentBelow } from "@/lib/iq";

const title = "IQ-skala: normalt och högt IQ, med kalkylator";
const description =
  "Genomsnittligt IQ är 100, och ungefär två av tre får mellan 85 och 115. Skriv in ett IQ-tal och se hur många som får lägre, eller hitta det i tabellen.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternates("/iq-skala"),
  openGraph: { title, description, url: "/iq-skala", type: "article", images: ["/opengraph-image"] },
};

const ROWS = [70, 80, 85, 90, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145];
const fmt = (n: number) =>
  n.toLocaleString("sv-SE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export default function IqScale() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd
        data={breadcrumbLd([
          { name: "Hem", path: "/" },
          { name: "IQ-skala", path: "/iq-skala" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        IQ-skala
      </p>
      <h1 className="mt-2 font-display text-4xl font-black leading-tight sm:text-5xl">
        Vad är normalt och högt IQ?
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">
        <strong className="text-ink">Genomsnittligt IQ är 100.</strong> Ungefär två av tre får mellan 85 och 115, och det räknas som normalt. Ett IQ på 130 eller mer är högre än vad ungefär 98 av 100 får.
      </p>

      <div className="mt-8">
        <IqLookup />
      </div>

      <div className="mt-12 space-y-10 leading-relaxed text-ink-soft [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_p]:mt-3">
        <div>
          <h2>IQ-tabell med percentiler</h2>
          <div className="mt-4 overflow-x-auto rounded-[var(--radius-card)] border-2 border-line bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b-2 border-line font-display text-ink">
                <tr>
                  <th scope="col" className="px-5 py-3">IQ</th>
                  <th scope="col" className="px-5 py-3">Får lägre</th>
                  <th scope="col" className="px-5 py-3">Får högre</th>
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
            Beräknat från normalfördelningen med medelvärde 100 och standardavvikelse 15.
          </p>
        </div>
        <div>
          <h2>Vad räknas som högt IQ?</h2>
          <p>
            Det finns ingen officiell gräns, men 130 används ofta. Då får du högre än ungefär 98 % av befolkningen, vilket också är kravet för medlemskap i Mensa. Ett IQ på 120 är högre än ungefär nio av tio.
          </p>
        </div>
        <div>
          <h2>Varför har vissa 148 och andra 130 för samma sak?</h2>
          <p>
            Olika test använder olika standardavvikelse. De flesta använder 15, medan Cattell-skalan använder 24. Därför motsvarar 148 på Cattell-skalan 130 på den vanliga skalan. Percentilen är densamma, och det är den du bör jämföra.
          </p>
        </div>
        <div>
          <h2>Förändras IQ med åldern?</h2>
          <p>
            I professionella test jämförs du med människor i din egen ålder. Medelvärdet är därför 100 i alla åldersgrupper. Vårt test är gjort för vuxna och har inga egna åldersnormer, så det passar inte för att mäta IQ hos barn. Test för barn, som WISC, görs av en psykolog eller annan fackperson.
          </p>
        </div>
        <div>
          <h2>Hur exakt är ett IQ-tal?</h2>
          <p>
            Alla IQ-test har en felmarginal. Får du 112 är det bättre att tänka ”ungefär 106 till 118” än en exakt siffra. Ett gratis test på nätet ger en uppskattning och kan inte ersätta ett test hos en psykolog.{" "}
            <Link href="/methodology" className="font-semibold text-violet underline">
              Så räknar vi ut poängen
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="mt-12 rounded-[var(--radius-card)] border-2 border-ink bg-violet p-8 text-center text-white shadow-[var(--shadow-pop)]">
        <h2 className="font-display text-3xl font-black">Var ligger du?</h2>
        <p className="mt-2 text-white/90">
          30 uppgifter, resultat och svar direkt. Ingen registrering.
        </p>
        <ButtonLink href="/test" size="lg" variant="secondary" className="mt-5">
          Gör det gratis IQ-testet <ArrowRightIcon className="h-5 w-5" />
        </ButtonLink>
      </div>
    </section>
  );
}
