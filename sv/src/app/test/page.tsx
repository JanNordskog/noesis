import Link from "next/link";
import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { TestRunner } from "@/components/test/TestRunner";
import { JsonLd, breadcrumbLd, quizLd } from "@/components/seo/JsonLd";

const title = "Gör IQ-testet gratis: 30 uppgifter på 30 minuter";
const description =
  "Gör IQ-testet här: 30 uppgifter i fem kategorier på cirka 30 minuter. Efteråt ser du uppskattat IQ, styrkor per kategori och alla svar.";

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
          { name: "Hem", path: "/" },
          { name: "IQ-test", path: "/test" },
        ])}
      />
      <div className="mx-auto max-w-3xl">
        <TestRunner>
          <div className="mt-14 space-y-8 leading-relaxed text-ink-soft [&_a]:font-semibold [&_a]:text-violet [&_a]:underline [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_p]:mt-2">
            <div>
              <h2>Det här möter du när du gör IQ-testet</h2>
              <p>
                Du får 30 uppgifter i fem kategorier: figurmönster, talserier, verbala analogier, logik och rumsuppfattning. Varje uppgift har fyra svarsalternativ. Klockan visar 30 minuter. Du kan hoppa över en uppgift, gå tillbaka och ändra svar ända tills du lämnar in. Om tiden går ut räknas resultatet på det du har svarat.
              </p>
            </div>
            <div>
              <h2>Så förbereder du dig</h2>
              <p>
                Avsätt en halvtimme utan avbrott. Stäng av aviseringarna i mobilen och gör testet när du är utvilad. Ha gärna papper och penna till hands om du gillar att skissa upp mönster. Kör du fast, gå vidare och kom tillbaka senare. Du kan också gissa, för fel svar ger inga minuspoäng.
              </p>
              <p>
                Ovan vid uppgiftstyperna? <Link href="/practice">Öva på separata uppgifter med facit</Link> först. De är inte desamma som i testet.
              </p>
            </div>
            <div>
              <h2>Vad resultatet betyder</h2>
              <p>
                Du får ett uppskattat IQ-tal med ett troligt intervall runt, och du ser hur många rätt du hade i varje kategori. Medelvärdet på skalan är 100, och ungefär två av tre ligger mellan 85 och 115. Se <Link href="/iq-skala">vad de olika talen på IQ-skalan betyder</Link>.
              </p>
              <p>
                Ett test på nätet ger en uppskattning. Det ersätter inte en utredning hos psykolog och bör inte användas för att fatta viktiga beslut.
              </p>
            </div>
            <div>
              <h2>Har du inte en halvtimme?</h2>
              <p>
                <Link href="/snabbtest">Snabbtestet har 10 uppgifter</Link> och tar ungefär fem minuter. Det har större felmarginal än det här.
              </p>
            </div>
          </div>
        </TestRunner>
      </div>
    </section>
  );
}
