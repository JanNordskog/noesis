import type { Metadata } from "next";
import Link from "next/link";
import { QuotientArt } from "@/components/quotient/QuotientArt";
import { QuotientProfile } from "@/components/quotient/QuotientProfile";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { alternates } from "@/lib/languages";
import { QUOTIENT_KEYS, pathFor } from "@/lib/quotient-score";
import { QUOTIENTS, TEXT } from "@/lib/quotients";

const path = "/syv-intelligenser";
const title = "IQ, EQ, SQ, AQ, MQ, PQ og TQ forklaret";
const description =
  "Hvad betyder IQ, EQ, SQ, AQ, MQ, PQ og TQ? Kort forklaring af alle syv med en gratis IQ-test og seks selvvurderinger, du kan tage med det samme.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternates(path),
  openGraph: { title, description, url: path, type: "article" },
};

const EXPLAINED = [
  {
    href: "/test",
    title: "IQ: ræsonnement",
    text: "IQ handler om at se mønstre, drage slutninger og løse nye problemer. Vores test har 30 opgaver med rigtige svar og giver et skøn på den almindelige IQ-skala.",
    link: "Tag IQ-testen",
  },
  {
    key: "eq" as const,
    href: pathFor("eq"),
    title: "EQ: følelsesmæssig intelligens",
    text: "EQ gælder dine egne følelser: at mærke dem, forstå, hvad der udløste dem, og vælge, hvad du gør. Forskere har studeret følelsesmæssig intelligens i flere årtier.",
    link: "Tag EQ-testen",
  },
  {
    key: "sq" as const,
    href: pathFor("sq"),
    title: "SQ: social intelligens",
    text: "SQ gælder mødet med andre. Ser du, hvem der bliver utilpas? Giver du plads til folk? Social intelligens er også et emne i forskningen, men svært at afgrænse.",
    link: "Tag SQ-testen",
  },
  {
    key: "aq" as const,
    href: pathFor("aq"),
    title: "AQ: at klare modgang",
    text: "AQ er en populær betegnelse for, hvordan du møder nederlag, uvished og overraskelser. Det handler om at komme på benene og turde prøve en ny fremgangsmåde.",
    link: "Tag AQ-testen",
  },
  {
    key: "mq" as const,
    href: pathFor("mq"),
    title: "MQ: moralsk intelligens",
    text: "MQ handler om forskellen på, hvad du kan gøre, og hvad du bør gøre: retfærdighed, ansvar for egne fejl og grænser. Det er mest et populært udtryk.",
    link: "Tag MQ-testen",
  },
  {
    key: "pq" as const,
    href: pathFor("pq"),
    title: "PQ: kropsbevidsthed",
    text: "PQ bruges forskelligt. Her betyder det at mærke træthed og stress og at få restitueret. Det er ikke en lægelig vurdering.",
    link: "Tag PQ-testen",
  },
  {
    key: "tq" as const,
    href: pathFor("tq"),
    title: "TQ: teknisk intelligens",
    text: "TQ er et uformelt udtryk for, hvordan du lærer ukendt teknologi, finder fejl og vænner dig til nye systemer.",
    link: "Tag TQ-testen",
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
        Hvad betyder alle forkortelserne? IQ måles med opgaver. Følelsesmæssig og social intelligens bliver der forsket i. AQ, MQ, PQ og TQ er mest populære udtryk. Her får du en kort forklaring af hver, og du kan prøve alle syv.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
        Det her er ikke en samlet teori. Det er heller ikke det samme som Howard Gardners teori om de mange intelligenser fra 1983, der oprindeligt omfattede syv andre.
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

      <h2 className="mt-12 font-display text-2xl font-bold">Sådan måles de her</h2>
      <div className="mt-4 overflow-x-auto rounded-[var(--radius-card)] border-2 border-line bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b-2 border-line font-display">
            <tr>
              <th scope="col" className="px-4 py-3">Mål</th>
              <th scope="col" className="px-4 py-3">Hvad det ser på</th>
              <th scope="col" className="px-4 py-3">Sådan måles det her</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-ink-soft">
            <tr>
              <th scope="row" className="px-4 py-3 font-semibold text-ink">IQ</th>
              <td className="px-4 py-3">Ræsonnement og problemløsning</td>
              <td className="px-4 py-3">Opgaver med rigtige svar</td>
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
        De seks selvvurderinger er ikke afprøvede psykologiske test og har ingen sammenligningsgruppe. Brug dem til at tænke over dine egne vaner, ikke til at rangordne dig selv eller andre.
      </p>

      <div className="mt-12">
        <QuotientProfile />
      </div>
    </section>
  );
}
