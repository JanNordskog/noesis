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
  const title = `Jag fick ${iq} på IQ-testet. Kan du slå mig?`;
  const description = `Jag har gjort IQ-testet hos Noēsis. Gör samma gratis test: ${site.questionCount} uppgifter, resultat och förklaringar direkt, utan registrering.`;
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
        Du är utmanad
      </p>
      <h1 className="mt-3 font-display text-4xl font-black leading-tight sm:text-5xl">
        Någon fick <span className="text-violet">{iq}</span>. Kan du slå det?
      </h1>
      <div className="mt-8 rounded-[var(--radius-card)] border-2 border-ink bg-white p-6 shadow-[var(--shadow-pop)]">
        <BellCurve iq={iq} />
        <p className="mt-3 text-ink-soft">
          Ett IQ på {iq} är högre än ungefär {Math.round(percentBelow(iq))} % av befolkningen.{" "}
          <Link href="/iq-skala" className="font-semibold text-violet underline">
            Se hela IQ-skalan
          </Link>
        </p>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/snabbtest" size="lg">
          Gör snabbtestet på 5 min <ArrowRightIcon className="h-5 w-5" />
        </ButtonLink>
        <ButtonLink href="/test" size="lg" variant="secondary">
          Gör det fullständiga testet
        </ButtonLink>
      </div>
      <p className="mt-4 text-sm text-ink-soft">
        Hela resultatet direkt, utan e-post eller betalning. Det fullständiga testet har{" "}
        {site.questionCount} uppgifter och är mer exakt.
      </p>
    </section>
  );
}
