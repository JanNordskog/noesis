import Link from "next/link";
import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { TestRunner } from "@/components/test/TestRunner";
import { JsonLd, breadcrumbLd, quizLd } from "@/components/seo/JsonLd";

const title = "Tag IQ-testen gratis: 30 opgaver på 30 minutter";
const description =
  "Tag IQ-testen her: 30 opgaver i fem kategorier på cirka 30 minutter. Bagefter ser du anslået IQ, styrker pr. kategori og alle svarene.";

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
          { name: "Forside", path: "/" },
          { name: "IQ-test", path: "/test" },
        ])}
      />
      <div className="mx-auto max-w-3xl">
        <TestRunner>
          <div className="mt-14 space-y-8 leading-relaxed text-ink-soft [&_a]:font-semibold [&_a]:text-violet [&_a]:underline [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_p]:mt-2">
            <div>
              <h2>Det møder du, når du tager IQ-testen</h2>
              <p>
                Du får 30 opgaver i fem kategorier: figurmønstre, talrækker, verbale analogier, logik og rumforståelse. Hver opgave har fire svarmuligheder. Uret viser 30 minutter. Du kan springe en opgave over, gå tilbage og ændre svar, helt indtil du afleverer. Løber tiden ud, beregnes resultatet ud fra det, du har svaret.
              </p>
            </div>
            <div>
              <h2>Sådan forbereder du dig</h2>
              <p>
                Sæt en halv time af uden afbrydelser. Slå notifikationerne på mobilen fra, og tag testen, når du er udhvilet. Hav gerne papir og blyant klar, hvis du godt kan lide at tegne mønstre op. Sidder du fast, så gå videre, og vend tilbage senere. Du kan også gætte, for forkerte svar giver ikke minuspoint.
              </p>
              <p>
                Er opgavetyperne nye for dig? <Link href="/practice">Øv dig på separate opgaver med facit</Link> først. De er ikke de samme som i testen.
              </p>
            </div>
            <div>
              <h2>Hvad resultatet betyder</h2>
              <p>
                Du får et anslået IQ-tal med et sandsynligt interval omkring, og du ser, hvor mange rigtige du havde i hver kategori. Gennemsnittet på skalaen er 100, og cirka to ud af tre ligger mellem 85 og 115. Se <Link href="/iq-skala">hvad de forskellige tal på IQ-skalaen betyder</Link>.
              </p>
              <p>
                En test på nettet giver et skøn. Den erstatter ikke en udredning hos en psykolog og bør ikke bruges til at træffe vigtige beslutninger.
              </p>
            </div>
            <div>
              <h2>Har du ikke en halv time?</h2>
              <p>
                <Link href="/hurtigtest">Hurtigtesten har 10 opgaver</Link> og tager cirka fem minutter. Den har en større fejlmargen end denne.
              </p>
            </div>
          </div>
        </TestRunner>
      </div>
    </section>
  );
}
