import Link from "next/link";
import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { IqLookup } from "@/components/IqLookup";
import { ArrowRightIcon } from "@/components/brand/icons";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { percentBelow } from "@/lib/iq";

const title = "IQ level scale: pick a score, see who is below";
const description =
  "Pick any IQ score and see what percentage of people score lower. See what counts as a normal or high IQ level, with a percentile chart.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternates("/iq-scale"),
  openGraph: { title, description, url: "/iq-scale", type: "article", images: ["/opengraph-image"] },
};

const ROWS = [70, 80, 85, 90, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145];
const fmt = (n: number) =>
  n.toLocaleString("en-GB", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export default function IqScale() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "IQ scale", path: "/iq-scale" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        IQ scale
      </p>
      <h1 className="mt-2 font-display text-4xl font-black leading-tight sm:text-5xl">
        What is a normal or high IQ?
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">
        <strong className="text-ink">The average IQ is 100.</strong> About two in
        three people score between 85 and 115, which counts as normal. An IQ of 130
        or more is higher than about 98 in 100 people get.
      </p>

      <div className="mt-8">
        <IqLookup />
      </div>

      <div className="mt-12 space-y-10 leading-relaxed text-ink-soft [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_p]:mt-3">
        <div>
          <h2>IQ percentile chart</h2>
          <div className="mt-4 overflow-x-auto rounded-[var(--radius-card)] border-2 border-line bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b-2 border-line font-display text-ink">
                <tr>
                  <th scope="col" className="px-5 py-3">IQ</th>
                  <th scope="col" className="px-5 py-3">Score lower</th>
                  <th scope="col" className="px-5 py-3">Score higher</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {ROWS.map((iq) => (
                  <tr key={iq}>
                    <th scope="row" className="px-5 py-2.5 font-semibold text-ink">{iq}</th>
                    <td className="px-5 py-2.5">{fmt(percentBelow(iq))}%</td>
                    <td className="px-5 py-2.5">{fmt(100 - percentBelow(iq))}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm">
            Calculated from the normal distribution with a mean of 100 and a standard deviation of 15.
          </p>
        </div>
        <div>
          <h2>What counts as a high IQ?</h2>
          <p>
            There is no official cut-off, but 130 is often used. That is higher than about
            98% of people, which is also what Mensa asks for. An IQ of 120 is higher than
            about nine in ten.
          </p>
        </div>
        <div>
          <h2>Why do some people say 148 and others 130 for the same result?</h2>
          <p>
            Tests use different standard deviations. Most use 15, while the Cattell scale
            uses 24, so 148 on the Cattell scale equals 130 on the usual one. The
            percentile is the same, and that is the number to compare.
          </p>
        </div>
        <div>
          <h2>Does IQ change with age?</h2>
          <p>
            Professional tests compare you with people your own age, so the average is 100
            in every age group. Our test is made for adults and has no separate age norms,
            so it is not suited to measuring a child&apos;s IQ. Tests for children, such as
            the WISC, are given by a psychologist or another trained professional.
          </p>
        </div>
        <div>
          <h2>How accurate is an IQ score?</h2>
          <p>
            Every IQ test has a margin of error. If you get 112, think &ldquo;roughly 106 to
            118&rdquo; rather than an exact number. A free online test gives an estimate and
            cannot replace a test with a psychologist.{" "}
            <Link href="/methodology" className="font-semibold text-violet underline">
              How we calculate the score
            </Link>
            .
          </p>
        </div>
        <div>
          <h2>Are there measures other than IQ?</h2>
          <p>
            IQ is about reasoning. You can also read about{" "}
            <Link href="/seven-intelligences" className="font-semibold text-violet underline">
              EQ, SQ, AQ, MQ, PQ and TQ
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="mt-12 rounded-[var(--radius-card)] border-2 border-ink bg-violet p-8 text-center text-white shadow-[var(--shadow-pop)]">
        <h2 className="font-display text-3xl font-black">Where do you land?</h2>
        <p className="mt-2 text-white/90">
          30 questions, with your result and answers right away. No sign-up.
        </p>
        <ButtonLink href="/test" size="lg" variant="secondary" className="mt-5">
          Take the free IQ test <ArrowRightIcon className="h-5 w-5" />
        </ButtonLink>
      </div>
    </section>
  );
}
