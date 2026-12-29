import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd, breadcrumbLd, faqLd } from "@/components/seo/JsonLd";
import { FAQS } from "@/lib/faq";

export const metadata: Metadata = pageMeta({
  title: "IQ test FAQ: price, scoring and good scores",
  description:
    "Is the IQ test really free? How is the score calculated, how accurate is an online test, and what is a good score? Read the short answers.",
  path: "/faq",
});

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
      <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
        Frequently asked questions
      </h1>
      <p className="mt-4 text-lg text-ink-soft">
        Everything you might want to know before (or after) you take the test.
      </p>

      <div className="mt-10 divide-y divide-line rounded-lg border border-line bg-white">
        {FAQS.map((f) => (
          <details key={f.q} className="group p-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
              {f.q}
              <span aria-hidden="true" className="shrink-0 text-2xl font-normal leading-none text-ink-soft group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 leading-relaxed text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>

      <p className="mt-6 text-ink-soft">
        Read more about{" "}
        <Link href="/seven-intelligences" className="font-semibold text-accent underline">
          IQ, EQ, SQ, AQ, MQ, PQ and TQ
        </Link>
        .
      </p>

      <div className="mt-10">
          <ButtonLink href="/test" size="lg">
            Take the free test
          </ButtonLink>
        </div>
    </section>
  );
}
