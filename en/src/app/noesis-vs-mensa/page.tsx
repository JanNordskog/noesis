import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";

const path = "/noesis-vs-mensa";
const title = "Noēsis vs Mensa IQ Challenge – which test should you take?";
const description = "Compare the free Noēsis test with Mensa IQ Challenge by time, question type and feedback. Try a number puzzle and learn what your score means.";
const challenge = "https://www.mensa.org/mensa-iq-challenge/";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: path,
    languages: {
      nb: `https://noesistest.no${path}`,
      en: `https://en.noesistest.no${path}`,
    },
  },
  openGraph: { title, description, url: path, type: "article", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

const rows = [
  ["Questions", "30 questions across five types, including number sequences, word analogies and mental rotation.", "35 visual puzzles. Look for a pattern and choose the missing piece."],
  ["Time", "30 minutes. You can go back and change answers before submitting.", "25 minutes. The puzzles get harder as you progress."],
  ["What you learn", "An estimate, a breakdown by question type and explanations for the answers.", "An indication of how you perform on Mensa’s visual reasoning challenge."],
];

export default function Comparison() {
  return (
    <article className="container-x max-w-4xl py-12 md:py-16">
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Noēsis vs Mensa", path }])} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: title,
        description, url: SITE_URL + path, inLanguage: "en", citation: challenge,
        author: { "@type": "Organization", name: "Noēsis" },
      }} />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">Compare IQ tests</p>
      <h1 className="mt-3 font-display text-4xl font-black sm:text-6xl">Noēsis vs Mensa<br />
        <span className="text-violet">Which test should you take?</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">If you enjoy finding patterns in shapes against the clock, try Mensa IQ Challenge. If you want to compare your reasoning across words, numbers and shapes and review your mistakes, try Noēsis.</p>
      <div className="my-10 divide-y-2 divide-ink border-y-2 border-ink">
        {rows.map(([label, noesis, mensa]) => (
          <section key={label} className="grid gap-4 py-6 sm:grid-cols-[1fr_2fr_2fr] sm:gap-8">
            <h2 className="font-display text-xl font-bold">{label}</h2>
            <p><strong className="mb-1 block text-violet">Noēsis</strong>{noesis}</p>
            <p><strong className="mb-1 block">Mensa IQ Challenge</strong>{mensa}</p>
          </section>
        ))}
      </div>
      <section className="rounded-3xl border-2 border-ink bg-grape p-6 text-paper sm:p-9">
        <h2 className="font-display text-xl font-bold text-gold">Try a question that sets them apart</h2>
        <p className="my-5 font-display text-3xl font-semibold">Which number follows 3, 6, 11, 18, 27?</p>
        <details>
          <summary className="cursor-pointer font-semibold underline underline-offset-4">Reveal the answer and the pattern</summary>
          <p className="mt-4 leading-relaxed">38. The gaps are 3, 5, 7 and 9. Add the next odd number, 11, to 27. That’s the kind of number sequence you might see on Noēsis. On the Mensa challenge you look for rules in shapes.</p>
        </details>
      </section>
      <h2 className="mb-3 mt-10 font-display text-2xl font-bold">Can I use my score to join Mensa?</h2>
      <p className="leading-relaxed">Neither online result qualifies you for Mensa membership. The two scores can differ because the tasks and scoring methods differ. For admission requirements and accepted test results, see <a className="underline" href="https://www.mensa.org/getting-your-iq-tested-faqs/">Mensa International</a>.</p>
      <div className="my-8 flex flex-wrap items-center gap-5">
        <ButtonLink href="/test" size="lg">Take Noēsis for free</ButtonLink>
        <a className="font-semibold underline" href={challenge}>Visit Mensa IQ Challenge</a>
      </div>
      <Link className="underline" href="/methodology">How Noēsis estimates your score</Link>
      <p className="mt-4 text-sm text-ink-soft">Written by Noēsis. We are independent of Mensa.</p>
    </article>
  );
}
