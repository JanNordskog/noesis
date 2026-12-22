import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { PracticeRunner } from "@/components/practice/PracticeRunner";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Öva på IQ-test gratis – uppgifter med svar och förklaring",
  description: `Öva inför ${site.name} IQ-test gratis. Träna på abstrakta matriser, talserier samt verbala, logiska och rumsliga uppgifter en i taget, med direkt återkoppling, förklaringar och lösningsstrategier. Åtskilt från det riktiga testet.`,
  alternates: alternates("/practice"),
  openGraph: {
    title: `Öva och träna – ${site.name}`,
    description:
      "Träna på IQ-uppgifter per kategori med direkt återkoppling och lösningsstrategier.",
    url: `${site.url}/practice`,
  },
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
