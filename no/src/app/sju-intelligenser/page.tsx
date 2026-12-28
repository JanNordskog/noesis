import type { Metadata } from "next";
import Link from "next/link";
import { QuotientArt } from "@/components/quotient/QuotientArt";
import { QuotientProfile } from "@/components/quotient/QuotientProfile";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { alternates } from "@/lib/languages";
import { QUOTIENT_KEYS, pathFor } from "@/lib/quotient-score";
import { QUOTIENTS, TEXT } from "@/lib/quotients";

const path = "/sju-intelligenser";
const title = "IQ, EQ, SQ, AQ, MQ, PQ og TQ forklart";
const description =
  "Hva betyr IQ, EQ, SQ, AQ, MQ, PQ og TQ? Kort forklaring av alle syv, med en gratis IQ-test og seks egenvurderinger du kan ta med en gang.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternates(path),
  openGraph: { title, description, url: path, type: "article" },
};

const EXPLAINED = [
  {
    href: "/test",
    title: "IQ: resonnering",
    text: "IQ handler om å se mønstre, trekke slutninger og løse nye problemer. Testen vår har 30 oppgaver med riktige svar og gir et estimat på den vanlige IQ-skalaen.",
    link: "Ta IQ-testen",
  },
  {
    key: "eq" as const,
    href: pathFor("eq"),
    title: "EQ: emosjonell intelligens",
    text: "EQ gjelder dine egne følelser: å merke dem, forstå hva som utløste dem og velge hva du gjør. Forskere har studert emosjonell intelligens i flere tiår.",
    link: "Ta EQ-testen",
  },
  {
    key: "sq" as const,
    href: pathFor("sq"),
    title: "SQ: sosial intelligens",
    text: "SQ gjelder møtet med andre. Ser du hvem som blir ukomfortabel? Slipper du folk til? Sosial intelligens er også et tema i forskningen, men vanskelig å avgrense.",
    link: "Ta SQ-testen",
  },
  {
    key: "aq" as const,
    href: pathFor("aq"),
    title: "AQ: motgangsevne",
    text: "AQ er en populær betegnelse for hvordan du møter nederlag, uvisshet og overraskelser. Den handler om å hente seg inn og våge en ny framgangsmåte.",
    link: "Ta AQ-testen",
  },
  {
    key: "mq" as const,
    href: pathFor("mq"),
    title: "MQ: moralsk intelligens",
    text: "MQ handler om forskjellen på det du kan gjøre og det du bør gjøre: rettferdighet, ansvar for egne feil og grenser. Det er mest et populært uttrykk.",
    link: "Ta MQ-testen",
  },
  {
    key: "pq" as const,
    href: pathFor("pq"),
    title: "PQ: kroppslig bevissthet",
    text: "PQ brukes ulikt. Her betyr det å merke slitenhet og stress og å få hentet seg inn. Vurderingen er ikke medisinsk.",
    link: "Ta PQ-testen",
  },
  {
    key: "tq" as const,
    href: pathFor("tq"),
    title: "TQ: teknisk intelligens",
    text: "TQ er et uformelt uttrykk for hvordan du lærer ukjent teknologi, finner feil og venner deg til nye systemer.",
    link: "Ta TQ-testen",
  },
];

export default function SevenIntelligences() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd data={breadcrumbLd([{ name: TEXT.home, path: "/" }, { name: TEXT.overviewName, path }])} />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        {TEXT.overviewName}
      </p>
      <h1 className="mt-2 font-display text-4xl font-black leading-tight sm:text-5xl">
        IQ, EQ, SQ, AQ, MQ, PQ og TQ
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">
        Hva betyr alle forkortelsene? IQ måles med oppgaver. EQ og sosial intelligens
        forskes det på. AQ, MQ, PQ og TQ er mest populære uttrykk. Her får du en kort
        forklaring av hver, og du kan prøve alle syv.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
        Dette er ikke en samlet teori. Den er heller ikke det samme som Howard
        Gardners teori om mange intelligenser fra 1983, som opprinnelig hadde syv
        andre.
      </p>

      <div className="mt-10 space-y-7">
        {EXPLAINED.map((e) => (
          <div key={e.href} className="flow-root">
            {"key" in e && e.key && (
              <QuotientArt quotientKey={e.key} className="mb-3 h-40 rounded-2xl p-3 sm:float-right sm:mb-0 sm:ml-6 sm:h-32 sm:w-44" />
            )}
            <h2 className="font-display text-2xl font-bold">{e.title}</h2>
            <p className="mt-2 leading-relaxed text-ink-soft">{e.text}</p>
            <Link href={e.href} className="mt-2 inline-block font-semibold text-violet underline">
              {e.link}
            </Link>
          </div>
        ))}
      </div>

      <h2 className="mt-12 font-display text-2xl font-bold">Slik måles de her</h2>
      <div className="mt-4 overflow-x-auto rounded-[var(--radius-card)] border-2 border-line bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b-2 border-line font-display">
            <tr>
              <th scope="col" className="px-4 py-3">Mål</th>
              <th scope="col" className="px-4 py-3">Hva det ser på</th>
              <th scope="col" className="px-4 py-3">Slik måles det her</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-ink-soft">
            <tr>
              <th scope="row" className="px-4 py-3 font-semibold text-ink">IQ</th>
              <td className="px-4 py-3">Resonnering og problemløsning</td>
              <td className="px-4 py-3">Oppgaver med riktige svar</td>
            </tr>
            {QUOTIENT_KEYS.map((key) => (
              <tr key={key}>
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{QUOTIENTS[key].code}</th>
                <td className="px-4 py-3">{QUOTIENTS[key].looksAt}</td>
                <td className="px-4 py-3">Dine egne svar</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        De seks egenvurderingene er ikke utprøvde psykologiske tester og har ingen
        sammenligningsgruppe. Bruk dem til å tenke gjennom egne vaner, ikke til å
        rangere deg selv eller andre.
      </p>

      <div className="mt-12">
        <QuotientProfile />
      </div>
    </section>
  );
}
