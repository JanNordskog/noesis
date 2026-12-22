import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Privatliv – dine svar forlader aldrig din enhed",
  description:
    "Noēsis' IQ-test er privat fra bunden: ingen konto, ingen e-mail, og dine svar beregnes helt i din browser. Læs vores privatlivspolitik i klart sprog.",
  alternates: alternates("/privacy"),
};

export default function Privacy() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd
        data={breadcrumbLd([
          { name: "Forside", path: "/" },
          { name: "Privatliv", path: "/privacy" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        Privatliv
      </p>
      <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">
        Privat fra bunden
      </h1>
      <p className="mt-4 text-lg text-ink-soft">
        Vi byggede {site.name} så du kan finde dit tal uden at give din identitet fra dig. Her er hele politikken i klart sprog.
      </p>

      <div className="mt-10 space-y-7 leading-relaxed text-ink-soft [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink">
        <div>
          <h2>Ingen konto, ingen e-mail</h2>
          <p className="mt-2">
            Du opretter aldrig en konto eller oplyser en e-mailadresse for at tage testen eller se hele resultatet. Der er intet at tilmelde sig.
          </p>
        </div>
        <div>
          <h2>Dine svar bliver på din enhed</h2>
          <p className="mt-2">
            Testen beregnes helt i din browser med JavaScript. Dine enkelte svar og dit IQ-resultat bliver <strong>ikke</strong>{" "}
            sendt til eller gemt på vores servere, når du tager testen.
          </p>
        </div>
        <div>
          <h2>Hvad vi ikke gør</h2>
          <p className="mt-2">
            Vi sælger ikke data, vi har ikke et skjult abonnement, og vi spærrer ikke dit resultat inde bag en betalingsmur. Vi har heller ingen cookies til statistik.
          </p>
        </div>
        <div>
          <h2>Vi tæller besøg, ikke personer</h2>
          <p className="mt-2">
            Serveren tæller, hvor mange gange en side åbnes og faktisk bruges, en test startes eller gennemføres, og der trykkes på deleknappen. Vi gemmer kun dato, side, om det var mobil eller computer, og hvilket websted besøget kom fra. For hurtigtesten tæller vi også, hvor mange der får 0, 1, 2 og op til 10 rigtige, så vi kan justere skalaen. IP-adresse og svar er ikke med, så vi kan ikke se, hvem der fik hvad. Vi gemmer intet på din enhed for at tælle.
          </p>
        </div>
        <div>
          <h2>Deling er dit valg</h2>
          <p className="mt-2">
            Hvis du trykker på »Udfordr en ven«, laves der et link med dit IQ-tal i adressen. Det sendes kun, hvis <em>du</em> sender det. Når nogen åbner linket, henter de siden med tallet fra vores server, men hverken dit navn eller dine svar er med.
          </p>
        </div>
        <div>
          <h2>Kontakt</h2>
          <p className="mt-2">
            Spørgsmål om privatliv? Send en e-mail til{" "}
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
