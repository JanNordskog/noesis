import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Integritet – dina svar lämnar aldrig din enhet",
  description:
    "Noēsis IQ-test är privat från grunden: inget konto, ingen e-post, och dina svar räknas ut helt i din webbläsare. Läs vår integritetspolicy i klartext.",
  alternates: alternates("/privacy"),
};

export default function Privacy() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd
        data={breadcrumbLd([
          { name: "Hem", path: "/" },
          { name: "Integritet", path: "/privacy" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        Integritet
      </p>
      <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">
        Privat från grunden
      </h1>
      <p className="mt-4 text-lg text-ink-soft">
        Vi byggde {site.name} så att du kan hitta din siffra utan att lämna ifrån dig din identitet. Här är hela policyn i klartext.
      </p>

      <div className="mt-10 space-y-7 leading-relaxed text-ink-soft [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink">
        <div>
          <h2>Inget konto, ingen e-post</h2>
          <p className="mt-2">
            Du skapar aldrig ett konto eller uppger en e-postadress för att göra testet eller se hela resultatet. Det finns inget att registrera sig för.
          </p>
        </div>
        <div>
          <h2>Dina svar stannar på din enhet</h2>
          <p className="mt-2">
            Testet räknas ut helt i din webbläsare med JavaScript. Dina enskilda svar och ditt IQ-resultat skickas <strong>inte</strong>{" "}
            till och lagras inte på våra servrar när du gör testet.
          </p>
        </div>
        <div>
          <h2>Vad vi inte gör</h2>
          <p className="mt-2">
            Vi säljer inte data, vi har ingen dold prenumeration och vi låser inte ditt resultat bakom en betalvägg. Vi har inte heller några kakor för statistik.
          </p>
        </div>
        <div>
          <h2>Vi räknar besök, inte personer</h2>
          <p className="mt-2">
            Servern räknar hur många gånger en sida öppnas och faktiskt används, ett test startas eller slutförs och delningsknappen trycks. Vi sparar bara datum, sida, om det var mobil eller dator och vilken webbplats besöket kom från. För snabbtestet räknar vi också hur många som får 0, 1, 2 och upp till 10 rätt, så att vi kan justera skalan. IP-adress och svar ingår inte, så vi kan inte se vem som fick vad. Vi lagrar ingenting på din enhet för att räkna.
          </p>
        </div>
        <div>
          <h2>Att dela är ditt val</h2>
          <p className="mt-2">
            Om du trycker på ”Utmana en vän” skapas en länk med ditt IQ-tal i adressen. Den skickas bara om <em>du</em> skickar den. När någon öppnar länken hämtas sidan med siffran från vår server, men varken ditt namn eller dina svar följer med.
          </p>
        </div>
        <div>
          <h2>Kontakt</h2>
          <p className="mt-2">
            Frågor om integritet? Skicka e-post till{" "}
            <a href="mailto:hei@norprog.no" className="font-semibold text-violet underline">
              hei@norprog.no
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
