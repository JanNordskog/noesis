import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { TestRunner } from "@/components/test/TestRunner";
import { JsonLd, breadcrumbLd, quizLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Take the Free IQ Test — 30 Questions, Instant Results",
  description: `Start the ${site.name} IQ test: ${site.questionCount} culture-fair questions in about ${site.timeLimitMinutes} minutes. Get your estimated IQ and a full category breakdown instantly — no sign-up, no paywall.`,
  alternates: alternates("/test"),
  openGraph: {
    title: `Take the ${site.name} Free IQ Test`,
    description: `${site.questionCount} questions, instant results, no sign-up.`,
    url: `${site.url}/test`,
  },
};

export default function TestPage() {
  return (
    <section className="container-x py-10 md:py-14">
      <JsonLd data={quizLd()} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "IQ Test", path: "/test" },
        ])}
      />
      <div className="mx-auto max-w-3xl">
        <TestRunner />
      </div>
    </section>
  );
}
