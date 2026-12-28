import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { PracticeRunner } from "@/components/practice/PracticeRunner";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";

const title = "IQ test practice: free questions with answers";
const description =
  "Practise IQ questions for free: patterns, number series, words, logic and spatial tasks. Get the answer, an explanation and a strategy at once.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternates("/practice"),
  openGraph: { title, description, url: "/practice", images: ["/opengraph-image"] },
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
            IQ test practice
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
