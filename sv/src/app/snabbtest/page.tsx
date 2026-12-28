import Link from "next/link";
import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { TestRunner } from "@/components/test/TestRunner";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";

const title = "Kort IQ-test gratis: 10 uppgifter på 5 minuter";
const description =
  "Gör ett kort IQ-test på svenska. 10 uppgifter på ungefär 5 minuter, uppskattat IQ och svar med förklaring direkt. Ingen registrering eller betalning.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternates("/snabbtest"),
  openGraph: { title, description, url: "/snabbtest", images: ["/opengraph-image"] },
};

export default function QuickTestPage() {
  return (
    <section className="container-x py-10 md:py-14">
      <JsonLd
        data={breadcrumbLd([
          { name: "Hem", path: "/" },
          { name: "Snabbtest", path: "/snabbtest" },
        ])}
      />
      <div className="mx-auto max-w-3xl">
        <TestRunner kind="quick">
          <div className="mt-14 space-y-8 leading-relaxed text-ink-soft [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_p]:mt-2">
            <div>
              <h2>Hur tillförlitligt är ett kort IQ-test?</h2>
              <p>
                Mindre tillförlitligt än ett långt. Felmarginalen är ungefär ±10 IQ-poäng, mot ±6 på det fullständiga testet. Tio uppgifter säger för lite för att ge mycket höga eller låga tal, så skalan går bara från 77 till 126. Siffrorna bygger på hur svåra vi antar att uppgifterna är, inte på ett stort urval. Vi justerar skalan när tillräckligt många har gjort testet.
              </p>
            </div>
            <div>
              <h2>Kort eller fullständigt test?</h2>
              <p>
                Välj snabbtestet om du är nyfiken och har fem minuter. Gör{" "}
                <Link href="/test" className="font-semibold text-violet underline">
                  det fullständiga testet med 30 uppgifter
                </Link>{" "}
                om du vill ha en säkrare siffra och se resultatet i varje kategori. Uppgifterna är olika, så du kan göra båda.
              </p>
            </div>
            <div>
              <h2>Vad betyder resultatet?</h2>
              <p>
                Medelvärdet är 100, och ungefär två av tre får mellan 85 och 115.{" "}
                <Link href="/iq-skala" className="font-semibold text-violet underline">
                  Se hela IQ-skalan
                </Link>
                .
              </p>
            </div>
          </div>
        </TestRunner>
      </div>
    </section>
  );
}
