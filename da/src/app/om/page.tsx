import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/brand/icons";
import { JsonLd, breadcrumbLd, organizationLd } from "@/components/seo/JsonLd";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Om Noēsis: hvem der står bag IQ-testen",
  description:
    "Noēsis er en gratis IQ-test lavet af det norske webbureau Norprog. Læs, hvordan testene er lavet, hvad de ikke kan sige, og hvordan du melder fejl.",
  path: "/om",
  absolute: true,
});

export default function About() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd data={organizationLd()} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Forside", path: "/" },
          { name: "Om Noēsis", path: "/om" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        Om Noēsis
      </p>
      <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">Hvem står bag Noēsis?</h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Noēsis er lavet af <a href="https://norprog.no" className="font-semibold text-violet underline">Norprog</a>, et norsk webbureau. Vi lavede testen, fordi mange »gratis«
            IQ-test først beder om betaling, når du vil se resultatet.
      </p>

      <div className="mt-10 space-y-8 leading-relaxed text-ink-soft [&_a]:font-semibold [&_a]:text-violet [&_a]:underline [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_p]:mt-3">
        <div>
          <h2>Sådan er testene lavet</h2>
          <p>
            Vi har selv lavet opgaverne i samme stil som kendte opgavetyper: figurmønstre,
            talrækker, ordpar, logik og rumforståelse. Hver opgave har ét rigtigt svar og en
            forklaring, du kan læse bagefter. Hele pointberegningen står på <Link href="/methodology">metodesiden</Link>.
          </p>
        </div>
        <div>
          <h2>Hvad testene ikke er</h2>
          <p>
            IQ-testen er et skøn for nysgerrige, ikke en klinisk test. Testene for EQ, SQ, AQ, MQ,
            PQ og TQ er selvvurderinger, ikke afprøvede psykologiske test. Har du brug for en
            udredning, skal du gå til en psykolog.
          </p>
        </div>
        <div>
          <h2>Hvad det koster</h2>
          <p>
            Ingenting. Du får hele resultatet uden konto, e-mail eller betaling, og siden har
            ingen annoncer. Dine svar bliver på din enhed. Læs mere under <Link href="/privacy">privatliv</Link>.
          </p>
        </div>
        <div>
          <h2>Fandt du en fejl?</h2>
          <p>
            Skriv til <a href="mailto:hei@norprog.no">hei@norprog.no</a>. Fortæl gerne, hvilken opgave eller side det gælder. Vi retter fejl i
            opgaver, facit og tekst, når vi får besked om dem.
          </p>
        </div>
      </div>

      <div className="mt-10">
        <ButtonLink href="/test" size="lg">
          Tag den gratis IQ-test <ArrowRightIcon className="h-5 w-5" />
        </ButtonLink>
      </div>
    </section>
  );
}
