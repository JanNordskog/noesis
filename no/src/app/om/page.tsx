import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/brand/icons";
import { JsonLd, breadcrumbLd, organizationLd } from "@/components/seo/JsonLd";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Om Noēsis: hvem som står bak IQ-testen",
  description:
    "Noēsis er en gratis IQ-test laget av det norske webbyrået Norprog. Les hvordan testene er laget, hva de ikke kan si, og hvordan du melder fra om feil.",
  path: "/om",
  absolute: true,
});

export default function About() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd data={organizationLd()} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Hjem", path: "/" },
          { name: "Om Noēsis", path: "/om" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        Om Noēsis
      </p>
      <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">Hvem står bak Noēsis?</h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Noēsis er laget av <a href="https://norprog.no" className="font-semibold text-violet underline">Norprog</a>, et norsk webbyrå. Vi lagde testen fordi mange «gratis»
            IQ-tester først ber om betaling når du vil se resultatet.
      </p>

      <div className="mt-10 space-y-8 leading-relaxed text-ink-soft [&_a]:font-semibold [&_a]:text-violet [&_a]:underline [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_p]:mt-3">
        <div>
          <h2>Slik er testene laget</h2>
          <p>
            Vi har laget oppgavene selv, i samme stil som kjente oppgavetyper: figurmønstre,
            tallrekker, ordpar, logikk og romforståelse. Hver oppgave har én fasit og en
            forklaring du kan lese etterpå. Hele poengberegningen står på <Link href="/methodology">metodesiden</Link>.
          </p>
        </div>
        <div>
          <h2>Hva testene ikke er</h2>
          <p>
            IQ-testen er et anslag for nysgjerrige, ikke en klinisk test. Testene for EQ, SQ, AQ,
            MQ, PQ og TQ er egenvurderinger, ikke utprøvde psykologiske tester. Trenger du en
            utredning, må du til en psykolog.
          </p>
        </div>
        <div>
          <h2>Hva det koster</h2>
          <p>
            Ingenting. Du får hele resultatet uten konto, e-post eller betaling, og siden har
            ingen annonser. Svarene dine blir på enheten din. Det står mer om det under{" "}
            <Link href="/privacy">personvern</Link>.
          </p>
        </div>
        <div>
          <h2>Fant du en feil?</h2>
          <p>
            Skriv til <a href="mailto:hei@norprog.no">hei@norprog.no</a>. Si gjerne hvilken oppgave eller side det gjelder. Vi retter feil i
            oppgaver, fasit og tekst når vi får vite om dem.
          </p>
        </div>
      </div>

      <div className="mt-10">
        <ButtonLink href="/test" size="lg">
          Ta den gratis IQ-testen <ArrowRightIcon className="h-5 w-5" />
        </ButtonLink>
      </div>
    </section>
  );
}
