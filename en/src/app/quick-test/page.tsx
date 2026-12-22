import type { Metadata } from "next";
import { TestRunner } from "@/components/test/TestRunner";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";

const title = "Quick IQ test: 10 questions in 5 minutes, free with answers";
const description =
  "Take a short IQ test: 10 questions in about 5 minutes, with your estimated IQ and explained answers right away. No sign-up or payment.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/quick-test",
    languages: {
      nb: "https://noesistest.no/hurtigtest",
      en: "https://en.noesistest.no/quick-test",
    },
  },
  openGraph: { title, description, url: "/quick-test", images: ["/opengraph-image"] },
};

export default function QuickTestPage() {
  return (
    <section className="container-x py-10 md:py-14">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Quick test", path: "/quick-test" },
        ])}
      />
      <div className="mx-auto max-w-3xl">
        <TestRunner kind="quick">
          <div className="mt-14 space-y-8 leading-relaxed text-ink-soft [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_p]:mt-2">
            <div>
              <h2>How accurate is a short IQ test?</h2>
              <p>
                Less accurate than a long one. The margin of error is about ±10 IQ
                points, against ±6 on the full test. Ten questions say too little to
                support very high or low scores, so the scale only runs from 77 to 126.
                The numbers rest on how hard we assume the questions are, not on a large
                sample. We will adjust the scale once enough people have taken the test.
              </p>
            </div>
            <div>
              <h2>Quick or full test?</h2>
              <p>
                Pick the quick test if you are curious and have five minutes. Take{" "}
                <a href="/test" className="font-semibold text-violet underline">
                  the full test with 30 questions
                </a>{" "}
                for a more reliable number and a result in each category. The
                questions are different, so you can take both.
              </p>
            </div>
            <div>
              <h2>What does the score mean?</h2>
              <p>
                The average is 100, and about two in three people score between 85 and 115.{" "}
                <a href="/iq-scale" className="font-semibold text-violet underline">
                  See the full IQ scale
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
