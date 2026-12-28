"use client";

import Link from "next/link";
import { useState } from "react";
import type { Answers, ScoreResult } from "@/lib/scoring";
import { site } from "@/lib/site";
import { track } from "@/lib/track";
import type { Question } from "@/lib/types";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Radar } from "./Radar";
import { BellCurve } from "./BellCurve";
import { Glyph } from "./Glyph";
import {
  ArrowRightIcon,
  CheckIcon,
  RestartIcon,
  ShareIcon,
  XIcon,
} from "@/components/brand/icons";

export function ResultView({
  result,
  answers,
  questions,
  quick,
  onRestart,
}: {
  result: ScoreResult;
  answers: Answers;
  questions: Question[];
  quick: boolean;
  onRestart: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [showReview, setShowReview] = useState(false);

  const share = async () => {
    track("share");
    const text = `Jag fick ${result.iq} på Noēsis IQ-test. Kan du slå mig? Gratis, utan registrering:`;
    const url = `${site.url}/resultat/${result.iq}`;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: "Noēsis IQ-test", text, url });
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
      {/* Score hero */}
      <div className="relative overflow-hidden rounded-[var(--radius-card)] border-2 border-ink bg-white shadow-[var(--shadow-pop)]">
        <div className="grid gap-8 p-7 md:grid-cols-[auto_1fr] md:p-10">
          <div className="text-center md:text-left">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-ink-soft">
              Ditt uppskattade IQ
            </p>
            <div className="mt-1 font-display text-[5.5rem] font-black leading-none text-violet">
              {result.iq}
            </div>
            <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-grape px-4 py-1.5 text-sm font-semibold text-paper">
              {result.band.label} · {result.rarity}
            </div>
            <p className="mt-3 text-sm text-ink-soft">
              Troligt intervall{" "}
              <strong className="text-ink">
                {result.ciLow}–{result.ciHigh}
              </strong>{" "}
              <span className="text-ink-soft/70">(±{result.sem})</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
              {result.band.blurb}
            </p>
            <p className="mt-3 text-sm text-ink-soft">
              Du svarade rätt på{" "}
              <strong className="text-ink">
                {result.correct}/{result.total}
              </strong>
              .
            </p>
          </div>
          <div className="flex flex-col justify-center">
            <BellCurve iq={result.iq} ciLow={result.ciLow} ciHigh={result.ciHigh} />
            <p className="mt-1 text-center text-xs text-ink-soft">
              Det skuggade fältet är ditt troliga intervall – de flesta hamnar på 85–115.
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <Button onClick={share} size="lg">
          <ShareIcon className="h-5 w-5" />
          {copied ? "Länk kopierad!" : "Utmana en vän"}
        </Button>
        <Button variant="secondary" size="lg" onClick={onRestart}>
          <RestartIcon className="h-5 w-5" />
          Gör om testet
        </Button>
      </div>
      <p className="mt-3 text-center text-xs text-ink-soft">
        Länken visar bara ditt IQ-tal, inte namn eller svar.
      </p>

      {quick ? (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-card)] border-2 border-ink bg-gold/30 p-6">
          <div className="max-w-lg">
            <h3 className="font-display text-xl font-bold">Vill du ha en säkrare siffra?</h3>
            <p className="mt-1 text-sm text-ink-soft">
              Snabbtestet har bara 10 uppgifter, så felmarginalen är stor. Det fullständiga testet har 30 nya uppgifter och visar hur du klarar varje kategori.
            </p>
          </div>
          <ButtonLink href="/test">
            Gör hela testet <ArrowRightIcon className="h-4 w-4" />
          </ButtonLink>
        </div>
      ) : (
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="rounded-[var(--radius-card)] border-2 border-line bg-white p-6">
          <h3 className="font-display text-xl font-bold">Kognitiv profil</h3>
          <p className="mt-1 text-sm text-ink-soft">
            Så gick det på de fem typerna av resonemang.
          </p>
          <div className="mt-3 grid place-items-center">
            <Radar data={result.categories} />
          </div>
        </div>
        <div className="rounded-[var(--radius-card)] border-2 border-line bg-white p-6">
          <h3 className="font-display text-xl font-bold">Poäng per kategori</h3>
          <ul className="mt-4 space-y-4">
            {result.categories.map((cat) => (
              <li key={cat.key}>
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span>{cat.label}</span>
                  <span className="text-ink-soft">
                    {cat.correct}/{cat.total}
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-paper-deep">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${cat.percent}%`, background: cat.color }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      )}

      {/* Review toggle */}
      <div className="mt-8">
        <button
          onClick={() => setShowReview((s) => !s)}
          className="flex w-full items-center justify-between rounded-[var(--radius-card)] border-2 border-line bg-white px-6 py-4 text-left font-display text-lg font-bold transition-colors hover:bg-paper-deep"
        >
          Gå igenom varje svar
          <span className="text-sm font-medium text-ink-soft">
            {showReview ? "Dölj" : "Visa"} förklaringar
          </span>
        </button>
        {showReview && (
          <ol className="mt-4 space-y-4">
            {questions.map((q, i) => {
              const picked = answers[q.id];
              const correct = picked === q.answer;
              return (
                <li
                  key={q.id}
                  className="rounded-2xl border-2 border-line bg-white p-5"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-white ${correct ? "bg-mint" : "bg-coral"}`}
                    >
                      {correct ? (
                        <CheckIcon className="h-4 w-4" />
                      ) : (
                        <XIcon className="h-4 w-4" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">
                        Uppg. {i + 1}. {q.prompt}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                        {!correct && picked != null && (
                          <Chip tone="coral">
                            Du: {labelFor(q, picked)}
                          </Chip>
                        )}
                        {picked == null && (
                          <Chip tone="muted">Hoppade över</Chip>
                        )}
                        <Chip tone="mint">
                          Svar: {labelFor(q, q.answer)}
                        </Chip>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                        {q.explanation}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>

      {/* Forbedrings-CTA */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-card)] border-2 border-violet bg-violet/5 p-6">
        <div>
          <h3 className="font-display text-lg font-bold">Vill du få högre resultat?</h3>
          <p className="mt-1 text-sm text-ink-soft">
            Övningsläget tränar varje uppgiftstyp med direkt återkoppling och lösningsstrategier – med andra uppgifter, så det förstör inte ett nytt försök.
          </p>
        </div>
        <ButtonLink href="/practice">
          Öva och bli bättre <ArrowRightIcon className="h-4 w-4" />
        </ButtonLink>
      </div>

      {/* Disclaimer + CTA */}
      <div className="mt-6 rounded-[var(--radius-card)] border-2 border-line bg-paper-deep/60 p-6 text-sm leading-relaxed text-ink-soft">
        <strong className="text-ink">Om tillförlitligheten.</strong> Det här är ett gratis test med {questions.length} uppgifter, gjort för nyfikenhet och självinsikt – inte en kliniskt genomförd, individuellt normerad bedömning som WAIS. Se siffran som en rolig uppskattning med bred felmarginal, inte en diagnos. Läs mer på{" "}
        <Link href="/methodology" className="font-semibold text-violet underline">
          vår metodsida
        </Link>
        .
      </div>
      <div className="mt-6 text-center">
        <ButtonLink href="/faq" variant="ghost">
          Frågor om resultatet? Läs vanliga frågor →
        </ButtonLink>
      </div>
    </div>
  );
}

function Chip({
  children,
  tone,
}: {
  children: React.ReactNode;
  tone: "coral" | "mint" | "muted";
}) {
  const tones = {
    coral: "bg-coral/15 text-coral",
    mint: "bg-mint/15 text-[color:var(--color-mint)]",
    muted: "bg-paper-deep text-ink-soft",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}

function labelFor(
  q: Question,
  index: number,
): React.ReactNode {
  const opt = q.options[index];
  if (opt.kind === "text") return opt.label;
  return (
    <span className="inline-grid h-6 w-6 place-items-center rounded border border-line bg-white align-middle">
      <Glyph spec={opt.spec} className="h-5 w-5" />
    </span>
  );
}
