"use client";

import { useEffect, useRef, useState } from "react";
import { QUOTIENTS, TEXT } from "@/lib/quotients";
import {
  QUOTIENT_KEYS,
  pathFor,
  scoreQuotient,
  statementsOf,
  storageKeyFor,
  type QuotientAnswers,
  type QuotientKey,
  type QuotientScore,
} from "@/lib/quotient-score";
import { site } from "@/lib/site";
import { track } from "@/lib/track";
import { Button, ButtonLink } from "@/components/ui/Button";
import { QuotientArt } from "./QuotientArt";
import { ArrowRightIcon, RestartIcon, ShareIcon } from "@/components/brand/icons";

type Phase = "intro" | "running" | "done";

interface Saved {
  phase: Phase;
  current: number;
  answers: QuotientAnswers;
}

const toTop = () => window.scrollTo({ top: 0 });

/** `children` is shown under the start screen only. */
export function QuotientRunner({ quotientKey, children }: { quotientKey: QuotientKey; children?: React.ReactNode }) {
  const quotient = QUOTIENTS[quotientKey];
  const storageKey = storageKeyFor(quotientKey);
  const statements = statementsOf(quotient);
  const [{ phase, current, answers }, setState] = useState<Saved>({ phase: "intro", current: 0, answers: {} });
  const [hydrated, setHydrated] = useState(false);
  const score = phase === "done" ? scoreQuotient(quotient, answers) : null;

  // Restore progress (or a finished result) after a reload, once, on mount.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage is only readable after mount
    setHydrated(true);
    try {
      const raw = sessionStorage.getItem(storageKey);
      if (raw) setState(JSON.parse(raw) as Saved);
    } catch {
      /* storage unavailable or corrupt */
    }
  }, [storageKey]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (phase === "intro") sessionStorage.removeItem(storageKey);
      else sessionStorage.setItem(storageKey, JSON.stringify({ phase, current, answers }));
    } catch {
      /* storage unavailable */
    }
  }, [hydrated, phase, current, answers, storageKey]);

  const start = () => {
    track(`${quotientKey}-start`);
    setState({ phase: "running", current: 0, answers: {} });
    toTop();
  };

  const select = (id: string, value: number) =>
    setState((s) => ({ ...s, answers: { ...s.answers, [id]: value } }));

  const back = () => setState((s) => ({ ...s, current: Math.max(0, s.current - 1) }));

  const next = () => {
    if (answers[statements[current].id] === undefined) return;
    if (current < statements.length - 1) {
      setState((s) => ({ ...s, current: s.current + 1 }));
    } else if (scoreQuotient(quotient, answers)) {
      track(`${quotientKey}-done`);
      setState((s) => ({ ...s, phase: "done" }));
      toTop();
    }
  };

  if (phase === "running" && statements[current])
    return (
      <Running
        statement={statements[current]}
        current={current}
        total={statements.length}
        value={answers[statements[current].id]}
        onSelect={(v) => select(statements[current].id, v)}
        onBack={back}
        onNext={next}
      />
    );

  if (score)
    return (
      <Result
        quotientKey={quotientKey}
        score={score}
        onRestart={() => {
          setState({ phase: "intro", current: 0, answers: {} });
          toTop();
        }}
      />
    );

  return (
    <>
      <div className="animate-rise">
        <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wide">
          {quotient.code} · {TEXT.badge}
        </span>
        <h1 className="mt-4 font-display text-4xl font-black leading-[1.05] sm:text-5xl">{quotient.h1}</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{quotient.intro}</p>
        <QuotientArt
          quotientKey={quotientKey}
          className="mt-6 h-52 rounded-[var(--radius-card)] border-2 border-ink p-4 shadow-[var(--shadow-pop-sm)] sm:h-64"
        />
        <ul className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
          {[TEXT.statementCount, TEXT.duration, TEXT.noTimeLimit, TEXT.private].map((fact) => (
            <li key={fact} className="rounded-full border-2 border-line bg-white px-3 py-1">
              {fact}
            </li>
          ))}
        </ul>
        <Notes caution={quotient.caution} />
        <Button size="lg" onClick={start} className="mt-6">
          {TEXT.start}
          <ArrowRightIcon className="h-5 w-5" />
        </Button>
      </div>
      {children}
    </>
  );
}

function Notes({ caution }: { caution?: string }) {
  return (
    <div className="mt-6 space-y-2 rounded-[var(--radius-card)] border-2 border-line bg-paper-deep/60 p-5 text-sm leading-relaxed text-ink-soft">
      <p>{TEXT.honesty}</p>
      {caution && <p className="font-semibold text-ink">{caution}</p>}
    </div>
  );
}

