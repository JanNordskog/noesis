import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { PracticeRunner } from "@/components/practice/PracticeRunner";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";

const title = "Øv på IQ-test: gratis oppgaver med fasit";
const description =
  "Øv på IQ-oppgaver gratis: mønstre, tallrekker, ord, logikk og romforståelse. Du får fasit, forklaring og en løsningsstrategi med en gang.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternates("/practice"),
  openGraph: { title, description, url: "/practice", images: ["/opengraph-image"] },
};

export default function PracticePage() {
  return (
    <section className="container-x py-10 md:py-14">
      <JsonLd
        data={breadcrumbLd([
          { name: "Hjem", path: "/" },
          { name: "Øving", path: "/practice" },
        ])}
      />
      <div className="mx-auto max-w-3xl">
        <header className="mb-8">
          <span className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
            Øvingsmodus
          </span>
          <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">
            Øv på IQ-oppgaver
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Øvingsoppgaver uten tidsgrense, med umiddelbar tilbakemelding,
            forklaringer og en strategi for hver oppgavetype. Disse oppgavene er{" "}
            <strong className="text-ink">atskilt fra den ekte testen</strong>, så
            å øve her ødelegger ikke poengsummen din.
          </p>
        </header>
        <PracticeRunner />
      </div>
    </section>
  );
}
