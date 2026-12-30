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
  title: "Gratis IQ-test på dansk: resultat med det samme, uden e-mail",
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
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Gratis IQ-test på dansk: resultat med det samme</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">Testen har 30 opgaver og tager cirka 30 minutter. Du skal ikke oplyse din e-mail. Når du afleverer, får du et anslået IQ-tal, antal rigtige i hver kategori og en forklaring på hver opgave.</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href="/test" size="lg">Start IQ-testen</ButtonLink>
              <ButtonLink href="/hurtigtest" size="lg" variant="secondary">Hurtigtest på 5 minutter</ButtonLink>
            </div>
            <p className="mt-5 max-w-lg text-ink-soft">Det koster ikke noget, og du behøver hverken konto eller e-mail.</p>
          </div>
          <div id="sample" className="scroll-mt-24 rounded-lg border border-line p-5 sm:p-7">
            <h2 className="text-lg font-bold">Prøv en opgave fra testen</h2>
            <SampleQuestion question={sample} right="Rigtigt." wrong="Det var forkert. Det rigtige svar er" optionLabel="Mulighed" />
          </div>
        </div>
      </section>

      <section id="categories" className="container-x mt-20 scroll-mt-24">
        <SectionHeading title="Det bliver du testet i" sub="De 30 opgaver er fordelt på fem typer. De første er lette, og derefter bliver de sværere." />
        <dl className="mt-6 max-w-3xl divide-y divide-line border-y border-line">
          {CATEGORIES.map((c) => (
            <div key={c.key} className="gap-6 py-4 sm:grid sm:grid-cols-[14rem_1fr]">
              <dt className="font-semibold">{c.label}</dt>
              <dd className="mt-1 text-ink-soft sm:mt-0">{c.blurb}</dd>
            </div>
          ))}
        </dl>
        <h2 className="mt-12 text-2xl font-bold">Sådan foregår testen</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
          Du kan springe opgaver over, gå tilbage og ændre svar, indtil du afleverer. Resultatet beregnes i din browser og placeres på den almindelige IQ-skala.{" "}
          <Link href="/how-it-works" className="font-semibold text-accent underline">Læs mere om, hvordan det foregår</Link>.
        </p>
      </section>

      <section id="iq-skala" className="container-x mt-20 scroll-mt-24">
        <SectionHeading
          title="Hvad betyder IQ-resultatet?"
          sub="IQ-skalaen har et gennemsnit på 100 og en standardafvigelse på 15. Cirka halvdelen af alle ligger mellem 90 og 109."
        />
        <div className="mt-6 max-w-3xl overflow-x-auto rounded-lg border border-line bg-white">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">IQ-tal, niveau og andel af befolkningen</caption>
            <thead className="border-b border-line font-display">
              <tr>
                <th scope="col" className="px-5 py-3">IQ-tal</th>
                <th scope="col" className="px-5 py-3">Niveau</th>
                <th scope="col" className="px-5 py-3">Andel af befolkningen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-ink-soft">
              {[
                ["130 og over", "Meget høj", "ca. 2 %"],
                ["120–129", "Klart over gennemsnittet", "ca. 7 %"],
                ["110–119", "Over gennemsnittet", "ca. 16 %"],
                ["90–109", "Gennemsnitlig", "ca. 50 %"],
                ["80–89", "Under gennemsnittet", "ca. 16 %"],
                ["Under 80", "Lav", "ca. 9 %"],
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
          Andelene følger af normalfordelingen. En test på nettet giver et skøn med fejlmargen, ikke en diagnose.{" "}
          <Link href="/iq-skala" className="font-semibold text-accent underline">
            Find ud af, hvad et IQ-tal betyder
          </Link>
          {", "}
          <Link href="/methodology" className="font-semibold text-accent underline">
            se, hvordan vi beregner resultatet
          </Link>
          , eller{" "}
          <Link href="/practice" className="font-semibold text-accent underline">
            øv dig på IQ-opgaver med facit
          </Link>{" "}
          først.
        </p>
      </section>

      <section className="container-x mt-20">
        <SectionHeading title="Andre test" sub="Det er korte selvvurderinger af følelser, samspil, modgang, valg, stress og teknologi. De bygger på dine egne svar og er ikke afprøvede psykologiske test." />
        <div className="mt-6 max-w-3xl">
          <QuotientCards />
        </div>
        <p className="mt-4">
          <Link href="/syv-intelligenser" className="font-semibold text-accent underline">Læs om alle syv</Link>
        </p>
      </section>

      <section className="container-x mt-20">
        <SectionHeading title="Ofte stillede spørgsmål" />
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
          <ButtonLink href="/faq" variant="secondary">Alle spørgsmål og svar</ButtonLink>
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
