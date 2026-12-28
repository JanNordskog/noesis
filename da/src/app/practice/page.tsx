import { pageMeta } from "@/lib/meta";
import type { Metadata } from "next";
import { PracticeRunner } from "@/components/practice/PracticeRunner";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";

const title = "Øv dig på IQ-test: gratis opgaver med facit";
const description =
  "Øv dig gratis på IQ-opgaver: mønstre, talrækker, ord, logik og rumforståelse. Du får facit, forklaring og en løsningsstrategi med det samme.";

export const metadata: Metadata = pageMeta({
  title,
  description,
  path: "/practice",
});

export default function PracticePage() {
  return (
    <section className="container-x py-10 md:py-14">
      <JsonLd
        data={breadcrumbLd([
          { name: "Forside", path: "/" },
          { name: "Øvelser", path: "/practice" },
        ])}
      />
      <div className="mx-auto max-w-3xl">
        <header className="mb-8">
          <span className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
            Øvetilstand
          </span>
          <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">
            Træn, lær, bliv bedre
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Øveopgaver uden tidsgrænse, med feedback med det samme, forklaringer og en strategi for hver opgavetype. Opgaverne er{" "}
            <strong className="text-ink">adskilt fra den rigtige test</strong>, så du ødelægger ikke dit resultat ved at øve dig her.
          </p>
        </header>
        <PracticeRunner />
      </div>
    </section>
  );
}
