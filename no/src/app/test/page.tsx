import Link from "next/link";
import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { TestRunner } from "@/components/test/TestRunner";
import { JsonLd, breadcrumbLd, quizLd } from "@/components/seo/JsonLd";

const title = "Ta IQ-test: 30 oppgaver på rundt 30 minutter";
const description =
  "Ta IQ-testen her: 30 oppgaver i fem kategorier med 30 minutters tidsgrense. Etterpå ser du estimert IQ, styrker per kategori og alle svar.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternates("/test"),
  openGraph: { title, description, url: "/test", images: ["/opengraph-image"] },
};

export default function TestPage() {
  return (
    <section className="container-x py-10 md:py-14">
      <JsonLd data={quizLd()} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Hjem", path: "/" },
          { name: "IQ-test", path: "/test" },
        ])}
      />
      <div className="mx-auto max-w-3xl">
        <TestRunner>
          <div className="mt-14 space-y-8 leading-relaxed text-ink-soft [&_a]:font-semibold [&_a]:text-violet [&_a]:underline [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_p]:mt-2">
            <div>
              <h2>Dette møter du når du tar IQ-testen</h2>
              <p>
                Du får 30 oppgaver i fem kategorier: figurmønstre, tallrekker,
                verbale analogier, logikk og romforståelse. Hver oppgave har fire
                svaralternativer. Klokken viser 30 minutter. Du kan hoppe over en
                oppgave, gå tilbake og endre svar helt til du leverer. Går tiden
                ut, regnes resultatet ut av det du har svart.
              </p>
            </div>
            <div>
              <h2>Slik forbereder du deg</h2>
              <p>
                Sett av en halvtime uten avbrudd. Legg bort mobilvarslene, og ta
                testen når du er uthvilt. Ha gjerne penn og papir klart hvis du
                liker å tegne opp mønstre. Står du fast, gå videre og kom tilbake
                senere. Du kan også gjette, for feil svar gir ikke minuspoeng.
              </p>
              <p>
                Ukjent med oppgavetypene? <Link href="/practice">Øv på egne oppgaver med fasit</Link>{" "}
                først. De er ikke de samme som i testen.
              </p>
            </div>
            <div>
              <h2>Hva resultatet betyr</h2>
              <p>
                Du får et estimert IQ-tall med et sannsynlig område rundt, og du
                ser hvor mange riktige du hadde i hver kategori. Gjennomsnittet på
                skalaen er 100, og rundt to av tre ligger mellom 85 og 115. Se{" "}
                <Link href="/iq-skala">hva de ulike tallene på IQ-skalaen betyr</Link>.
              </p>
              <p>
                En test på nett gir et anslag. Den erstatter ikke en utredning hos
                psykolog, og den bør ikke brukes til å ta viktige avgjørelser.
              </p>
            </div>
            <div>
              <h2>Har du ikke en halvtime?</h2>
              <p>
                <Link href="/hurtigtest">Hurtigtesten har 10 oppgaver</Link> og tar
                omtrent fem minutter. Den har større feilmargin enn denne.
              </p>
            </div>
          </div>
        </TestRunner>
      </div>
    </section>
  );
}
