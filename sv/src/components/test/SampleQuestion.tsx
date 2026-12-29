"use client";

import { useState } from "react";
import { Glyph } from "./Glyph";
import { Stem } from "./Stem";
import type { Question } from "@/lib/types";

/** One real question on the front page, with the answer shown after a choice. */
export function SampleQuestion({
  question,
  right,
  wrong,
  optionLabel,
}: {
  question: Question;
  right: string;
  wrong: string;
  optionLabel: string;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const letter = (i: number) => String.fromCharCode(65 + i);
  return (
    <div>
      <p className="mt-1 text-ink-soft">{question.prompt}</p>
      <div className="mt-5">
        <Stem grid={question.grid!} cols={question.gridCols ?? 3} />
      </div>
      <div className="mt-5 grid grid-cols-4 gap-2">
        {question.options.map((o, i) => {
          const state =
            picked === null
              ? "border-line hover:border-ink"
              : i === question.answer
                ? "border-good bg-good/10"
                : i === picked
                  ? "border-bad bg-bad/10"
                  : "border-line";
          return (
            <button
              key={i}
              type="button"
              onClick={() => setPicked(i)}
              aria-pressed={picked === i}
              aria-label={`${optionLabel} ${letter(i)}`}
              className={`flex flex-col items-center gap-1 rounded-md border-2 p-2 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/30 ${state}`}
            >
              <span className="text-sm font-semibold text-ink-soft">{letter(i)}</span>
              <span className="grid h-12 w-12 place-items-center">
                {o.kind === "glyph" ? <Glyph spec={o.spec} /> : o.label}
              </span>
            </button>
          );
        })}
      </div>
      <div role="status">
        {picked !== null && (
          <p className="mt-4 text-sm leading-relaxed">
            <strong>{picked === question.answer ? right : `${wrong} ${letter(question.answer)}.`}</strong>{" "}
            {question.explanation}
          </p>
        )}
      </div>
    </div>
  );
}
