import { pageMeta } from "@/lib/meta";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd, breadcrumbLd, faqLd } from "@/components/seo/JsonLd";
import { FAQS } from "@/lib/faq";

export const metadata: Metadata = pageMeta({
  title: "Spørgsmål om IQ-testen: pris, point og resultat",
  description:
    "Svar på ofte stillede spørgsmål om Noēsis' IQ-test: Er den gratis, hvordan beregnes resultatet, og hvad er et godt resultat?",
  path: "/faq",
});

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
      <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
        Ofte stillede spørgsmål
      </h1>
      <p className="mt-4 text-lg text-ink-soft">
        Alt det, du kan være i tvivl om før (eller efter) testen.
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

      <div className="mt-10">
          <ButtonLink href="/test" size="lg">
            Tag gratis test
          </ButtonLink>
        </div>
    </section>
  );
}
