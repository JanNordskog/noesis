import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";

const path = "/noesis-vs-mensa";
const title = "Noēsis eller Mensa – vilket IQ-test på nätet passar dig?";
const description = "Jämför Noēsis och Mensa IQ Challenge. Se hur lång tid de tar, vilka uppgifter du får och vad du kan använda resultatet till.";
const challenge = "https://www.mensa.org/mensa-iq-challenge/";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: alternates(path),
  openGraph: { title, description, url: path, type: "article", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

const rows = [
  ["Uppgifter", "30 uppgifter av fem typer. Du möter bland annat talserier, ordpar och rumslig rotation.", "35 visuella uppgifter där du hittar mönstret och väljer brickan som saknas."],
  ["Tid", "30 minuter. Du kan gå tillbaka och ändra svar under tiden.", "25 minuter. Uppgifterna blir gradvis svårare."],
  ["Vad får du veta?", "Du får en uppskattning, en översikt per uppgiftstyp och förklaringar till svaren.", "Du får en indikation på hur du klarar Mensas uppgiftstyp."],
];

export default function Comparison() {
  return (
    <article className="container-x max-w-4xl py-12 md:py-16">
      <JsonLd data={breadcrumbLd([{ name: "Hem", path: "/" }, { name: "Noēsis eller Mensa", path }])} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: title,
        description, url: SITE_URL + path, inLanguage: "sv", citation: challenge,
        author: { "@type": "Organization", name: "Noēsis" },
      }} />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">Jämför IQ-test</p>
      <h1 className="mt-3 font-display text-4xl font-black sm:text-6xl">Noēsis eller Mensa<br />
        <span className="text-violet">Vilket test passar dig?</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">Vill du helst lösa figuruppgifter på tid? Prova Mensa IQ Challenge. Vill du se hur det går med både tal, ord och figurer och förstå dina fel efteråt, prova Noēsis.</p>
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
        <h2 className="font-display text-xl font-bold text-gold">Prova en av skillnaderna själv</h2>
        <p className="my-5 font-display text-3xl font-semibold">Vilket tal kommer efter 3, 6, 11, 18, 27?</p>
        <details>
          <summary className="cursor-pointer font-semibold underline underline-offset-4">Se svaret och mönstret</summary>
          <p className="mt-4 leading-relaxed">38. Skillnaderna mellan talen är 3, 5, 7 och 9. Lägg till nästa udda tal, 11, så får du 38. En sådan talserie är ett exempel på vad du möter i Noēsis. I Mensas test på nätet letar du efter regler i figurer.</p>
        </details>
      </section>
      <h2 className="mb-3 mt-10 font-display text-2xl font-bold">Kan jag använda resultatet för att söka medlemskap?</h2>
      <p className="leading-relaxed">Inget av de här testen på nätet kvalificerar dig till Mensa. Poängen kan också variera eftersom uppgifterna och beräkningssätten är olika. Om målet är medlemskap hittar du information om godkända test hos <a className="underline" href="https://www.mensa.se/">Mensa Sverige</a>.</p>
      <div className="my-8 flex flex-wrap items-center gap-5">
        <ButtonLink href="/test" size="lg">Gör Noēsis gratis</ButtonLink>
        <a className="font-semibold underline" href={challenge}>Se Mensa IQ Challenge</a>
      </div>
      <Link className="underline" href="/methodology">Så räknar Noēsis ut resultatet</Link>
      <p className="mt-4 text-sm text-ink-soft">Skrivet av Noēsis. Vi är oberoende av Mensa.</p>
    </article>
  );
}
