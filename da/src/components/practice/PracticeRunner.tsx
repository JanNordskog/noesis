"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, categoryMap } from "@/lib/categories";
import {
  PRACTICE_QUESTIONS,
  STRATEGIES,
  practiceByCategory,
} from "@/lib/practice";
import type { Category, Option, Question } from "@/lib/types";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Glyph } from "@/components/test/Glyph";
import { Stem } from "@/components/test/Stem";
import {
  ArrowRightIcon,
  CheckIcon,
  XIcon,
  RestartIcon,
  SparkIcon,
  MatrixIcon,
  SeriesIcon,
  VerbalIcon,
  LogicIcon,
  SpatialIcon,
} from "@/components/brand/icons";

const CAT_ICONS: Record<Category, typeof MatrixIcon> = {
  matrix: MatrixIcon,
  series: SeriesIcon,
  verbal: VerbalIcon,
  logic: LogicIcon,
  spatial: SpatialIcon,
};

type Topic = Category | "mixed";
type View = "pick" | "drill" | "summary";

export function PracticeRunner() {
  const [view, setView] = useState<View>("pick");
  const [topic, setTopic] = useState<Topic>("mixed");
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [showTips, setShowTips] = useState(true);

  const queue: Question[] = useMemo(
    () => (topic === "mixed" ? PRACTICE_QUESTIONS : practiceByCategory(topic)),
    [topic],
  );

  const startTopic = (t: Topic) => {
    setTopic(t);
    setIndex(0);
    setPicked(null);
    setRevealed(false);
    setCorrect(0);
    setShowTips(true);
    setView("drill");
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  };

  if (view === "pick") return <Picker onPick={startTopic} />;

  if (view === "summary")
    return (
      <Summary
        correct={correct}
        total={queue.length}
        onAgain={() => startTopic(topic)}
        onPickAnother={() => setView("pick")}
      />
    );

  const q = queue[index];
  const isLast = index === queue.length - 1;
  const strat = STRATEGIES[q.category];

  const choose = (i: number) => {
    if (revealed) return;
    setPicked(i);
    setRevealed(true);
    if (i === q.answer) setCorrect((c) => c + 1);
  };

  const next = () => {
    if (isLast) {
      setView("summary");
    } else {
      setIndex((n) => n + 1);
      setPicked(null);
      setRevealed(false);
    }
    if (typeof window !== "undefined")
      window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      {/* Topplinje */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={() => setView("pick")}
          className="text-sm font-semibold text-ink-soft transition-colors hover:text-ink"
        >
          ← Emner
        </button>
        <div className="text-sm font-semibold text-ink-soft">
          <span className="text-ink">{index + 1}</span>/{queue.length} ·{" "}
          <span className="text-mint">{correct} rigtige</span>
        </div>
      </div>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-paper-deep">
        <div
          className="h-full rounded-full bg-violet transition-all duration-300"
          style={{ width: `${((index + 1) / queue.length) * 100}%` }}
        />
      </div>

      {/* Strategipanel */}
      <div className="mt-6 overflow-hidden rounded-[var(--radius-card)] border-2 border-line bg-paper-deep/50">
        <button
          onClick={() => setShowTips((s) => !s)}
          className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left"
        >
          <span className="flex items-center gap-2 font-display text-sm font-bold">
            <SparkIcon className="h-4 w-4 text-violet" />
            Sådan knækker du {categoryMap[q.category].label.toLowerCase()}
          </span>
          <span className="text-xs font-semibold text-ink-soft">
            {showTips ? "Skjul" : "Vis"}
          </span>
        </button>
        {showTips && (
          <div className="border-t border-line px-5 py-4 text-sm leading-relaxed text-ink-soft">
            <p>{strat.intro}</p>
            <ul className="mt-3 space-y-1.5">
              {strat.tips.map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="text-violet">•</span> {t}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Oppgave */}
      <div className="mt-6 rounded-[var(--radius-card)] border-2 border-ink bg-white p-6 shadow-[var(--shadow-pop)] sm:p-8">
        <div className="flex items-center gap-2">
          <span
            className="inline-flex items-center rounded-full px-3 py-1 text-xs font-bold text-white"
            style={{ background: categoryMap[q.category].color }}
          >
            {categoryMap[q.category].label}
          </span>
          <span className="text-xs font-semibold text-ink-soft">
            Sværhedsgrad {q.difficulty}/3
          </span>
        </div>

        <h2 className="mt-4 font-display text-xl font-bold leading-snug sm:text-2xl">
          {q.prompt}
        </h2>

        {q.grid && (
          <div className="mt-6">
            <Stem grid={q.grid} cols={q.gridCols ?? 3} />
          </div>
        )}

        <div
          className={`mt-6 grid gap-3 ${q.options[0]?.kind === "glyph" ? "grid-cols-2 sm:grid-cols-4" : "sm:grid-cols-2"}`}
        >
          {q.options.map((opt, i) => (
            <PracticeOption
              key={i}
              option={opt}
              index={i}
              picked={picked}
              answer={q.answer}
              revealed={revealed}
              onChoose={choose}
            />
          ))}
        </div>

        {/* Tilbakemelding */}
        {revealed && (
          <div
            className={`mt-6 rounded-2xl border-2 p-4 ${picked === q.answer ? "border-mint bg-mint/10" : "border-coral bg-coral/10"}`}
          >
            <p className="font-display text-base font-bold">
              {picked === q.answer ? "Rigtigt! 🎉" : "Ikke helt."}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink-soft">
              {q.explanation}
            </p>
          </div>
        )}
      </div>

      {/* Navigasjon */}
      <div className="mt-5 flex items-center justify-end">
        <Button onClick={next} disabled={!revealed}>
          {isLast ? "Se, hvordan det gik" : "Næste opgave"}
          <ArrowRightIcon className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

/* ------------------------------ Velger ------------------------------ */

function Picker({ onPick }: { onPick: (t: Topic) => void }) {
  return (
    <div className="animate-rise">
      <div className="rounded-[var(--radius-card)] border-2 border-dashed border-violet bg-violet/5 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold">Blandede øvelser</h2>
            <p className="mt-1 text-sm text-ink-soft">
              Lidt af det hele – {PRACTICE_QUESTIONS.length} opgaver fra alle fem typer.
            </p>
          </div>
          <Button onClick={() => onPick("mixed")}>
            Start blandede øvelser <ArrowRightIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <h2 className="mt-8 font-display text-lg font-bold">Eller øv dig på én type</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {CATEGORIES.map((c) => {
          const Icon = CAT_ICONS[c.key];
          const n = practiceByCategory(c.key).length;
          return (
            <button
              key={c.key}
              onClick={() => onPick(c.key)}
              className="group flex items-start gap-4 rounded-[var(--radius-card)] border-2 border-line bg-white p-5 text-left transition-all hover:-translate-y-0.5 hover:border-ink hover:shadow-[var(--shadow-pop-sm)]"
            >
              <span
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white transition-transform group-hover:scale-110"
                style={{ background: c.color }}
              >
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold">{c.label}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                  {STRATEGIES[c.key].intro}
                </p>
                <p className="mt-2 text-xs font-semibold text-violet">
                  {n} øveopgaver →
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------ Oppsummering ------------------------------ */

function Summary({
  correct,
  total,
  onAgain,
  onPickAnother,
}: {
  correct: number;
  total: number;
  onAgain: () => void;
  onPickAnother: () => void;
}) {
  const pct = Math.round((correct / total) * 100);
  const msg =
    pct >= 80
      ? "Fremragende – du har virkelig styr på dem her."
      : pct >= 50
        ? "God fremgang. Læs tipsene igen, og tag en runde til, så det sidder fast."
        : "Alle begynder her. Kig på strategierne, og prøv igen – det løsner sig hurtigt.";
  return (
    <div className="animate-rise rounded-[var(--radius-card)] border-2 border-ink bg-white p-8 text-center shadow-[var(--shadow-pop)]">
      <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-ink-soft">
        Øvelsen er færdig
      </p>
      <div className="mt-2 font-display text-5xl font-black text-violet">
        {correct}/{total}
      </div>
      <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink-soft">
        {msg}
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button onClick={onAgain}>
          <RestartIcon className="h-5 w-5" /> Øv dig igen
        </Button>
        <Button variant="secondary" onClick={onPickAnother}>
          Vælg et andet emne
        </Button>
      </div>
      <p className="mt-6 text-sm text-ink-soft">
        Føler du dig klar?{" "}
        <ButtonLink href="/test" variant="ghost" className="px-1">
          Tag den rigtige test →
        </ButtonLink>
      </p>
    </div>
  );
}

/* ------------------------------ Alternativ ------------------------------ */

function PracticeOption({
  option,
  index,
  picked,
  answer,
  revealed,
  onChoose,
}: {
  option: Option;
  index: number;
  picked: number | null;
  answer: number;
  revealed: boolean;
  onChoose: (i: number) => void;
}) {
  const letter = String.fromCharCode(65 + index);
  const isAnswer = index === answer;
  const isPicked = index === picked;

  let cls = "border-line bg-white hover:border-ink";
  let badge = "border-line text-ink-soft";
  if (revealed) {
    if (isAnswer) {
      cls = "border-mint bg-mint/10";
      badge = "border-mint bg-mint text-white";
    } else if (isPicked) {
      cls = "border-coral bg-coral/10";
      badge = "border-coral bg-coral text-white";
    } else {
      cls = "border-line bg-white opacity-55";
    }
  } else if (isPicked) {
    cls = "border-violet bg-violet/5 ring-2 ring-violet/30";
    badge = "border-violet bg-violet text-white";
  }

  const label =
    option.kind === "text"
      ? `Svarmulighed ${letter}: ${option.label}`
      : `Svarmulighed ${letter}`;

  return (
    <button
      onClick={() => onChoose(index)}
      disabled={revealed}
      aria-label={label}
      className={`group relative flex items-center gap-3 rounded-2xl border-2 p-3 text-left transition-all ${cls} ${option.kind === "glyph" ? "flex-col justify-center" : ""}`}
    >
      <span
        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 text-xs font-bold ${badge}`}
      >
        {revealed && isAnswer ? (
          <CheckIcon className="h-4 w-4" />
        ) : revealed && isPicked ? (
          <XIcon className="h-4 w-4" />
        ) : (
          letter
        )}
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
