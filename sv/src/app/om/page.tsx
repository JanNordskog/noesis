import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/brand/icons";
import { JsonLd, breadcrumbLd, organizationLd } from "@/components/seo/JsonLd";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Om Noēsis: vilka som står bakom IQ-testet",
  description:
    "Noēsis är ett gratis IQ-test från den norska webbyrån Norprog. Läs hur testen är gjorda, vad de inte kan säga och hur du rapporterar fel.",
  path: "/om",
  absolute: true,
});

export default function About() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd data={organizationLd()} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Hem", path: "/" },
          { name: "Om Noēsis", path: "/om" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        Om Noēsis
      </p>
      <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">Vilka står bakom Noēsis?</h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Noēsis är gjort av <a href="https://norprog.no" className="font-semibold text-violet underline">Norprog</a>, en norsk webbyrå. Vi gjorde testet eftersom många ”gratis”
            IQ-test ber om betalning först när du vill se resultatet.
      </p>

      <div className="mt-10 space-y-8 leading-relaxed text-ink-soft [&_a]:font-semibold [&_a]:text-violet [&_a]:underline [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_p]:mt-3">
        <div>
          <h2>Så är testen gjorda</h2>
          <p>
            Vi har gjort uppgifterna själva, i samma stil som kända uppgiftstyper: figurmönster,
            talserier, ordpar, logik och rumsuppfattning. Varje uppgift har ett rätt svar och en
            förklaring som du kan läsa efteråt. Hela poängberäkningen finns på <Link href="/methodology">metodsidan</Link>.
          </p>
        </div>
        <div>
          <h2>Vad testen inte är</h2>
          <p>
            IQ-testet är en uppskattning för nyfikna, inte ett kliniskt test. Testen för EQ, SQ,
            AQ, MQ, PQ och TQ är självskattningar, inte beprövade psykologiska test. Behöver du en
            utredning ska du vända dig till en psykolog.
          </p>
        </div>
        <div>
          <h2>Vad det kostar</h2>
          <p>
            Ingenting. Du får hela resultatet utan konto, e-post eller betalning, och sidan har
            inga annonser. Dina svar stannar på din enhet. Läs mer under <Link href="/privacy">integritet</Link>.
          </p>
        </div>
        <div>
          <h2>Hittade du ett fel?</h2>
          <p>
            Skriv till <a href="mailto:hei@norprog.no">hei@norprog.no</a>. Berätta gärna vilken uppgift eller sida det gäller. Vi rättar fel i
            uppgifter, facit och text när vi får veta om dem.
          </p>
        </div>
      </div>

      <div className="mt-10">
        <ButtonLink href="/test" size="lg">
          Gör det gratis IQ-testet <ArrowRightIcon className="h-5 w-5" />
        </ButtonLink>
      </div>
    </section>
  );
}
