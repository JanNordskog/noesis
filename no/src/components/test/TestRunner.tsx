"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { QUESTIONS } from "@/lib/questions";
import { categoryMap } from "@/lib/categories";
import { FULL_SCALE, QUICK_SCALE, scoreTest, type Answers, type ScoreResult } from "@/lib/scoring";
import { QUICK_MINUTES, QUICK_QUESTIONS } from "@/lib/quick";
import { site } from "@/lib/site";
import { track } from "@/lib/track";
import type { Option, Question } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import {
  ClockIcon,
} from "@/components/brand/icons";
import { Glyph } from "./Glyph";
import { Stem } from "./Stem";
import { ResultView } from "./ResultView";

type Phase = "intro" | "running" | "done";

const TESTS = {
  full: { questions: QUESTIONS, minutes: site.timeLimitMinutes, storageKey: "noesis_test_v1", scale: FULL_SCALE },
  quick: { questions: QUICK_QUESTIONS, minutes: QUICK_MINUTES, storageKey: "noesis_quick_v2", scale: { ...QUICK_SCALE, questions: QUICK_QUESTIONS } },
};

interface Saved {
  phase: Phase;
  current: number;
  answers: Answers;
  endsAt: number | null;
}

function persist(key: string, s: Saved) {
  try {
    sessionStorage.setItem(key, JSON.stringify(s));
  } catch {
    /* storage unavailable */
  }
}

