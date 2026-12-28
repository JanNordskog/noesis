import type { Metadata } from "next";
import Link from "next/link";
import { QuotientArt } from "@/components/quotient/QuotientArt";
import { QuotientProfile } from "@/components/quotient/QuotientProfile";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { alternates } from "@/lib/languages";
import { QUOTIENT_KEYS, pathFor } from "@/lib/quotient-score";
import { QUOTIENTS, TEXT } from "@/lib/quotients";

const path = "/seven-intelligences";
const title = "IQ, EQ, SQ, AQ, MQ, PQ and TQ explained";
const description =
  "What do IQ, EQ, SQ, AQ, MQ, PQ and TQ mean? A short guide to all seven, with a free IQ test and six self-assessments you can take right away.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternates(path),
  openGraph: { title, description, url: path, type: "article" },
};

const EXPLAINED = [
  {
    href: "/test",
    title: "IQ: reasoning",
    text: "IQ is about spotting patterns, drawing conclusions and solving new problems. Our test has 30 tasks with right answers and gives an estimate on the usual IQ scale.",
    link: "Take the IQ test",
  },
  {
    key: "eq" as const,
    href: pathFor("eq"),
    title: "EQ: emotional intelligence",
    text: "EQ concerns your own feelings: noticing them, understanding what set them off and choosing what to do. Researchers have studied emotional intelligence for decades.",
    link: "Take the EQ test",
  },
  {
    key: "sq" as const,
    href: pathFor("sq"),
    title: "SQ: social intelligence",
    text: "SQ concerns other people. Do you see who is uncomfortable? Do you make room for them? Social intelligence is also a research subject, though a hard one to pin down.",
    link: "Take the SQ test",
  },
  {
    key: "aq" as const,
    href: pathFor("aq"),
    title: "AQ: adversity quotient",
    text: "AQ is a popular name for how you meet failure, uncertainty and surprises. It is about recovering and daring to try a new approach.",
    link: "Take the AQ test",
  },
  {
    key: "mq" as const,
    href: pathFor("mq"),
    title: "MQ: moral intelligence",
    text: "MQ is about the gap between what you can do and what you should do: fairness, owning mistakes and boundaries. It is mostly a popular expression.",
    link: "Take the MQ test",
  },
  {
    key: "pq" as const,
    href: pathFor("pq"),
    title: "PQ: physical awareness",
    text: "PQ is used in several ways. Here it means noticing tiredness and stress and getting the recovery you need. It is not a medical assessment.",
    link: "Take the PQ test",
  },
  {
    key: "tq" as const,
    href: pathFor("tq"),
    title: "TQ: technical intelligence",
    text: "TQ is an informal term for how you learn unfamiliar technology, find faults and get used to new systems.",
    link: "Take the TQ test",
  },
];

export default function SevenIntelligences() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd data={breadcrumbLd([{ name: TEXT.home, path: "/" }, { name: TEXT.overviewName, path }])} />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        {TEXT.overviewName}
      </p>
      <h1 className="mt-2 font-display text-4xl font-black leading-tight sm:text-5xl">
        IQ, EQ, SQ, AQ, MQ, PQ and TQ
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">
        What do all the abbreviations mean? IQ is measured with tasks. Emotional and
        social intelligence are studied by researchers. AQ, MQ, PQ and TQ are mostly
        popular terms. Here is a short guide to each, and you can try all seven.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
        This list is not a single theory. It is also different from Howard Gardner&apos;s
        1983 theory of multiple intelligences, which originally named seven others.
      </p>

      <div className="mt-10 space-y-7">
        {EXPLAINED.map((e) => (
          <div key={e.href} className="flow-root">
            {"key" in e && e.key && (
              <QuotientArt quotientKey={e.key} className="mb-3 h-40 rounded-2xl p-3 sm:float-right sm:mb-0 sm:ml-6 sm:h-32 sm:w-44" />
            )}
            <h2 className="font-display text-2xl font-bold">{e.title}</h2>
            <p className="mt-2 leading-relaxed text-ink-soft">{e.text}</p>
            <Link href={e.href} className="mt-2 inline-block font-semibold text-violet underline">
              {e.link}
            </Link>
          </div>
        ))}
      </div>

      <h2 className="mt-12 font-display text-2xl font-bold">How they are measured here</h2>
      <div className="mt-4 overflow-x-auto rounded-[var(--radius-card)] border-2 border-line bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b-2 border-line font-display">
            <tr>
              <th scope="col" className="px-4 py-3">Quotient</th>
              <th scope="col" className="px-4 py-3">What it looks at</th>
              <th scope="col" className="px-4 py-3">How it is measured here</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-ink-soft">
            <tr>
              <th scope="row" className="px-4 py-3 font-semibold text-ink">IQ</th>
              <td className="px-4 py-3">Reasoning and problem solving</td>
              <td className="px-4 py-3">Tasks with right answers</td>
            </tr>
            {QUOTIENT_KEYS.map((key) => (
              <tr key={key}>
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{QUOTIENTS[key].code}</th>
                <td className="px-4 py-3">{QUOTIENTS[key].looksAt}</td>
                <td className="px-4 py-3">Your own answers</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        The six self-assessments are not validated psychological tests and have no
        comparison group. Use them to think about your own habits, not to rank
        yourself or others.
      </p>

      <div className="mt-12">
        <QuotientProfile />
      </div>
    </section>
  );
}
