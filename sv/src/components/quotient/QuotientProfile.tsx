"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { QUOTIENTS, TEXT } from "@/lib/quotients";
import { QUOTIENT_KEYS, pathFor, scoreQuotient, storageKeyFor } from "@/lib/quotient-score";

/** Finished percentages in this browser session, as one string so it stays stable between renders. */
function read() {
  return QUOTIENT_KEYS.map((key) => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKeyFor(key)) ?? "null");
      if (saved?.phase !== "done") return "";
      return scoreQuotient(QUOTIENTS[key], saved.answers)?.percent ?? "";
    } catch {
      return "";
    }
  }).join(",");
}

const subscribe = () => () => {};

export function QuotientProfile() {
  const percents = useSyncExternalStore(subscribe, read, () => "").split(",");
  return (
    <section aria-labelledby="profile-title">
      <h2 id="profile-title" className="font-display text-2xl font-bold">
        {TEXT.profileTitle}
      </h2>
      <p className="mt-2 text-ink-soft">{TEXT.profileIntro}</p>
      <ul className="mt-5 space-y-3">
        {QUOTIENT_KEYS.map((key, i) => {
          const done = percents[i] !== undefined && percents[i] !== "";
          return (
            <li key={key}>
              <Link href={pathFor(key)} className="block rounded-2xl border-2 border-line bg-white p-4 hover:border-ink">
                <span className="flex items-center justify-between gap-3 text-sm font-semibold">
                  <span>
                    {QUOTIENTS[key].code}: {QUOTIENTS[key].name}
                  </span>
                  <span className="shrink-0 text-ink-soft">
                    {done ? TEXT.percent(Number(percents[i])) : TEXT.profileNotDone}
                  </span>
                </span>
                <span className="mt-2 block h-2.5 w-full overflow-hidden rounded-full bg-paper-deep" aria-hidden="true">
                  <span className="block h-full rounded-full bg-violet" style={{ width: `${done ? percents[i] : 0}%` }} />
                </span>
                <span className="mt-2 block text-sm font-semibold text-violet underline">
                  {done ? TEXT.profileAgain : TEXT.profileStart}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <Link href="/test" className="mt-6 block rounded-[var(--radius-card)] border-2 border-ink bg-gold/30 p-5">
        <span className="block font-display text-lg font-bold">{TEXT.profileIqTitle}</span>
        <span className="mt-1 block text-sm text-ink-soft">{TEXT.profileIqText}</span>
        <span className="mt-2 block text-sm font-semibold underline">{TEXT.iqTest}</span>
      </Link>
    </section>
  );
}
