import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { BellCurve } from "@/components/test/BellCurve";
import { ArrowRightIcon } from "@/components/brand/icons";
import { percentBelow, scoreParams } from "@/lib/iq";
import { site } from "@/lib/site";

type Props = { params: Promise<{ iq: string }> };

export const dynamicParams = false;
export const generateStaticParams = scoreParams;

// Made for links between friends, not for Google: 91 near-identical pages should not be indexed.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { iq } = await params;
  const title = `I scored ${iq} on this IQ test. Can you beat me?`;
  const description = `Take the same free test: ${site.questionCount} questions, instant results, no sign-up.`;
  return {
    title,
    description,
    robots: { index: false, follow: true },
    alternates: { canonical: `/result/${iq}` },
    openGraph: { title, description, url: `/result/${iq}`, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function SharedResult({ params }: Props) {
  const iq = Number((await params).iq);
  return (
    <section className="container-x max-w-2xl py-12 text-center md:py-16">
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        You have been challenged
      </p>
      <h1 className="mt-3 font-display text-4xl font-black leading-tight sm:text-5xl">
        Someone scored <span className="text-violet">{iq}</span>. Can you beat it?
      </h1>
      <div className="mt-8 rounded-[var(--radius-card)] border-2 border-ink bg-white p-6 shadow-[var(--shadow-pop)]">
        <BellCurve iq={iq} />
        <p className="mt-3 text-ink-soft">
          An IQ of {iq} is higher than about {Math.round(percentBelow(iq))}% of the
          population.{" "}
          <a href="/iq-scale" className="font-semibold text-violet underline">
            See the full IQ scale
          </a>
        </p>
      </div>
      <ButtonLink href="/test" size="lg" className="mt-8">
        Take the free test <ArrowRightIcon className="h-5 w-5" />
      </ButtonLink>
      <p className="mt-4 text-sm text-ink-soft">
        {site.questionCount} questions in about {site.timeLimitMinutes} minutes.
        Your full result right away, with no email or payment.
      </p>
    </section>
  );
}
