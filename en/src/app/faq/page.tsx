import Link from "next/link";
import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/brand/icons";
import { JsonLd, breadcrumbLd, faqLd } from "@/components/seo/JsonLd";
import { FAQS } from "@/lib/faq";

export const metadata: Metadata = {
  title: "IQ test FAQ: price, scoring and good scores",
  description:
    "Is the IQ test really free? How is the score calculated, how accurate is an online test, and what is a good score? Read the short answers.",
  alternates: alternates("/faq"),
};

export default function FaqPage() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd data={faqLd(FAQS)} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        FAQ
      </p>
      <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">
        Frequently asked questions
      </h1>
      <p className="mt-4 text-lg text-ink-soft">
        Everything you might want to know before (or after) you take the test.
      </p>

      <div className="mt-10 divide-y divide-line rounded-[var(--radius-card)] border-2 border-line bg-white">
        {FAQS.map((f) => (
          <details key={f.q} className="group p-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
              {f.q}
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-line text-ink-soft transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 leading-relaxed text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>

      <p className="mt-6 text-ink-soft">
        Read more about{" "}
        <Link href="/seven-intelligences" className="font-semibold text-violet underline">
          IQ, EQ, SQ, AQ, MQ, PQ and TQ
        </Link>
        .
      </p>

      <div className="mt-10 rounded-[var(--radius-card)] border-2 border-ink bg-violet p-8 text-center text-white shadow-[var(--shadow-pop)]">
        <h2 className="font-display text-2xl font-black">Still curious?</h2>
        <p className="mt-2 text-white/85">There&apos;s only one way to find your number.</p>
        <div className="mt-5 flex justify-center">
          <ButtonLink href="/test" size="lg" variant="secondary" className="border-white">
            Take the free test <ArrowRightIcon className="h-5 w-5" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
