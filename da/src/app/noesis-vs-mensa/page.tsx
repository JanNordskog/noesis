import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";

const path = "/noesis-vs-mensa";
const title = "Noēsis eller Mensa – hvilken IQ-test på nettet passer til dig?";
const description = "Sammenlign Noēsis og Mensa IQ Challenge. Se, hvor lang tid de tager, hvilke opgaver du får, og hvad du kan bruge resultatet til.";
const challenge = "https://www.mensa.org/mensa-iq-challenge/";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: alternates(path),
  openGraph: { title, description, url: path, type: "article", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

const rows = [
  ["Opgaver", "30 opgaver af fem typer. Du møder blandt andet talrækker, ordpar og rumlig rotation.", "35 visuelle opgaver, hvor du finder mønsteret og vælger den brik, der mangler."],
  ["Tid", "30 minutter. Du kan gå tilbage og ændre svar undervejs.", "25 minutter. Opgaverne bliver gradvist sværere."],
  ["Hvad får du at vide?", "Du får et skøn, et overblik pr. opgavetype og forklaringer på svarene.", "Du får en indikation af, hvordan du klarer Mensas opgavetype."],
];

export default function Comparison() {
  return (
    <article className="container-x max-w-4xl py-12 md:py-16">
      <JsonLd data={breadcrumbLd([{ name: "Forside", path: "/" }, { name: "Noēsis eller Mensa", path }])} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: title,
        description, url: SITE_URL + path, inLanguage: "da", citation: challenge,
        author: { "@type": "Organization", name: "Noēsis" },
      }} />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">Sammenlign IQ-test</p>
      <h1 className="mt-3 font-display text-4xl font-black sm:text-6xl">Noēsis eller Mensa<br />
        <span className="text-violet">Hvilken test passer til dig?</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">Vil du helst løse figuropgaver på tid? Prøv Mensa IQ Challenge. Vil du se, hvordan det går med både tal, ord og figurer, og forstå dine fejl bagefter, så prøv Noēsis.</p>
      <div className="my-10 divide-y-2 divide-ink border-y-2 border-ink">
        {rows.map(([label, noesis, mensa]) => (
          <section key={label} className="grid gap-4 py-6 sm:grid-cols-[1fr_2fr_2fr] sm:gap-8">
            <h2 className="font-display text-xl font-bold">{label}</h2>
            <p><strong className="mb-1 block text-violet">Noēsis</strong>{noesis}</p>
            <p><strong className="mb-1 block">Mensa IQ Challenge</strong>{mensa}</p>
          </section>
        ))}
      </div>
      <section className="rounded-3xl border-2 border-ink bg-grape p-6 text-paper sm:p-9">
        <h2 className="font-display text-xl font-bold text-gold">Prøv en af forskellene selv</h2>
        <p className="my-5 font-display text-3xl font-semibold">Hvilket tal kommer efter 3, 6, 11, 18, 27?</p>
        <details>
          <summary className="cursor-pointer font-semibold underline underline-offset-4">Se svaret og mønsteret</summary>
          <p className="mt-4 leading-relaxed">38. Forskellene mellem tallene er 3, 5, 7 og 9. Læg det næste ulige tal, 11, til, så får du 38. Sådan en talrække er et eksempel på, hvad du møder i Noēsis. I Mensas test på nettet leder du efter regler i figurer.</p>
        </details>
      </section>
      <h2 className="mb-3 mt-10 font-display text-2xl font-bold">Kan jeg bruge resultatet til at søge om medlemskab?</h2>
      <p className="leading-relaxed">Ingen af disse test på nettet kvalificerer dig til Mensa. Resultaterne kan også variere, fordi opgaverne og beregningsmetoderne er forskellige. Er målet medlemskab, finder du information om godkendte test hos <a className="underline" href="https://mensa.dk/">Mensa Danmark</a>.</p>
      <div className="my-8 flex flex-wrap items-center gap-5">
        <ButtonLink href="/test" size="lg">Tag Noēsis gratis</ButtonLink>
        <a className="font-semibold underline" href={challenge}>Se Mensa IQ Challenge</a>
      </div>
      <Link className="underline" href="/methodology">Sådan beregner Noēsis resultatet</Link>
      <p className="mt-4 text-sm text-ink-soft">Skrevet af Noēsis. Vi er uafhængige af Mensa.</p>
    </article>
  );
}
