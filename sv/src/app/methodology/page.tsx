import { pageMeta } from "@/lib/meta";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/brand/icons";
import { BellCurve } from "@/components/test/BellCurve";
import { JsonLd, breadcrumbLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Metod: så uppskattar vi ditt IQ",
  description:
    "Metoden bakom Noēsis IQ-test: svårighetsviktad poäng på IQ-skalan och varför ett test på nätet är en uppskattning, inte en diagnos.",
  path: "/methodology",
});

export default function Methodology() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <JsonLd
        data={breadcrumbLd([
          { name: "Hem", path: "/" },
          { name: "Metod", path: "/methodology" },
        ])}
      />
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        Metod
      </p>
      <h1 className="mt-2 font-display text-4xl font-black sm:text-5xl">
        Så blir svar en siffra
      </h1>
      <p className="mt-4 text-lg text-ink-soft">
        Vi förklarar hellre för mycket än lovar för mycket. Här är hela den föga glamorösa sanningen om hur poängen fungerar – och var den inte gör det.
      </p>

      <div className="mt-10 space-y-8 leading-relaxed text-ink-soft [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_strong]:text-ink">
        <div>
          <h2>Vad ett IQ-tal egentligen är</h2>
          <p className="mt-3">
            Modernt IQ är ett <strong>relativt</strong> mått. Dina råpoäng betyder ingenting i sig; det som räknas är hur du ligger till jämfört med alla andra. Standardiserade test är skalade så att medelvärdet är <strong>100</strong> och{" "}
            <strong>standardavvikelsen är 15</strong>. Det förklarar hela skalan:
          </p>
          <ul className="mt-4 space-y-2">
            <li>• ungefär <strong>68 %</strong> får mellan 85 och 115;</li>
            <li>• ungefär <strong>95 %</strong> får mellan 70 och 130;</li>
            <li>• grovt räknat får de översta <strong>2 %</strong> 130 eller mer.</li>
          </ul>
        </div>

        <div>
          <h2>Vår poängberäkning, steg för steg</h2>
          <ol className="mt-3 space-y-3">
            <li>
              <strong>1. Viktad poäng.</strong> Var och en av de {site.questionCount}{" "}
              uppgifterna har en svårighetsvikt (1 = lätt, 2 = medel, 3 = svår). Vi lägger ihop vikterna för uppgifterna du svarade rätt på och delar med högsta möjliga summa. Det ger en andel från 0 till 1.
            </li>
            <li>
              <strong>2. Placering på kurvan.</strong> Andelen räknas om till en standardpoäng med en kalibrering där ett typiskt resultat på tid hamnar nära 100, ett nästan felfritt försök närmar sig den högsta nivån och svagare resultat hamnar under mitten.
            </li>
            <li>
              <strong>3. IQ-tal.</strong> Resultatet uttrycks som{" "}
              <code className="rounded bg-paper-deep px-1.5 py-0.5 text-sm text-ink">
                IQ = 100 + 15 × z
              </code>
              , begränsat till ett rimligt intervall (55–145), och din percentil läses av direkt från normalfördelningen.
            </li>
          </ol>
          <div className="mt-6 rounded-2xl border-2 border-line bg-white p-5">
            <BellCurve iq={122} />
            <p className="mt-1 text-center text-xs text-ink-soft">
              Exempel: ett resultat på 122 ligger en bra bit ut i den övre svansen.
            </p>
          </div>
        </div>

        <div>
          <h2>Varför ”kulturneutralt” spelar roll</h2>
          <p className="mt-3">
            Våra visuella delar – matriserna och de rumsliga pusslen – är gjorda i traditionen efter{" "}
            <strong>Ravens progressiva matriser</strong>. De bygger på att känna igen mönster och regler snarare än på ordförråd eller skolgång, så de fungerar över språk och bakgrunder och kommer närmare{" "}
            <em>flytande</em> intelligens: din rena förmåga att resonera.
          </p>
        </div>

        <div>
          <h2>Källor</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li>
              <a href="https://dictionary.apa.org/iq" className="font-semibold text-violet underline">
                APA Dictionary of Psychology: IQ (på engelska)
              </a>
            </li>
            <li>
              <a href="https://dictionary.apa.org/deviation-iq" className="font-semibold text-violet underline">
                APA Dictionary of Psychology: deviation IQ (på engelska)
              </a>
            </li>
            <li>
              <a href="https://snl.no/IQ" className="font-semibold text-violet underline">
                Store norske leksikon: IQ (på norska)
              </a>
            </li>
          </ul>
        </div>

        <div id="disclaimer" className="scroll-mt-24 rounded-[var(--radius-card)] border-2 border-coral bg-coral/10 p-6">
          <h2>De ärliga begränsningarna</h2>
          <p className="mt-3">
            Det här är ett{" "}
            <strong>gratis test för nyfikenhet och självinsikt</strong>, inte ett kliniskt instrument. En riktig diagnostisk IQ-bedömning (som WAIS) görs enskilt av en utbildad psykolog och är normerad på tusentals människor. Det kan vi inte återskapa i en webbläsare, och vi låtsas inte om något annat. Se ditt resultat som en rolig och någorlunda informativ uppskattning med en verklig felmarginal – aldrig som en medicinsk eller psykologisk diagnos, och aldrig som ett mått på ditt värde.
          </p>
        </div>
      </div>

      <div className="mt-10">
        <ButtonLink href="/test" size="lg">
          Gör gratis test <ArrowRightIcon className="h-5 w-5" />
        </ButtonLink>
      </div>
    </section>
  );
}
