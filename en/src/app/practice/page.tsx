import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { PracticeRunner } from "@/components/practice/PracticeRunner";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free IQ Practice — Train by Category with Instant Feedback",
  description: `Practice for the ${site.name} IQ test for free. Drill abstract matrices, number series, verbal, logic and spatial questions one at a time, with instant feedback, worked explanations and solving strategies. Separate from the real test.`,
  alternates: alternates("/practice"),
  openGraph: {
    title: `Practice & train — ${site.name}`,
    description:
      "Drill IQ-style questions by category with instant feedback and solving strategies.",
    url: `${site.url}/practice`,
  },
};

export default function PracticePage() {
  return (
    <section className="container-x py-10 md:py-14">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Practice", path: "/practice" },
        ])}
      />
      <div className="mx-auto max-w-3xl">
        <header className="mb-8">
          <span className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
            Practice mode
          </span>
          <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">
            Train, learn, improve
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Untimed drills with instant feedback, worked answers and a strategy
            for every question type. These questions are{" "}
            <strong className="text-ink">separate from the real test</strong>, so
            practising here won&apos;t spoil your score.
          </p>
        </header>
        <PracticeRunner />
      </div>
    </section>
  );
}
