import { pageMeta } from "@/lib/meta";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { BellCurve } from "@/components/test/BellCurve";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Methodology: how we estimate IQ, and the limits",
  description:
    "Read how your answers become an IQ number, with weighting by difficulty and a scale averaging 100. See what an online test cannot tell you.",
  path: "/methodology",
});

export default function Methodology() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Methodology", path: "/methodology" },
        ])}
      />
      <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
        How we turn answers into a number
      </h1>
      <p className="mt-4 text-lg text-ink-soft">
        This page shows how the score is worked out, and what it cannot tell you.
      </p>

      <div className="mt-10 space-y-8 leading-relaxed text-ink-soft [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_strong]:text-ink">
        <div>
          <h2>What an IQ score is</h2>
          <p className="mt-3">
            Modern IQ is a <strong>relative</strong> measure. Your raw answers
            mean nothing on their own; what matters is how you compare to
            everyone else. Standardised tests are scaled so the average is{" "}
            <strong>100</strong> and the <strong>standard deviation is 15</strong>.
            That single fact explains the whole scale:
          </p>
          <ul className="mt-4 space-y-2">
            <li>• about <strong>68%</strong> of people score between 85 and 115;</li>
            <li>• about <strong>95%</strong> score between 70 and 130;</li>
            <li>• roughly the top <strong>2%</strong> score 130 or above.</li>
          </ul>
        </div>

        <div>
          <h2>Our scoring, step by step</h2>
          <ol className="mt-3 space-y-3">
            <li>
              <strong>1. Weighted score.</strong> Each of the {site.questionCount}{" "}
              questions has a difficulty weight (1 = easy, 2 = medium, 3 = hard).
              We add up the weights of the questions you answered correctly and
              divide by the maximum possible, which gives a performance ratio from 0
              to 1.
            </li>
            <li>
              <strong>2. Map to the curve.</strong> That ratio is converted into
              a standard score using a calibration where a typical timed
              performance lands near 100, a near-perfect run approaches the
              gifted range, and weaker performances fall below the midpoint.
            </li>
            <li>
              <strong>3. Deviation IQ.</strong> The result is expressed as{" "}
              <code className="rounded bg-paper-deep px-1.5 py-0.5 text-sm text-ink">
                IQ = 100 + 15 × z
              </code>
              , clamped to a sensible display range (55–145), and your percentile
              is read straight off the normal distribution.
            </li>
          </ol>
          <div className="mt-6 rounded-lg border border-line bg-white p-5">
            <BellCurve iq={122} />
            <p className="mt-1 text-center text-xs text-ink-soft">
              Example: a score of 122 sits well into the upper tail.
            </p>
          </div>
        </div>

        <div>
          <h2>Why &ldquo;culture-fair&rdquo; matters</h2>
          <p className="mt-3">
            Our visual sections (the matrices and spatial puzzles) are designed
            in the tradition of <strong>Raven&apos;s Progressive Matrices</strong>.
            They rely on pattern and rule-finding rather than vocabulary or
            schooling, so they travel across languages and backgrounds and get
            closer to <em>fluid</em> intelligence: your raw reasoning power.
          </p>
        </div>

        <div>
          <h2>Sources</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li>
              <a href="https://dictionary.apa.org/iq" className="font-semibold text-accent underline">
                APA Dictionary of Psychology: IQ
              </a>
            </li>
            <li>
              <a href="https://dictionary.apa.org/deviation-iq" className="font-semibold text-accent underline">
                APA Dictionary of Psychology: deviation IQ
              </a>
            </li>
          </ul>
        </div>

        <div id="disclaimer" className="scroll-mt-24 rounded-lg border border-line bg-paper-deep p-6">
          <h2>Limits</h2>
          <p className="mt-3">
            This is a <strong>free online test</strong>,
            not a clinical instrument. A real diagnostic IQ assessment (like the
            WAIS) is administered one-to-one by a trained psychologist and normed
            on thousands of people. A test in a browser cannot replace that. Your result is an estimate with a margin of error. It is not a medical or psychological diagnosis.
          </p>
        </div>
      </div>

      <div className="mt-10">
        <ButtonLink href="/test" size="lg">
          Take the free test
        </ButtonLink>
      </div>
    </section>
  );
}
