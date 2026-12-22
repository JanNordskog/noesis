import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/brand/icons";
import { JsonLd, breadcrumbLd, faqLd } from "@/components/seo/JsonLd";
import { FAQS } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Ofte stillede spørgsmål om IQ-testen – pris, point og hvad der er et godt resultat",
  description:
    "Svar på ofte stillede spørgsmål om Noēsis' gratis IQ-test: om den virkelig er gratis, hvordan resultatet beregnes, hvor præcise IQ-test på nettet er, og hvad der regnes for et godt resultat.",
  alternates: alternates("/faq"),
};

export default function FaqPage() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd data={faqLd(FAQS)} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Forside", path: "/" },
          { name: "Spørgsmål og svar", path: "/faq" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        Spørgsmål og svar
      </p>
      <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">
        Ofte stillede spørgsmål
      </h1>
      <p className="mt-4 text-lg text-ink-soft">
        Alt det, du kan være i tvivl om før (eller efter) testen.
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

      <div className="mt-10 rounded-[var(--radius-card)] border-2 border-ink bg-violet p-8 text-center text-white shadow-[var(--shadow-pop)]">
        <h2 className="font-display text-2xl font-black">Stadig nysgerrig?</h2>
        <p className="mt-2 text-white/85">Der er kun én måde at finde dit tal på.</p>
        <div className="mt-5 flex justify-center">
          <ButtonLink href="/test" size="lg" variant="secondary" className="border-white">
            Tag gratis test <ArrowRightIcon className="h-5 w-5" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
