import { pageMeta } from "@/lib/meta";
import type { Metadata } from "next";
import Link from "next/link";
import { QuotientCards } from "@/components/quotient/QuotientCards";
import { ButtonLink } from "@/components/ui/Button";
import { SampleQuestion } from "@/components/test/SampleQuestion";
import { CATEGORIES } from "@/lib/categories";
import { FAQS } from "@/lib/faq";
import { QUESTIONS } from "@/lib/questions";
import { site } from "@/lib/site";
import { JsonLd, faqLd, organizationLd, websiteLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Free IQ Test with Results and Answers, No Email | Noēsis",
  description: site.description,
  path: "/",
  absolute: true,
});

const websiteData = websiteLd();

export default function Home() {
  const sample = QUESTIONS.find((q) => q.id === "m3")!;
  return (
    <>
      {websiteData && <JsonLd data={websiteData} />}
      <JsonLd data={organizationLd()} />
      <JsonLd data={faqLd(FAQS.slice(0, 4))} />

      <section className="container-x pt-10 md:pt-14">
        <div className="grid items-start gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Free IQ test with 30 questions</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">The test takes about 30 minutes. When you submit, you get an estimated IQ, your score in each category and an explanation of every question.</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href="/test" size="lg">Start the IQ test</ButtonLink>
              <ButtonLink href="/quick-test" size="lg" variant="secondary">5-minute quick test</ButtonLink>
            </div>
            <p className="mt-5 max-w-lg text-ink-soft">It costs nothing, and you do not need an account or an email address.</p>
          </div>
          <div id="sample" className="scroll-mt-24 rounded-lg border border-line p-5 sm:p-7">
            <h2 className="text-lg font-bold">Try a question from the test</h2>
            <SampleQuestion question={sample} right="Correct." wrong="That was wrong. The right answer is" optionLabel="Option" />
          </div>
        </div>
      </section>

      <section id="categories" className="container-x mt-20 scroll-mt-24">
        <SectionHeading title="What the test covers" sub="The 30 questions are split into five types. They start easy and get harder." />
        <dl className="mt-6 max-w-3xl divide-y divide-line border-y border-line">
          {CATEGORIES.map((c) => (
            <div key={c.key} className="gap-6 py-4 sm:grid sm:grid-cols-[14rem_1fr]">
              <dt className="font-semibold">{c.label}</dt>
              <dd className="mt-1 text-ink-soft sm:mt-0">{c.blurb}</dd>
            </div>
          ))}
        </dl>
        <h2 className="mt-12 text-2xl font-bold">Taking the test</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
          You can skip questions, go back and change your answers until you submit. The result is worked out in your browser and placed on the standard IQ scale.{" "}
          <Link href="/how-it-works" className="font-semibold text-accent underline">Read more about how it works</Link>.
        </p>
      </section>

      <section id="iq-scale" className="container-x mt-20 scroll-mt-24">
        <SectionHeading
          title="What does an IQ score mean?"
          sub="The IQ scale has a mean of 100 and a standard deviation of 15. About half of all people score between 90 and 109."
        />
        <div className="mt-6 max-w-3xl overflow-x-auto rounded-lg border border-line bg-white">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">IQ score, level and share of the population</caption>
            <thead className="border-b border-line font-display">
              <tr>
                <th scope="col" className="px-5 py-3">IQ score</th>
                <th scope="col" className="px-5 py-3">Level</th>
                <th scope="col" className="px-5 py-3">Share of people</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-ink-soft">
              {[
                ["130 and above", "Very high", "about 2%"],
                ["120–129", "Well above average", "about 7%"],
                ["110–119", "Above average", "about 16%"],
                ["90–109", "Average", "about 50%"],
                ["80–89", "Below average", "about 16%"],
                ["Below 80", "Low", "about 9%"],
              ].map(([score, level, share]) => (
                <tr key={score}>
                  <th scope="row" className="px-5 py-3 font-semibold text-ink">{score}</th>
                  <td className="px-5 py-3">{level}</td>
                  <td className="px-5 py-3">{share}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-soft">
          The shares follow from the normal distribution. An online test gives
          an estimate with a margin of error, not a diagnosis.{" "}
          <Link href="/iq-scale" className="font-semibold text-accent underline">
            Look up what any IQ score means
          </Link>
          {", "}
          <Link href="/methodology" className="font-semibold text-accent underline">
            see how we calculate the score
          </Link>
          , or{" "}
          <Link href="/practice" className="font-semibold text-accent underline">
            practise IQ questions with answers
          </Link>{" "}
          first.
        </p>
      </section>

      <section className="container-x mt-20">
        <SectionHeading title="Other tests" sub="These are short self-assessments of feelings, people skills, setbacks, choices, stress and technology. They rest on your own answers and are not validated psychological tests." />
        <div className="mt-6 max-w-3xl">
          <QuotientCards />
        </div>
        <p className="mt-4">
          <Link href="/seven-intelligences" className="font-semibold text-accent underline">Read about all seven</Link>
        </p>
      </section>

      <section className="container-x mt-20">
        <SectionHeading title="Common questions" />
        <div className="mt-6 max-w-3xl divide-y divide-line border-y border-line">
          {FAQS.slice(0, 4).map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
                {f.q}
                <span aria-hidden="true" className="shrink-0 text-2xl font-normal leading-none text-ink-soft group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="/test">Start the IQ test</ButtonLink>
          <ButtonLink href="/faq" variant="secondary">All questions and answers</ButtonLink>
        </div>
      </section>
    </>
  );
}

function SectionHeading({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-bold leading-tight sm:text-3xl">{title}</h2>
      {sub && <p className="mt-3 leading-relaxed text-ink-soft">{sub}</p>}
    </div>
  );
}
