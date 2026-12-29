import Link from "next/link";
import { QUOTIENT_KEYS, pathFor } from "@/lib/quotient-score";
import { QUOTIENTS, TEXT } from "@/lib/quotients";

/** The six self-assessments as a plain list of links. */
export function QuotientCards() {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {QUOTIENT_KEYS.map((key) => {
        const q = QUOTIENTS[key];
        return (
          <li key={key} className="gap-6 py-4 sm:grid sm:grid-cols-[14rem_1fr]">
            <Link href={pathFor(key)} className="font-semibold text-accent underline">
              {q.code}: {q.name}
            </Link>
            <p className="mt-1 text-ink-soft sm:mt-0">
              {q.short} <span className="whitespace-nowrap">({TEXT.duration})</span>
            </p>
          </li>
        );
      })}
    </ul>
  );
}
