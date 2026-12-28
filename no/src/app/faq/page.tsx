import Link from "next/link";
import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/brand/icons";
import { JsonLd, breadcrumbLd, faqLd } from "@/components/seo/JsonLd";
import { FAQS } from "@/lib/faq";

export const metadata: Metadata = {
  title: "IQ-test: vanlige spørsmål og svar",
  description:
    "Er IQ-testen virkelig gratis? Hvordan regnes poengsummen ut, hvor nøyaktig er en test på nett, og hva er en god skår? Her får du korte svar.",
  alternates: alternates("/faq"),
};

export default function FaqPage() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd data={faqLd(FAQS)} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Hjem", path: "/" },
          { name: "Vanlige spørsmål", path: "/faq" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        Vanlige spørsmål
      </p>
      <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">
        Ofte stilte spørsmål
      </h1>
      <p className="mt-4 text-lg text-ink-soft">
        Alt du måtte lure på før (eller etter) du tar testen.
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
        Les mer om{" "}
        <Link href="/sju-intelligenser" className="font-semibold text-violet underline">
          IQ, EQ, SQ, AQ, MQ, PQ og TQ
        </Link>
        .
      </p>

      <div className="mt-10 rounded-[var(--radius-card)] border-2 border-ink bg-violet p-8 text-center text-white shadow-[var(--shadow-pop)]">
        <h2 className="font-display text-2xl font-black">Fortsatt nysgjerrig?</h2>
        <p className="mt-2 text-white/85">Det finnes bare én måte å finne tallet ditt på.</p>
        <div className="mt-5 flex justify-center">
          <ButtonLink href="/test" size="lg" variant="secondary" className="border-white">
            Ta gratis test <ArrowRightIcon className="h-5 w-5" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
