import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";

const path = "/noesis-vs-mensa";
const title = "Noēsis vs Mensa – hvilken IQ-test på nett passer for deg?";
const description = "Sammenlign Noēsis og Mensa IQ Challenge. Se hvor lang tid de tar, hva slags oppgaver du får og hva du kan bruke resultatet til.";
const challenge = "https://www.mensa.org/mensa-iq-challenge/";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: path,
    languages: {
      nb: `https://noesistest.no${path}`,
      en: `https://en.noesistest.no${path}`,
    },
  },
  openGraph: { title, description, url: path, type: "article", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

const rows = [
  ["Oppgaver", "30 oppgaver fordelt på fem typer. Du møter blant annet tallrekker, ordpar og romlig rotasjon.", "35 visuelle oppgaver der du finner mønsteret og velger brikken som mangler."],
  ["Tid", "30 minutter. Du kan gå tilbake og endre svar underveis.", "25 minutter. Oppgavene blir gradvis vanskeligere."],
  ["Hva får du vite?", "Du får et estimat, en oversikt per oppgavetype og forklaringer på svarene.", "Du får en indikasjon på hvordan du gjør det på Mensas oppgavetype."],
];

export default function Comparison() {
  return (
    <article className="container-x max-w-4xl py-12 md:py-16">
      <JsonLd data={breadcrumbLd([{ name: "Hjem", path: "/" }, { name: "Noēsis vs Mensa", path }])} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: title,
        description, url: SITE_URL + path, inLanguage: "nb", citation: challenge,
        author: { "@type": "Organization", name: "Noēsis" },
      }} />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">Sammenlign IQ-tester</p>
      <h1 className="mt-3 font-display text-4xl font-black sm:text-6xl">Noēsis vs Mensa<br />
        <span className="text-violet">Hvilken test passer for deg?</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">Har du mest lyst til å løse figuroppgaver på tid? Prøv Mensa IQ Challenge. Hvis du vil se hvordan det går med både tall, ord og figurer og forstå feilene dine etterpå, prøv Noēsis.</p>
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
        <h2 className="font-display text-xl font-bold text-gold">Prøv én av forskjellene selv</h2>
        <p className="my-5 font-display text-3xl font-semibold">Hvilket tall kommer etter 3, 6, 11, 18, 27?</p>
        <details>
          <summary className="cursor-pointer font-semibold underline underline-offset-4">Se svaret og mønsteret</summary>
          <p className="mt-4 leading-relaxed">38. Forskjellene mellom tallene er 3, 5, 7 og 9. Legg til neste oddetall, 11, så får du 38. En slik tallrekke er ett eksempel på hva du møter i Noēsis. I Mensas nettutfordring leter du etter regler i figurer.</p>
        </details>
      </section>
      <h2 className="mb-3 mt-10 font-display text-2xl font-bold">Kan jeg bruke resultatet til å søke om medlemskap?</h2>
      <p className="leading-relaxed">Ingen av disse nettprøvene kvalifiserer deg til Mensa. Poengsummene kan også variere fordi oppgavene og beregningsmåtene er forskjellige. Hvis målet er medlemskap, finner du informasjon om godkjent testing hos <a className="underline" href="https://mensa.no/iq-test/">Mensa Norge</a>.</p>
      <div className="my-8 flex flex-wrap items-center gap-5">
        <ButtonLink href="/test" size="lg">Ta Noēsis gratis</ButtonLink>
        <a className="font-semibold underline" href={challenge}>Se Mensa IQ Challenge</a>
      </div>
      <Link className="underline" href="/methodology">Slik beregner Noēsis resultatet</Link>
      <p className="mt-4 text-sm text-ink-soft">Skrevet av Noēsis. Vi er uavhengige av Mensa.</p>
    </article>
  );
}
