import Link from "next/link";
import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { TestRunner } from "@/components/test/TestRunner";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";

const title = "Kort IQ-test gratis: 10 opgaver på 5 minutter";
const description =
  "Tag en kort IQ-test på dansk. 10 opgaver på cirka 5 minutter, anslået IQ og svar med forklaring med det samme. Ingen tilmelding eller betaling.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternates("/hurtigtest"),
  openGraph: { title, description, url: "/hurtigtest", images: ["/opengraph-image"] },
};

export default function QuickTestPage() {
  return (
    <section className="container-x py-10 md:py-14">
      <JsonLd
        data={breadcrumbLd([
          { name: "Forside", path: "/" },
          { name: "Hurtigtest", path: "/hurtigtest" },
        ])}
      />
      <div className="mx-auto max-w-3xl">
        <TestRunner kind="quick">
          <div className="mt-14 space-y-8 leading-relaxed text-ink-soft [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_p]:mt-2">
            <div>
              <h2>Hvor præcis er en kort IQ-test?</h2>
              <p>
                Mindre præcis end en lang. Fejlmargenen er cirka ±10 IQ-point mod ±6 på den fulde test. Ti opgaver siger for lidt til at give meget høje eller lave tal, så skalaen går kun fra 77 til 126. Tallene bygger på, hvor svære vi antager, at opgaverne er, og ikke på et stort udsnit. Vi justerer skalaen, når nok personer har taget testen.
              </p>
            </div>
            <div>
              <h2>Kort eller fuld test?</h2>
              <p>
                Vælg hurtigtesten, hvis du er nysgerrig og har fem minutter. Tag{" "}
                <Link href="/test" className="font-semibold text-violet underline">
                  den fulde test med 30 opgaver
                </Link>{" "}
                hvis du vil have et mere sikkert tal og se resultatet i hver kategori. Opgaverne er forskellige, så du kan tage begge.
              </p>
            </div>
            <div>
              <h2>Hvad betyder resultatet?</h2>
              <p>
                Gennemsnittet er 100, og cirka to ud af tre ligger mellem 85 og 115.{" "}
                <Link href="/iq-skala" className="font-semibold text-violet underline">
                  Se hele IQ-skalaen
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
