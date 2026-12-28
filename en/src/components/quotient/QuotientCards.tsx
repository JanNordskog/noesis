import Link from "next/link";
import { ArrowRightIcon } from "@/components/brand/icons";
import { QUOTIENT_KEYS, pathFor } from "@/lib/quotient-score";
import { QUOTIENTS, TEXT } from "@/lib/quotients";
import { QuotientArt } from "./QuotientArt";

/** The six self-assessments as illustrated cards. */
export function QuotientCards() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {QUOTIENT_KEYS.map((key) => {
        const q = QUOTIENTS[key];
        return (
          <li key={key}>
            <Link
              href={pathFor(key)}
              className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border-2 border-ink bg-white shadow-[var(--shadow-pop-sm)] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[var(--shadow-pop)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet/30"
            >
              <QuotientArt quotientKey={key} className="h-44 border-b-2 border-ink px-6 py-3" />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-3xl font-black text-violet">{q.code}</span>
                  <span className="text-xs font-semibold text-ink-soft">{TEXT.duration}</span>
                </div>
                <h3 className="mt-1 font-display text-lg font-bold">{q.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{q.short}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-violet">
                  {TEXT.take(q.code)}
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** One line of links for the top of the front page. */
export function QuotientPills() {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-semibold">{TEXT.tryAlso}</span>
      {QUOTIENT_KEYS.map((key) => (
        <Link
          key={key}
          href={pathFor(key)}
          aria-label={`${TEXT.take(QUOTIENTS[key].code)}: ${QUOTIENTS[key].name}`}
          className="rounded-full border-2 border-ink bg-white px-3 py-1.5 font-display text-sm font-black leading-none transition-colors hover:bg-gold"
        >
          {QUOTIENTS[key].code}
        </Link>
      ))}
    </div>
  );
}
