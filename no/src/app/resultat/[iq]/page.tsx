import { alternates } from "@/lib/languages";
import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { BellCurve } from "@/components/test/BellCurve";
import { percentBelow, scoreParams } from "@/lib/iq";
import { site } from "@/lib/site";

type Props = { params: Promise<{ iq: string }> };

export const dynamicParams = false;
export const generateStaticParams = scoreParams;

// Laget for lenker mellom venner, ikke for Google: 91 nesten like sider skal ikke indekseres.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { iq } = await params;
  const title = `Jeg fikk ${iq} på IQ-testen. Klarer du å slå meg?`;
  const description = `Ta den samme gratis testen: ${site.questionCount} oppgaver, resultat med en gang, ingen registrering.`;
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
      <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
        Noen fikk <span className="text-accent">{iq}</span>. Klarer du å slå det?
      </h1>
      <div className="mt-8 rounded-lg border border-line bg-white p-6">
        <BellCurve iq={iq} />
        <p className="mt-3 text-ink-soft">
          En IQ på {iq} er høyere enn omtrent {Math.round(percentBelow(iq))} % av
          befolkningen.{" "}
          <Link href="/iq-skala" className="font-semibold text-accent underline">
            Se hele IQ-skalaen
          </Link>
        </p>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/hurtigtest" size="lg">
          Ta hurtigtesten på 5 min
        </ButtonLink>
        <ButtonLink href="/test" size="lg" variant="secondary">
          Ta den fulle testen
        </ButtonLink>
      </div>
      <p className="mt-4 text-sm text-ink-soft">
        Hele resultatet med en gang, uten e-post eller betaling. Den fulle testen har{" "}
        {site.questionCount} oppgaver og er mer nøyaktig.
      </p>
    </section>
  );
}
