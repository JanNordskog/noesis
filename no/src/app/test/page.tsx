import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { TestRunner } from "@/components/test/TestRunner";
import { JsonLd, breadcrumbLd, quizLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ta den gratis IQ-testen — 30 oppgaver, umiddelbare resultater",
  description: `Start ${site.name}-IQ-testen: ${site.questionCount} kulturnøytrale oppgaver på rundt ${site.timeLimitMinutes} minutter. Få din estimerte IQ og full kategorioversikt umiddelbart — uten registrering, uten betalingsmur.`,
  alternates: alternates("/test"),
  openGraph: {
    title: `Ta den gratis IQ-testen til ${site.name}`,
    description: `${site.questionCount} oppgaver, umiddelbare resultater, ingen registrering.`,
    url: `${site.url}/test`,
  },
};

export default function TestPage() {
  return (
    <section className="container-x py-10 md:py-14">
      <JsonLd data={quizLd()} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Hjem", path: "/" },
          { name: "IQ-test", path: "/test" },
        ])}
      />
      <div className="mx-auto max-w-3xl">
        <TestRunner />
      </div>
    </section>
  );
}
