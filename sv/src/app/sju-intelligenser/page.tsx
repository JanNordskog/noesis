import type { Metadata } from "next";
import Link from "next/link";
import { QuotientArt } from "@/components/quotient/QuotientArt";
import { QuotientProfile } from "@/components/quotient/QuotientProfile";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { alternates } from "@/lib/languages";
import { QUOTIENT_KEYS, pathFor } from "@/lib/quotient-score";
import { QUOTIENTS, TEXT } from "@/lib/quotients";

const path = "/sju-intelligenser";
const title = "IQ, EQ, SQ, AQ, MQ, PQ och TQ förklarat";
const description =
  "Vad betyder IQ, EQ, SQ, AQ, MQ, PQ och TQ? Kort förklaring av alla sju, med ett gratis IQ-test och sex självskattningar du kan göra direkt.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternates(path),
  openGraph: { title, description, url: path, type: "article" },
};

const EXPLAINED = [
  {
    href: "/test",
    title: "IQ: resonemang",
    text: "IQ handlar om att se mönster, dra slutsatser och lösa nya problem. Vårt test har 30 uppgifter med rätta svar och ger en uppskattning på den vanliga IQ-skalan.",
    link: "Gör IQ-testet",
  },
  {
    key: "eq" as const,
    href: pathFor("eq"),
    title: "EQ: emotionell intelligens",
    text: "EQ gäller dina egna känslor: att märka dem, förstå vad som utlöste dem och välja vad du gör. Forskare har studerat emotionell intelligens i flera decennier.",
    link: "Gör EQ-testet",
  },
  {
    key: "sq" as const,
    href: pathFor("sq"),
    title: "SQ: social intelligens",
    text: "SQ gäller mötet med andra. Ser du vem som blir obekväm? Släpper du fram folk? Social intelligens är också ett forskningsämne, men svårt att avgränsa.",
    link: "Gör SQ-testet",
  },
  {
    key: "aq" as const,
    href: pathFor("aq"),
    title: "AQ: att hantera motgångar",
    text: "AQ är en populär benämning på hur du möter nederlag, ovisshet och överraskningar. Den handlar om att återhämta sig och våga ett nytt tillvägagångssätt.",
    link: "Gör AQ-testet",
  },
  {
    key: "mq" as const,
    href: pathFor("mq"),
    title: "MQ: moralisk intelligens",
    text: "MQ handlar om skillnaden mellan vad du kan göra och vad du bör göra: rättvisa, ansvar för egna misstag och gränser. Det är mest ett populärt uttryck.",
    link: "Gör MQ-testet",
  },
  {
    key: "pq" as const,
    href: pathFor("pq"),
    title: "PQ: kroppsmedvetenhet",
    text: "PQ används på olika sätt. Här betyder det att märka trötthet och stress och att hinna återhämta sig. Det är ingen medicinsk bedömning.",
    link: "Gör PQ-testet",
  },
  {
    key: "tq" as const,
    href: pathFor("tq"),
    title: "TQ: teknisk intelligens",
    text: "TQ är ett informellt uttryck för hur du lär dig okänd teknik, hittar fel och vänjer dig vid nya system.",
    link: "Gör TQ-testet",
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
        IQ, EQ, SQ, AQ, MQ, PQ och TQ
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">
        Vad betyder alla förkortningar? IQ mäts med uppgifter. Emotionell och social intelligens forskas det om. AQ, MQ, PQ och TQ är mest populära uttryck. Här får du en kort förklaring av var och en, och du kan prova alla sju.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
        Det här är ingen sammanhängande teori. Den är inte heller samma sak som Howard Gardners teori om multipla intelligenser från 1983, som ursprungligen omfattade sju andra.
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

      <h2 className="mt-12 font-display text-2xl font-bold">Så mäts de här</h2>
      <div className="mt-4 overflow-x-auto rounded-[var(--radius-card)] border-2 border-line bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b-2 border-line font-display">
            <tr>
              <th scope="col" className="px-4 py-3">Mått</th>
              <th scope="col" className="px-4 py-3">Vad det tittar på</th>
              <th scope="col" className="px-4 py-3">Så mäts det här</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-ink-soft">
            <tr>
              <th scope="row" className="px-4 py-3 font-semibold text-ink">IQ</th>
              <td className="px-4 py-3">Resonemang och problemlösning</td>
              <td className="px-4 py-3">Uppgifter med rätta svar</td>
            </tr>
            {QUOTIENT_KEYS.map((key) => (
              <tr key={key}>
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{QUOTIENTS[key].code}</th>
                <td className="px-4 py-3">{QUOTIENTS[key].looksAt}</td>
                <td className="px-4 py-3">Dina egna svar</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        De sex självskattningarna är inte utprövade psykologiska tester och har ingen jämförelsegrupp. Använd dem för att tänka igenom dina egna vanor, inte för att rangordna dig själv eller andra.
      </p>

      <div className="mt-12">
        <QuotientProfile />
      </div>
    </section>
  );
}
