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
  title: "Gratis IQ-test på svenska: resultat direkt, utan e-post",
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
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Gratis IQ-test på svenska: resultat direkt</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">Testet har 30 uppgifter och tar ungefär 30 minuter. Du behöver inte uppge e-post. När du lämnar in får du ett uppskattat IQ-tal, antal rätt i varje kategori och en förklaring till varje uppgift.</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href="/test" size="lg">Starta IQ-testet</ButtonLink>
              <ButtonLink href="/snabbtest" size="lg" variant="secondary">Snabbtest på 5 minuter</ButtonLink>
            </div>
            <p className="mt-5 max-w-lg text-ink-soft">Det kostar ingenting och du behöver varken konto eller e-post.</p>
          </div>
          <div id="sample" className="scroll-mt-24 rounded-lg border border-line p-5 sm:p-7">
            <h2 className="text-lg font-bold">Prova en uppgift från testet</h2>
            <SampleQuestion question={sample} right="Rätt." wrong="Det var fel. Rätt svar är" optionLabel="Alternativ" />
          </div>
        </div>
      </section>

      <section id="categories" className="container-x mt-20 scroll-mt-24">
        <SectionHeading title="Det här testas du i" sub="De 30 uppgifterna är fördelade på fem typer. De första är lätta och sedan blir de svårare." />
        <dl className="mt-6 max-w-3xl divide-y divide-line border-y border-line">
          {CATEGORIES.map((c) => (
            <div key={c.key} className="gap-6 py-4 sm:grid sm:grid-cols-[14rem_1fr]">
              <dt className="font-semibold">{c.label}</dt>
              <dd className="mt-1 text-ink-soft sm:mt-0">{c.blurb}</dd>
            </div>
          ))}
        </dl>
        <h2 className="mt-12 text-2xl font-bold">Så går testet till</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
          Du kan hoppa över uppgifter, gå tillbaka och ändra svar tills du lämnar in. Resultatet räknas ut i din webbläsare och placeras på den vanliga IQ-skalan.{" "}
          <Link href="/how-it-works" className="font-semibold text-accent underline">Läs mer om hur det går till</Link>.
        </p>
      </section>

      <section id="iq-skala" className="container-x mt-20 scroll-mt-24">
        <SectionHeading
          title="Vad betyder IQ-resultatet?"
          sub="IQ-skalan har medelvärdet 100 och standardavvikelsen 15. Ungefär hälften av alla får mellan 90 och 109."
        />
        <div className="mt-6 max-w-3xl overflow-x-auto rounded-lg border border-line bg-white">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">IQ-tal, nivå och andel av befolkningen</caption>
            <thead className="border-b border-line font-display">
              <tr>
                <th scope="col" className="px-5 py-3">IQ-tal</th>
                <th scope="col" className="px-5 py-3">Nivå</th>
                <th scope="col" className="px-5 py-3">Andel av befolkningen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-ink-soft">
              {[
                ["130 och över", "Mycket högt", "ca. 2 %"],
                ["120–129", "Klart över medel", "ca. 7 %"],
                ["110–119", "Över medel", "ca. 16 %"],
                ["90–109", "Genomsnittligt", "ca. 50 %"],
                ["80–89", "Under medel", "ca. 16 %"],
                ["Under 80", "Lågt", "ca. 9 %"],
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
          Andelarna följer av normalfördelningen. Ett test på nätet ger en uppskattning med felmarginal, inte en diagnos.{" "}
          <Link href="/iq-skala" className="font-semibold text-accent underline">
            Ta reda på vad ett IQ-tal betyder
          </Link>
          {", "}
          <Link href="/methodology" className="font-semibold text-accent underline">
            se hur vi räknar ut poängen
          </Link>
          , eller{" "}
          <Link href="/practice" className="font-semibold text-accent underline">
            öva på IQ-uppgifter med facit
          </Link>{" "}
          först.
        </p>
      </section>

      <section className="container-x mt-20">
        <SectionHeading title="Andra test" sub="Det här är korta självskattningar av känslor, samspel, motgångar, val, stress och teknik. De bygger på dina egna svar och är inte utprövade psykologiska test." />
        <div className="mt-6 max-w-3xl">
          <QuotientCards />
        </div>
        <p className="mt-4">
          <Link href="/sju-intelligenser" className="font-semibold text-accent underline">Läs om alla sju</Link>
        </p>
      </section>

      <section className="container-x mt-20">
        <SectionHeading title="Vanliga frågor" />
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
          <ButtonLink href="/test">Starta IQ-testet</ButtonLink>
          <ButtonLink href="/faq" variant="secondary">Alla frågor och svar</ButtonLink>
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
