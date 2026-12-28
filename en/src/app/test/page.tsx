import Link from "next/link";
import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { TestRunner } from "@/components/test/TestRunner";
import { JsonLd, breadcrumbLd, quizLd } from "@/components/seo/JsonLd";

const title = "Take the IQ test: 30 questions in 30 minutes";
const description =
  "Take the IQ test here: 30 questions in five categories with a 30-minute time limit. Then see your estimated IQ, category scores and all answers.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternates("/test"),
  openGraph: { title, description, url: "/test", images: ["/opengraph-image"] },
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
        <TestRunner>
          <div className="mt-14 space-y-8 leading-relaxed text-ink-soft [&_a]:font-semibold [&_a]:text-violet [&_a]:underline [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_p]:mt-2">
            <div>
              <h2>What to expect when you take the IQ test</h2>
              <p>
                You get 30 questions in five categories: figure patterns, number
                series, verbal analogies, logic and spatial reasoning. Each question
                has four options. The clock shows 30 minutes. You can skip a
                question, go back and change answers until you submit. If time runs
                out, your result is based on what you have answered.
              </p>
            </div>
            <div>
              <h2>How to prepare</h2>
              <p>
                Set aside half an hour without interruptions. Turn off phone
                notifications and take the test when you are rested. Have pen and
                paper ready if you like to sketch patterns. If you get stuck, move on
                and come back later. Guessing is fine, since wrong answers carry no
                penalty.
              </p>
              <p>
                New to these question types? <Link href="/practice">Practise on separate questions with answers</Link>{" "}
                first. They are not the ones in the test.
              </p>
            </div>
            <div>
              <h2>What the result means</h2>
              <p>
                You get an estimated IQ with a likely range around it, and the number
                of correct answers in each category. The average on the scale is 100,
                and about two in three people fall between 85 and 115. See{" "}
                <Link href="/iq-scale">what the numbers on the IQ scale mean</Link>.
              </p>
              <p>
                An online test gives an estimate. It does not replace an assessment by
                a psychologist, and it should not be used for important decisions.
              </p>
            </div>
            <div>
              <h2>No half hour to spare?</h2>
              <p>
                <Link href="/quick-test">The quick test has 10 questions</Link> and takes
                about five minutes. It has a wider margin of error than this one.
              </p>
            </div>
          </div>
        </TestRunner>
      </div>
    </section>
  );
}
