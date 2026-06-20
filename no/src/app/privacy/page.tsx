import type { Metadata } from "next";
import { site } from "@/lib/site";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Personvern — svarene dine forlater aldri enheten din",
  description:
    "Noēsis-IQ-testen er privat fra grunnen av: ingen konto, ingen e-post, og svarene dine regnes ut i sin helhet i nettleseren din. Les personvernerklæringen vår i klartekst.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd
        data={breadcrumbLd([
          { name: "Hjem", path: "/" },
          { name: "Personvern", path: "/privacy" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        Personvern
      </p>
      <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">
        Privat fra grunnen av
      </h1>
      <p className="mt-4 text-lg text-ink-soft">
        Vi bygde {site.name} slik at du kan finne tallet ditt uten å gi fra deg
        identiteten din. Her er hele erklæringen i klartekst.
      </p>

      <div className="mt-10 space-y-7 leading-relaxed text-ink-soft [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink">
        <div>
          <h2>Ingen konto, ingen e-post</h2>
          <p className="mt-2">
            Du oppretter aldri en konto eller oppgir en e-postadresse for å ta
            testen eller se hele resultatet. Det er ingenting å registrere seg
            for.
          </p>
        </div>
        <div>
          <h2>Svarene dine blir på enheten din</h2>
          <p className="mt-2">
            Testen regnes ut i sin helhet i nettleseren din med JavaScript. De
            enkelte svarene dine og poengsummen din blir <strong>ikke</strong>{" "}
            sendt til eller lagret på serverne våre.
          </p>
        </div>
        <div>
          <h2>Hva vi ikke gjør</h2>
          <p className="mt-2">
            Vi selger ikke data, vi har ikke et skjult abonnement, og vi
            sperrer ikke resultatet ditt bak en betalingsmur. Skulle vi noen gang
            legge til personvernvennlig, aggregert statistikk for å forstå
            trafikk, sier vi tydelig fra her og holder den anonym.
          </p>
        </div>
        <div>
          <h2>Deling er ditt valg</h2>
          <p className="mt-2">
            Hvis du trykker «del resultatet mitt», brukes delingsfunksjonen eller
            utklippstavlen på enheten din til å lage en melding som <em>du</em>{" "}
            sender. Vi ser den ikke.
          </p>
        </div>
        <div>
          <h2>Kontakt</h2>
          <p className="mt-2">
            Spørsmål om personvern? Dette er en mal for en statisk side — bytt ut
            denne linjen med ønsket kontaktadresse før du publiserer.
          </p>
        </div>
      </div>
    </section>
  );
}