function Running({
  statement,
  current,
  total,
  value,
  onSelect,
  onBack,
  onNext,
}: {
  statement: { id: string; text: string };
  current: number;
  total: number;
  value: number | undefined;
  onSelect: (value: number) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  // Move focus to each new statement (helps screen-reader and keyboard users).
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus();
  }, [current]);

  // 1 to 5 answers. Arrow keys browse, except inside the radio group where they
  // move between the answers as usual.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const digit = "12345".indexOf(e.key);
      if (e.key.length === 1 && digit >= 0) {
        e.preventDefault();
        onSelect(digit + 1);
      } else if (e.key === "Enter" && target === headingRef.current) {
        e.preventDefault();
        onNext();
      } else if (target?.tagName !== "INPUT" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        e.preventDefault();
        if (e.key === "ArrowLeft") onBack();
        else onNext();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onNext();
      }}
    >
      <p id="quotient-progress" className="text-sm font-semibold text-ink-soft">
        {TEXT.progress(current + 1, total)}
      </p>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-paper-deep" aria-hidden="true">
        <div
          className="h-full rounded-full bg-violet transition-all duration-300"
          style={{ width: `${((current + 1) / total) * 100}%` }}
        />
      </div>

      <div className="mt-6 rounded-[var(--radius-card)] border-2 border-ink bg-white p-6 shadow-[var(--shadow-pop)] sm:p-8">
        <p id="quotient-question" className="text-sm text-ink-soft">{TEXT.question}</p>
        <h2
          id="quotient-statement"
          ref={headingRef}
          tabIndex={-1}
          aria-describedby="quotient-progress quotient-question"
          className="mt-2 font-display text-xl font-bold leading-snug outline-none sm:text-2xl"
        >
          {statement.text}
        </h2>
        <div role="radiogroup" aria-labelledby="quotient-statement" className="mt-6 grid gap-3">
          {TEXT.scale.map((label, i) => {
            const selected = value === i + 1;
            return (
              <label
                key={label}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-3 transition-all has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-violet/30 ${
                  selected ? "border-violet bg-violet/5" : "border-line bg-white hover:border-ink"
                }`}
              >
                <input
                  type="radio"
                  name={statement.id}
                  value={i + 1}
                  checked={selected}
                  onChange={() => onSelect(i + 1)}
                  className="h-5 w-5 shrink-0 accent-violet"
                />
                <span className="font-medium">{label}</span>
                <span className="ml-auto text-xs font-bold text-ink-soft" aria-hidden="true">
                  {i + 1}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <Button type="button" variant="secondary" onClick={onBack} disabled={current === 0}>
          {TEXT.back}
        </Button>
        <Button type="submit" disabled={value === undefined}>
          {current === total - 1 ? TEXT.finish : TEXT.next}
          <ArrowRightIcon className="h-4 w-4" />
        </Button>
      </div>
      <p className="mt-4 hidden text-center text-xs text-ink-soft/80 sm:block">{TEXT.keyboardHint}</p>
    </form>
  );
}

function Result({
  quotientKey,
  score,
  onRestart,
}: {
  quotientKey: QuotientKey;
  score: QuotientScore;
  onRestart: () => void;
}) {
  const quotient = QUOTIENTS[quotientKey];
  const nextKey = QUOTIENT_KEYS[(QUOTIENT_KEYS.indexOf(quotientKey) + 1) % QUOTIENT_KEYS.length];
  const band = quotient.bands[score.band];
  const lowest = quotient.facets[score.lowest];
  const even = score.facets.every((p) => p === score.facets[0]);
  const [copied, setCopied] = useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  const share = async () => {
    track("share");
    const text = TEXT.shareText(quotient.code);
    const url = `${site.url}${pathFor(quotientKey)}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${site.name} ${quotient.code}`, text, url });
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return; // closed the share sheet
      }
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="animate-rise">
      <div className="rounded-[var(--radius-card)] border-2 border-ink bg-white p-7 shadow-[var(--shadow-pop)] md:p-10">
        <QuotientArt quotientKey={quotientKey} className="mb-6 h-36 rounded-2xl p-3 sm:float-right sm:mb-2 sm:ml-6 sm:h-40 sm:w-56" />
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-ink-soft outline-none"
        >
          {TEXT.resultTitle(quotient.code)}
        </h1>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-3">
          <span className="font-display text-7xl font-black leading-none text-violet">{TEXT.percent(score.percent)}</span>
          <span className="text-sm text-ink-soft">{TEXT.resultMeaning}</span>
        </p>
        <p className="mt-4 inline-block rounded-full bg-grape px-4 py-1.5 text-sm font-semibold text-paper">
          {band.label}
        </p>
        <p className="mt-3 leading-relaxed text-ink-soft">{band.text}</p>

        <h2 className="mt-8 font-display text-xl font-bold">{TEXT.facetsTitle}</h2>
        <ul className="mt-4 space-y-4">
          {quotient.facets.map((facet, i) => (
            <li key={facet.name}>
              <div className="flex items-center justify-between text-sm font-semibold">
                <span>{facet.name}</span>
                <span className="text-ink-soft">{TEXT.percent(score.facets[i])}</span>
              </div>
              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-paper-deep" aria-hidden="true">
                <div className="h-full rounded-full bg-violet" style={{ width: `${score.facets[i]}%` }} />
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-2xl border-2 border-violet bg-violet/5 p-5">
          <h2 className="font-display text-lg font-bold">{even ? TEXT.tipTitleEven : TEXT.tipTitle(lowest.name)}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{lowest.tip}</p>
        </div>
      </div>

      <Notes caution={quotient.caution} />

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button onClick={share} size="lg">
          <ShareIcon className="h-5 w-5" />
          <span aria-live="polite">{copied ? TEXT.copied : TEXT.share}</span>
        </Button>
        <Button variant="secondary" size="lg" onClick={onRestart}>
          <RestartIcon className="h-5 w-5" />
          {TEXT.restart}
        </Button>
      </div>
      <p className="mt-3 text-center text-xs text-ink-soft">{TEXT.shareNote}</p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <ButtonLink href={pathFor(nextKey)}>
          {TEXT.nextAssessment(QUOTIENTS[nextKey].code)} <ArrowRightIcon className="h-4 w-4" />
        </ButtonLink>
        <ButtonLink href="/test" variant="secondary">
          {TEXT.iqTest}
        </ButtonLink>
        <ButtonLink href={TEXT.overviewPath} variant="ghost">
          {TEXT.seeOverview}
        </ButtonLink>
      </div>
    </div>
  );
}
