import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { TestRunner } from "@/components/test/TestRunner";
import { JsonLd, breadcrumbLd, quizLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tag den gratis IQ-test – 30 opgaver, resultat med det samme",
  description: `Start ${site.name}' IQ-test: ${site.questionCount} kulturneutrale opgaver på cirka ${site.timeLimitMinutes} minutter. Få din anslåede IQ og et overblik pr. kategori med det samme – uden tilmelding, uden betalingsmur.`,
  alternates: alternates("/test"),
  openGraph: {
    title: `Tag ${site.name}' gratis IQ-test`,
    description: `${site.questionCount} opgaver, resultat med det samme, ingen tilmelding.`,
    url: `${site.url}/test`,
  },
};

export default function TestPage() {
  return (
    <section className="container-x py-10 md:py-14">
      <JsonLd data={quizLd()} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Forside", path: "/" },
          { name: "IQ-test", path: "/test" },
        ])}
      />
      <div className="mx-auto max-w-3xl">
        <TestRunner />
      </div>
    </section>
  );
}
