import type { Metadata } from "next";
import { TestRunner } from "@/components/test/TestRunner";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";

const title = "Kort IQ-test: 10 oppgaver på 5 minutter, gratis med svar";
const description =
  "Ta en kort IQ-test på norsk. 10 oppgaver på omtrent 5 minutter, estimert IQ og svar med forklaring med en gang. Ingen registrering eller betaling.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/hurtigtest",
    languages: {
      nb: "https://noesistest.no/hurtigtest",
      en: "https://en.noesistest.no/quick-test",
    },
  },
  openGraph: { title, description, url: "/hurtigtest", images: ["/opengraph-image"] },
};

export default function QuickTestPage() {
  return (
    <section className="container-x py-10 md:py-14">
      <JsonLd
        data={breadcrumbLd([
          { name: "Hjem", path: "/" },
          { name: "Hurtigtest", path: "/hurtigtest" },
        ])}
      />
      <div className="mx-auto max-w-3xl">
        <TestRunner kind="quick">
          <div className="mt-14 space-y-8 leading-relaxed text-ink-soft [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_p]:mt-2">
            <div>
              <h2>Hvor nøyaktig er en kort IQ-test?</h2>
              <p>
                Mindre nøyaktig enn en lang. Feilmarginen er omtrent ±10 IQ-poeng, mot
                ±6 på den fulle testen. Ti oppgaver sier for lite til å gi svært høye
                eller lave tall, så skalaen går bare fra 77 til 126. Tallene bygger på
                hvor vanskelige vi antar at oppgavene er, og ikke på et stort utvalg.
                Vi justerer skalaen når nok personer har tatt testen.
              </p>
            </div>
            <div>
              <h2>Kort eller full test?</h2>
              <p>
                Velg hurtigtesten hvis du er nysgjerrig og har fem minutter. Ta{" "}
                <a href="/test" className="font-semibold text-violet underline">
                  den fulle testen med 30 oppgaver
                </a>{" "}
                hvis du vil ha et sikrere tall og se resultatet i hver kategori.
                Oppgavene er forskjellige, så du kan ta begge.
              </p>
            </div>
            <div>
              <h2>Hva betyr resultatet?</h2>
              <p>
                Gjennomsnittet er 100, og rundt to av tre skårer mellom 85 og 115.{" "}
                <a href="/iq-skala" className="font-semibold text-violet underline">
                  Se hele IQ-skalaen
                </a>
                .
              </p>
            </div>
          </div>
        </TestRunner>
      </div>
    </section>
  );
}
