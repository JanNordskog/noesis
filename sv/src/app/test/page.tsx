import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { TestRunner } from "@/components/test/TestRunner";
import { JsonLd, breadcrumbLd, quizLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gör det gratis IQ-testet – 30 uppgifter, resultat direkt",
  description: `Starta ${site.name} IQ-test: ${site.questionCount} kulturneutrala uppgifter på cirka ${site.timeLimitMinutes} minuter. Få ditt uppskattade IQ och en översikt per kategori direkt – utan registrering, utan betalvägg.`,
  alternates: alternates("/test"),
  openGraph: {
    title: `Gör ${site.name} gratis IQ-test`,
    description: `${site.questionCount} uppgifter, resultat direkt, ingen registrering.`,
    url: `${site.url}/test`,
  },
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
        <TestRunner />
      </div>
    </section>
  );
}
