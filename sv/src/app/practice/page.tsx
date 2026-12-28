import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { PracticeRunner } from "@/components/practice/PracticeRunner";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";

const title = "Öva på IQ-test: gratis uppgifter med facit";
const description =
  "Öva på IQ-uppgifter gratis: mönster, talserier, ord, logik och rumsuppfattning. Du får facit, förklaring och en lösningsstrategi direkt.";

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
          { name: "Hem", path: "/" },
          { name: "Övning", path: "/practice" },
        ])}
      />
      <div className="mx-auto max-w-3xl">
        <header className="mb-8">
          <span className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
            Övningsläge
          </span>
          <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">
            Träna, lär, bli bättre
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Övningsuppgifter utan tidsgräns, med direkt återkoppling, förklaringar och en strategi för varje uppgiftstyp. Uppgifterna är{" "}
            <strong className="text-ink">åtskilda från det riktiga testet</strong>, så att öva här förstör inte ditt resultat.
          </p>
        </header>
        <PracticeRunner />
      </div>
    </section>
  );
}
