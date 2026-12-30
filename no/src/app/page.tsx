import { pageMeta } from "@/lib/meta";
import type { Metadata } from "next";
import Link from "next/link";
import { QuotientCards } from "@/components/quotient/QuotientCards";
import { ButtonLink } from "@/components/ui/Button";
import { SampleQuestion } from "@/components/test/SampleQuestion";
import { CATEGORIES } from "@/lib/categories";
import { FAQS } from "@/lib/faq";
import { QUESTIONS } from "@/lib/questions";
import { site } from "@/lib/site";
import { JsonLd, faqLd, organizationLd, websiteLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Gratis IQ-test på norsk: resultat med en gang, uten e-post",
  description: site.description,
  path: "/",
  absolute: true,
});

const websiteData = websiteLd();

export default function Home() {
  const sample = QUESTIONS.find((q) => q.id === "m3")!;
  return (
    <>
      {websiteData && <JsonLd data={websiteData} />}
      <JsonLd data={organizationLd()} />
      <JsonLd data={faqLd(FAQS.slice(0, 4))} />

      <section className="container-x pt-10 md:pt-14">
        <div className="grid items-start gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Gratis IQ-test på norsk: resultat med en gang</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">Testen har 30 oppgaver og tar rundt 30 minutter. Du trenger ikke oppgi e-post. Når du leverer, får du et estimert IQ-tall, antall riktige i hver kategori og forklaringen på hver oppgave.</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href="/test" size="lg">Start IQ-testen</ButtonLink>
              <ButtonLink href="/hurtigtest" size="lg" variant="secondary">Hurtigtest på 5 minutter</ButtonLink>
            </div>
            <p className="mt-5 max-w-lg text-ink-soft">Det koster ingenting, og du trenger verken konto eller e-post.</p>
          </div>
          <div id="sample" className="scroll-mt-24 rounded-lg border border-line p-5 sm:p-7">
            <h2 className="text-lg font-bold">Prøv en oppgave fra testen</h2>
            <SampleQuestion question={sample} right="Riktig." wrong="Det var feil. Riktig svar er" optionLabel="Alternativ" />
          </div>
        </div>
      </section>

      <section id="categories" className="container-x mt-20 scroll-mt-24">
        <SectionHeading title="Dette blir du testet i" sub="De 30 oppgavene er fordelt på fem typer. De første er lette, og så blir de vanskeligere." />
        <dl className="mt-6 max-w-3xl divide-y divide-line border-y border-line">
          {CATEGORIES.map((c) => (
            <div key={c.key} className="gap-6 py-4 sm:grid sm:grid-cols-[14rem_1fr]">
              <dt className="font-semibold">{c.label}</dt>
              <dd className="mt-1 text-ink-soft sm:mt-0">{c.blurb}</dd>
            </div>
          ))}
        </dl>
        <h2 className="mt-12 text-2xl font-bold">Slik foregår testen</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
          Du kan hoppe over oppgaver, gå tilbake og endre svar helt til du leverer. Resultatet regnes ut i nettleseren din og plasseres på den vanlige IQ-skalaen.{" "}
          <Link href="/how-it-works" className="font-semibold text-accent underline">Les mer om gjennomføringen</Link>.
        </p>
      </section>

      <section id="iq-skala" className="container-x mt-20 scroll-mt-24">
        <SectionHeading
          title="Hva betyr IQ-resultatet?"
          sub="IQ-skalaen har et gjennomsnitt på 100 og et standardavvik på 15. Omtrent halvparten av alle skårer mellom 90 og 109."
        />
        <div className="mt-6 max-w-3xl overflow-x-auto rounded-lg border border-line bg-white">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">IQ-skår, nivå og andel av befolkningen</caption>
            <thead className="border-b border-line font-display">
              <tr>
                <th scope="col" className="px-5 py-3">IQ-skår</th>
                <th scope="col" className="px-5 py-3">Nivå</th>
                <th scope="col" className="px-5 py-3">Andel av befolkningen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-ink-soft">
              {[
                ["130 og over", "Svært høy", "ca. 2 %"],
                ["120–129", "Betydelig over gjennomsnittet", "ca. 7 %"],
                ["110–119", "Over gjennomsnittet", "ca. 16 %"],
                ["90–109", "Gjennomsnittlig", "ca. 50 %"],
                ["80–89", "Under gjennomsnittet", "ca. 16 %"],
                ["Under 80", "Lavt", "ca. 9 %"],
              ].map(([score, level, share]) => (
                <tr key={score}>
                  <th scope="row" className="px-5 py-3 font-semibold text-ink">{score}</th>
                  <td className="px-5 py-3">{level}</td>
                  <td className="px-5 py-3">{share}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-soft">
          Andelene følger av normalfordelingen. En nettest gir et estimat med
          feilmargin, ikke en diagnose.{" "}
          <Link href="/iq-skala" className="font-semibold text-accent underline">
            Finn ut hva et IQ-tall betyr
          </Link>
          {", "}
          <Link href="/methodology" className="font-semibold text-accent underline">
            se hvordan vi regner ut poengsummen
          </Link>
          , eller{" "}
          <Link href="/practice" className="font-semibold text-accent underline">
            øv på IQ-oppgaver med fasit
          </Link>{" "}
          først.
        </p>
      </section>

      <section className="container-x mt-20">
        <SectionHeading title="Andre tester" sub="Dette er korte egenvurderinger av følelser, samspill, motgang, valg, stress og teknologi. De bygger på dine egne svar og er ikke utprøvde psykologiske tester." />
        <div className="mt-6 max-w-3xl">
          <QuotientCards />
        </div>
        <p className="mt-4">
          <Link href="/sju-intelligenser" className="font-semibold text-accent underline">Les om alle syv</Link>
        </p>
      </section>

      <section className="container-x mt-20">
        <SectionHeading title="Vanlige spørsmål" />
        <div className="mt-6 max-w-3xl divide-y divide-line border-y border-line">
          {FAQS.slice(0, 4).map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
                {f.q}
                <span aria-hidden="true" className="shrink-0 text-2xl font-normal leading-none text-ink-soft group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="/test">Start IQ-testen</ButtonLink>
          <ButtonLink href="/faq" variant="secondary">Alle spørsmål og svar</ButtonLink>
        </div>
      </section>
    </>
  );
}

function SectionHeading({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-bold leading-tight sm:text-3xl">{title}</h2>
      {sub && <p className="mt-3 leading-relaxed text-ink-soft">{sub}</p>}
    </div>
  );
}
