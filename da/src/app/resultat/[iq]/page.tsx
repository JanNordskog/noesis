import { alternates } from "@/lib/languages";
import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { BellCurve } from "@/components/test/BellCurve";
import { ArrowRightIcon } from "@/components/brand/icons";
import { percentBelow, scoreParams } from "@/lib/iq";
import { site } from "@/lib/site";

type Props = { params: Promise<{ iq: string }> };

export const dynamicParams = false;
export const generateStaticParams = scoreParams;

// Laget for lenker mellom venner, ikke for Google: 91 nesten like sider skal ikke indekseres.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { iq } = await params;
  const title = `Jeg fik ${iq} i IQ-testen. Kan du slå mig?`;
  const description = `Jeg har taget IQ-testen hos Noēsis. Tag den samme gratis test: ${site.questionCount} opgaver, resultat og forklaringer med det samme, uden tilmelding.`;
  const path = `/resultat/${iq}`;
  return {
    ...pageMeta({ title, description, path, ownImage: true }),
    robots: { index: false, follow: true },
    alternates: { canonical: alternates(path).canonical },
  };
}

export default async function SharedResult({ params }: Props) {
  const iq = Number((await params).iq);
  return (
    <section className="container-x max-w-2xl py-12 text-center md:py-16">
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-violet">
        Du er udfordret
      </p>
      <h1 className="mt-3 font-display text-4xl font-black leading-tight sm:text-5xl">
        Nogen fik <span className="text-violet">{iq}</span>. Kan du slå det?
      </h1>
      <div className="mt-8 rounded-[var(--radius-card)] border-2 border-ink bg-white p-6 shadow-[var(--shadow-pop)]">
        <BellCurve iq={iq} />
        <p className="mt-3 text-ink-soft">
          En IQ på {iq} er højere end cirka {Math.round(percentBelow(iq))} % af befolkningen.{" "}
          <Link href="/iq-skala" className="font-semibold text-violet underline">
            Se hele IQ-skalaen
          </Link>
        </p>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/hurtigtest" size="lg">
          Tag hurtigtesten på 5 min <ArrowRightIcon className="h-5 w-5" />
        </ButtonLink>
        <ButtonLink href="/test" size="lg" variant="secondary">
          Tag den fulde test
        </ButtonLink>
      </div>
      <p className="mt-4 text-sm text-ink-soft">
        Hele resultatet med det samme, uden e-mail eller betaling. Den fulde test har{" "}
        {site.questionCount} opgaver og er mere præcis.
      </p>
    </section>
  );
}
