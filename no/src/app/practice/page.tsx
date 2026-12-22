import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { PracticeRunner } from "@/components/practice/PracticeRunner";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gratis IQ-øving — tren etter kategori med umiddelbar tilbakemelding",
  description: `Øv til ${site.name}-IQ-testen gratis. Tren på abstrakte matriser, tallrekker, verbale, logiske og romlige oppgaver én om gangen, med umiddelbar tilbakemelding, forklaringer og løsningsstrategier. Atskilt fra den ekte testen.`,
  alternates: alternates("/practice"),
  openGraph: {
    title: `Øv og tren — ${site.name}`,
    description:
      "Tren på IQ-oppgaver etter kategori med umiddelbar tilbakemelding og løsningsstrategier.",
    url: `${site.url}/practice`,
  },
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
            Tren, lær, bli bedre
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