function clearSaved(key: string) {
  try {
    sessionStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

/** `children` is shown under the start screen only. */
export function TestRunner({ kind = "full", children }: { kind?: keyof typeof TESTS; children?: React.ReactNode }) {
  const { questions, minutes, storageKey, scale } = TESTS[kind];
  const totalSeconds = minutes * 60;
  const [phase, setPhase] = useState<Phase>("intro");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [remaining, setRemaining] = useState(totalSeconds);
  const [result, setResult] = useState<ScoreResult | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const finish = useCallback((a: Answers) => {
    const scored = scoreTest(a, scale);
    setResult(scored);
    track(`${kind}-done`);
    if (kind === "quick") track(`quick-score/${scored.correct}`);
    setPhase("done");
    setEndsAt(null);
    persist(storageKey, { phase: "done", current: 0, answers: a, endsAt: null });
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  }, [kind, scale, storageKey]);

  // Restore an in-progress (or finished) test after a reload — once, on mount.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage is only readable after mount
    setHydrated(true);
    try {
      const raw = sessionStorage.getItem(storageKey);
      if (!raw) return;
      const s = JSON.parse(raw) as Saved;
      if (s.phase === "done") {
        setAnswers(s.answers);
        setResult(scoreTest(s.answers, scale));
        setPhase("done");
      } else if (s.phase === "running" && s.endsAt) {
        if (s.endsAt - Date.now() > 1000) {
          setAnswers(s.answers);
          setCurrent(s.current);
          setEndsAt(s.endsAt);
          setRemaining(Math.ceil((s.endsAt - Date.now()) / 1000));
          setPhase("running");
        } else {
          finish(s.answers); // time already ran out while away
        }
      }
    } catch {
      /* corrupt payload — ignore */
    }
  }, [finish, scale, storageKey]);

  // Deadline-based timer: survives reloads because it derives from endsAt.
  useEffect(() => {
    if (phase !== "running" || !endsAt) return;
    const tick = () => {
      const r = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setRemaining(r);
      if (r <= 0) finish(answers);
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [phase, endsAt, answers, finish]);

  // Save progress as it changes.
  useEffect(() => {
    if (!hydrated) return;
    if (phase === "running") persist(storageKey, { phase, current, answers, endsAt });
    else if (phase === "intro") clearSaved(storageKey);
  }, [hydrated, phase, current, answers, endsAt, storageKey]);

  const start = () => {
    track(`${kind}-start`);
    setAnswers({});
    setCurrent(0);
    setEndsAt(Date.now() + totalSeconds * 1000);
    setRemaining(totalSeconds);
    setResult(null);
    setPhase("running");
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  };

  const restart = () => {
    clearSaved(storageKey);
    setAnswers({});
    setCurrent(0);
    setEndsAt(null);
    setResult(null);
    setPhase("intro");
  };

  if (phase === "intro") return (
      <>
        <Intro onStart={start} quick={kind === "quick"} />
        {children}
      </>
    );
  if (phase === "done" && result)
    return <ResultView result={result} answers={answers} questions={questions} quick={kind === "quick"} onRestart={restart} />;

  return (
    <Runner
      questions={questions}
      current={current}
      setCurrent={setCurrent}
      answers={answers}
      setAnswers={setAnswers}
      remaining={remaining}
      onFinish={() => finish(answers)}
    />
  );
}

/* ------------------------------- Intro ------------------------------- */

function Intro({ onStart, quick }: { onStart: () => void; quick: boolean }) {
  const facts = [
    { label: quick ? "Ca. 5 minutter" : `${site.timeLimitMinutes} minutter`, sub: quick ? `Du har ${QUICK_MINUTES} på deg` : "Klokken vises underveis" },
    { label: `${quick ? QUICK_QUESTIONS.length : site.questionCount} oppgaver`, sub: "5 typer resonnering" },
    { label: "100 % gratis", sub: "Fullt resultat, ingen e-post" },
    { label: "Privat", sub: "Svarene blir på enheten din" },
  ];
  return (
    <div>
      <div>
        <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] sm:text-5xl">
          {quick ? "Kort IQ-test: se IQ-en din på 5 minutter" : "Ta IQ-testen med 30 oppgaver"}
        </h1>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft">
          {quick ? QUICK_QUESTIONS.length : site.questionCount} kulturnøytrale oppgaver fordelt på fem typer
          resonnering. Oppgavene blir vanskeligere utover i testen, og du ser resultatet når du leverer.
        </p>
        <ul className="mt-6 max-w-md divide-y divide-line border-y border-line">
          {facts.map((f) => (
            <li key={f.label} className="flex justify-between gap-6 py-2.5">
              <span className="font-semibold">{f.label}</span>
              <span className="text-right text-ink-soft">{f.sub}</span>
            </li>
          ))}
        </ul>
        <div className="mt-7">
          <Button size="lg" onClick={onStart}>
            Start testen
          </Button>
          <p className="mt-3 text-xs text-ink-soft">
            Resultatet regnes ut i nettleseren din.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Runner ------------------------------ */

function Runner({
  questions,
  current,
  setCurrent,
  answers,
  setAnswers,
  remaining,
  onFinish,
}: {
  questions: Question[];
  current: number;
  setCurrent: (n: number) => void;
  answers: Answers;
  setAnswers: React.Dispatch<React.SetStateAction<Answers>>;
  remaining: number;
  onFinish: () => void;
}) {
  const q = questions[current];
  const isLast = current === questions.length - 1;
  const answeredCount = useMemo(
    () => Object.values(answers).filter((v) => v != null).length,
    [answers],
  );
  const progress = ((current + 1) / questions.length) * 100;
  const lowTime = remaining <= 60;

  const select = (i: number) =>
    setAnswers((a) => ({ ...a, [q.id]: a[q.id] === i ? null : i }));

  const next = () => {
    if (isLast) onFinish();
    else setCurrent(current + 1);
    if (typeof window !== "undefined")
      window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Flytt fokus til hver nye oppgave (hjelper skjermleser- og tastaturbrukere).
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus();
  }, [current]);

  // Tastatur: A–D / 1–4 for å svare, piltaster for å bla.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey) return;
      const k = e.key.toLowerCase();
      const idx = "abcd".indexOf(k) >= 0 ? "abcd".indexOf(k) : "1234".indexOf(k);
      if (idx >= 0 && idx < q.options.length) {
        e.preventDefault();
        select(idx);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setCurrent(Math.max(0, current - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, q.id]);

  // Varsle om tid bare ved terskler, ikke hvert sekund.
  const warned = useRef({ five: false, one: false });
  const [timeWarning, setTimeWarning] = useState("");
  useEffect(() => {
    if (remaining <= 60 && !warned.current.one) {
      warned.current.one = true;
      setTimeWarning("1 minutt igjen.");
    } else if (remaining <= 300 && !warned.current.five) {
      warned.current.five = true;
      setTimeWarning("5 minutter igjen.");
    }
  }, [remaining]);

  const cat = categoryMap[q.category];
  const mm = Math.floor(remaining / 60);
  const ss = String(remaining % 60).padStart(2, "0");

  return (
    <div>
      {/* Skjermleser-varsler om tid (kun ved terskler) */}
      <div className="sr-only" role="status" aria-live="polite">
        {timeWarning}
      </div>

      {/* Top bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="text-sm font-semibold text-ink-soft">
          Oppgave{" "}
          <span className="text-ink">
            {current + 1}/{questions.length}
          </span>
        </div>
        <div
          className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1 text-sm font-bold tabular-nums ${lowTime ? "border-bad bg-bad/10 text-bad" : "border-line bg-white text-ink"}`}
          aria-label={`Tid igjen ${mm} minutter ${Number(ss)} sekunder`}
        >
          <ClockIcon className="h-4 w-4" />
          {mm}:{ss}
        </div>
      </div>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-paper-deep">
        <div
          className="h-full rounded-full bg-accent transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Card */}
      <div className="mt-6 rounded-lg border border-line bg-white p-6 sm:p-8">
        <p className="text-sm text-ink-soft">
          {cat.label}. 
            Vanskelighet {q.difficulty}/3
          
        </p>

        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-4 font-display text-xl font-bold leading-snug outline-none sm:text-2xl"
        >
          {q.prompt}
        </h2>

        {q.grid && (
          <div className="mt-6">
            <Stem grid={q.grid} cols={q.gridCols ?? 3} />
          </div>
        )}

        <Options
          question={q}
          selected={answers[q.id] ?? null}
          onSelect={select}
        />
      </div>

      {/* Nav */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <Button
          variant="secondary"
          onClick={() => setCurrent(Math.max(0, current - 1))}
          disabled={current === 0}
        >
          Tilbake
        </Button>
        <div className="text-xs text-ink-soft">{answeredCount} besvart</div>
        <Button onClick={next}>
          {isLast ? "Se resultatet mitt" : "Neste"}
        </Button>
      </div>

      {/* Jump dots */}
      <div className="mt-5 flex flex-wrap justify-center gap-1.5">
        {questions.map((qq, i) => {
          const done = answers[qq.id] != null;
          const here = i === current;
          return (
            <button
              key={qq.id}
              onClick={() => setCurrent(i)}
              aria-label={`Gå til oppgave ${i + 1}`}
              aria-current={here ? "step" : undefined}
              className={`h-9 w-9 rounded border text-sm tabular-nums ${
                here ? "border-2 border-ink font-bold" : "border-line"
              } ${done ? "bg-accent/15 text-ink" : "bg-white text-ink-soft"}`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      <p className="mt-4 hidden text-center text-xs text-ink-soft/80 sm:block">
        Snarvei: trykk{" "}
        <kbd className="rounded border border-line bg-white px-1.5 py-0.5 font-sans">
          A
        </kbd>
        –
        <kbd className="rounded border border-line bg-white px-1.5 py-0.5 font-sans">
          D
        </kbd>{" "}
        for å svare ·{" "}
        <kbd className="rounded border border-line bg-white px-1.5 py-0.5 font-sans">
          ←
        </kbd>{" "}
        <kbd className="rounded border border-line bg-white px-1.5 py-0.5 font-sans">
          →
        </kbd>{" "}
        for å bla
      </p>
    </div>
  );
}

/* ------------------------------ Options ------------------------------ */

function Options({
  question,
  selected,
  onSelect,
}: {
  question: Question;
  selected: number | null;
  onSelect: (i: number) => void;
}) {
  const isGlyph = question.options[0]?.kind === "glyph";
  return (
    <div
      className={`mt-6 grid gap-3 ${isGlyph ? "grid-cols-2 sm:grid-cols-4" : "sm:grid-cols-2"}`}
    >
      {question.options.map((opt, i) => (
        <OptionButton
          key={i}
          option={opt}
          index={i}
          selected={selected === i}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

function OptionButton({
  option,
  index,
  selected,
  onSelect,
}: {
  option: Option;
  index: number;
  selected: boolean;
  onSelect: (i: number) => void;
}) {
  const letter = String.fromCharCode(65 + index);
  const label =
    option.kind === "text"
      ? `Alternativ ${letter}: ${option.label}`
      : `Alternativ ${letter}`;
  return (
    <button
      onClick={() => onSelect(index)}
      aria-pressed={selected}
      aria-label={label}
      className={`group relative flex items-center gap-3 rounded-lg border-2 p-3 text-left transition-all ${
        selected
          ? "border-accent bg-accent/5 ring-2 ring-accent/30"
          : "border-line bg-white hover:border-ink"
      } ${option.kind === "glyph" ? "flex-col justify-center" : ""}`}
    >
      <span
        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 text-xs font-bold ${
          selected ? "border-accent bg-accent text-white" : "border-line text-ink-soft"
        }`}
      >
        {letter}
      </span>
      {option.kind === "text" ? (
        <span className="font-medium">{option.label}</span>
      ) : (
        <span className="grid h-16 w-16 place-items-center">
          <Glyph spec={option.spec} />
        </span>
      )}
    </button>
  );
}
