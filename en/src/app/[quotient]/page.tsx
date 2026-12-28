import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { QuotientRunner } from "@/components/quotient/QuotientRunner";
import { JsonLd, breadcrumbLd, faqLd } from "@/components/seo/JsonLd";
import { alternates } from "@/lib/languages";
import { QUOTIENT_KEYS, keyFromSlug, pathFor, slugFor } from "@/lib/quotient-score";
import { QUOTIENTS, TEXT } from "@/lib/quotients";

// Only the six slugs below exist. Everything else stays a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return QUOTIENT_KEYS.map((key) => ({ quotient: slugFor(key) }));
}

type Props = { params: Promise<{ quotient: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const key = keyFromSlug((await params).quotient);
  if (!key) return {};
  const { metaTitle: title, metaDescription: description } = QUOTIENTS[key];
  const path = pathFor(key);
  return {
    title,
    description,
    alternates: alternates(path),
    openGraph: { title, description, url: path, images: ["/opengraph-image"] },
  };
}

export default async function QuotientPage({ params }: Props) {
  const key = keyFromSlug((await params).quotient);
  if (!key) notFound();
  const quotient = QUOTIENTS[key];
  return (
    <section className="container-x py-10 md:py-14">
      <JsonLd
        data={breadcrumbLd([
          { name: TEXT.home, path: "/" },
          { name: TEXT.overviewName, path: TEXT.overviewPath },
          { name: quotient.code, path: pathFor(key) },
        ])}
      />
      <JsonLd data={faqLd(quotient.faq)} />
      <div className="mx-auto max-w-3xl">
        <QuotientRunner key={key} quotientKey={key}>
          <div className="mt-14 space-y-8 leading-relaxed text-ink-soft [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_h3]:font-bold [&_h3]:text-ink [&_p]:mt-2">
            {quotient.sections.map((s) => (
              <div key={s.title}>
                <h2>{s.title}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            ))}
            <div>
              <h2>{TEXT.questionsTitle}</h2>
              {quotient.faq.map((f) => (
                <div key={f.q} className="mt-4">
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
            <p>
              <Link href={TEXT.overviewPath} className="font-semibold text-violet underline">
                {TEXT.seeOverview}
              </Link>
              {" · "}
              <Link href="/test" className="font-semibold text-violet underline">
                {TEXT.iqTest}
              </Link>
            </p>
          </div>
        </QuotientRunner>
      </div>
    </section>
  );
}
