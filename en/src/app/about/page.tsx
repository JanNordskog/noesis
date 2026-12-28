import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/brand/icons";
import { JsonLd, breadcrumbLd, organizationLd } from "@/components/seo/JsonLd";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "About Noēsis: who makes this IQ test",
  description:
    "Noēsis is a free IQ test made by Norprog, a Norwegian web agency. Read how the tests are made, what they cannot tell you and how to report a mistake.",
  path: "/about",
  absolute: true,
});

export default function About() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd data={organizationLd()} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "About Noēsis", path: "/about" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        About Noēsis
      </p>
      <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">Who is behind Noēsis?</h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Noēsis is made by <a href="https://norprog.no" className="font-semibold text-violet underline">Norprog</a>, a Norwegian web agency. We built it because many “free” IQ
            tests only ask for payment once you want to see your result.
      </p>

      <div className="mt-10 space-y-8 leading-relaxed text-ink-soft [&_a]:font-semibold [&_a]:text-violet [&_a]:underline [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_p]:mt-3">
        <div>
          <h2>How the tests are made</h2>
          <p>
            We wrote the questions ourselves, in the style of well-known question types: shape
            patterns, number series, word pairs, logic and spatial reasoning. Each question has
            one correct answer and an explanation you can read afterwards. The full scoring method
            is on the <Link href="/methodology">methodology page</Link>.
          </p>
        </div>
        <div>
          <h2>What the tests are not</h2>
          <p>
            The IQ test is an estimate for curious people, not a clinical test. The EQ, SQ, AQ,
            MQ, PQ and TQ tests are self-assessments, not validated psychological tests. If you
            need an assessment, see a psychologist.
          </p>
        </div>
        <div>
          <h2>What it costs</h2>
          <p>
            Nothing. You get the full result without an account, email or payment, and the site
            has no ads. Your answers stay on your device. Read more under <Link href="/privacy">privacy</Link>.
          </p>
        </div>
        <div>
          <h2>Found a mistake?</h2>
          <p>
            Write to <a href="mailto:hei@norprog.no">hei@norprog.no</a>. Tell us which question or page it is about. We correct mistakes in
            questions, answers and text when we hear about them.
          </p>
        </div>
      </div>

      <div className="mt-10">
        <ButtonLink href="/test" size="lg">
          Take the free IQ test <ArrowRightIcon className="h-5 w-5" />
        </ButtonLink>
      </div>
    </section>
  );
}
