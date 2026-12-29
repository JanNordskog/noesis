"use client";

import Link from "next/link";
import { useState } from "react";
import type { Answers, ScoreResult } from "@/lib/scoring";
import { site } from "@/lib/site";
import { track } from "@/lib/track";
import type { Question } from "@/lib/types";
import { Button, ButtonLink } from "@/components/ui/Button";
import { BellCurve } from "./BellCurve";
import { Glyph } from "./Glyph";
import {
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
    const text = `Jeg fik ${result.iq} i Noēsis' IQ-test. Kan du slå mig? Gratis, uden tilmelding:`;
    const url = `${site.url}/resultat/${result.iq}`;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: "Noēsis' IQ-test", text, url });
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
    <div className="">
      {/* Score hero */}
      <div className="relative overflow-hidden rounded-lg border border-line bg-white">
        <div className="grid gap-8 p-7 md:grid-cols-[auto_1fr] md:p-10">
          <div className="text-center md:text-left">
            <p className="font-display text-sm font-semibold text-ink-soft">
              Din anslåede IQ
            </p>
            <div className="mt-1 font-display text-[5.5rem] font-bold leading-none text-accent">
              {result.iq}
            </div>
            <div className="mt-3 font-semibold">
              {result.band.label} · {result.rarity}
            </div>
            <p className="mt-3 text-sm text-ink-soft">
              Sandsynligt interval{" "}
              <strong className="text-ink">
                {result.ciLow}–{result.ciHigh}
              </strong>{" "}
              <span className="text-ink-soft/70">(±{result.sem})</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
              {result.band.blurb}
            </p>
            <p className="mt-3 text-sm text-ink-soft">
              Du svarede rigtigt på{" "}
              <strong className="text-ink">
                {result.correct}/{result.total}
              </strong>
              .
            </p>
          </div>
          <div className="flex flex-col justify-center">
            <BellCurve iq={result.iq} ciLow={result.ciLow} ciHigh={result.ciHigh} />
            <p className="mt-1 text-center text-xs text-ink-soft">
              Det skraverede felt er dit sandsynlige interval. Cirka to ud af tre får mellem 85 og 115.
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <Button onClick={share} size="lg">
          <ShareIcon className="h-5 w-5" />
          {copied ? "Link kopieret!" : "Udfordr en ven"}
        </Button>
        <Button variant="secondary" size="lg" onClick={onRestart}>
          <RestartIcon className="h-5 w-5" />
          Tag testen igen
        </Button>
      </div>
      <p className="mt-3 text-center text-xs text-ink-soft">
        Linket viser kun dit IQ-tal, ikke navn eller svar.
      </p>

      {quick ? (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <div className="max-w-lg">
            <h3 className="font-display text-xl font-bold">Vil du have et mere sikkert tal?</h3>
            <p className="mt-1 text-sm text-ink-soft">
              Hurtigtesten har kun 10 opgaver, så fejlmargenen er stor. Den fulde test har 30 nye opgaver og viser, hvordan du klarer hver kategori.
            </p>
          </div>
          <ButtonLink href="/test">
            Tag hele testen
          </ButtonLink>
        </div>
      ) : (
      <div className="mt-8">
        <div className="rounded-lg border border-line bg-white p-6">
          <h3 className="font-display text-xl font-bold">Point pr. kategori</h3>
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
                    className="h-full bg-accent"
                    style={{ width: `${cat.percent}%` }}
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
          className="flex w-full items-center justify-between rounded-lg border border-line bg-white px-6 py-4 text-left font-display text-lg font-bold transition-colors hover:bg-paper-deep"
        >
          Gennemgå hvert svar
          <span className="text-sm font-medium text-ink-soft">
            {showReview ? "Skjul" : "Vis"} forklaringer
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
                  className="rounded-lg border border-line bg-white p-5"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-white ${correct ? "bg-good" : "bg-bad"}`}
                    >
                      {correct ? (
                        <CheckIcon className="h-4 w-4" />
                      ) : (
                        <XIcon className="h-4 w-4" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">
                        Opg. {i + 1}. {q.prompt}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                        {!correct && picked != null && (
                          <Chip tone="wrong">
                            Du: {labelFor(q, picked)}
                          </Chip>
                        )}
                        {picked == null && (
                          <Chip tone="muted">Sprunget over</Chip>
                        )}
                        <Chip tone="right">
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
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <div>
          <h3 className="font-display text-lg font-bold">Vil du have et højere resultat?</h3>
          <p className="mt-1 text-sm text-ink-soft">
            Øvetilstand træner hver opgavetype og viser svaret med det samme. Opgaverne er andre end i testen.
          </p>
        </div>
        <ButtonLink href="/practice">
          Øv dig og bliv bedre
        </ButtonLink>
      </div>

      {/* Disclaimer + CTA */}
      <div className="mt-8 border-t border-line pt-6 text-sm leading-relaxed text-ink-soft">
        <strong className="text-ink">Om nøjagtigheden.</strong> Dette er en gratis test med {questions.length} opgaver. Tallet er et skøn med bred fejlmargen og erstatter ikke en test som WAIS hos en psykolog. Læs mere på{" "}
        <Link href="/methodology" className="font-semibold text-accent underline">
          vores metodeside
        </Link>
        .
      </div>
      <div className="mt-6 text-center">
        <ButtonLink href="/faq" variant="ghost">
          Spørgsmål om resultatet? Læs ofte stillede spørgsmål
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
  tone: "wrong" | "right" | "muted";
}) {
  const tones = {
    wrong: "bg-bad/15 text-bad",
    right: "bg-good/15 text-good",
    muted: "bg-paper-deep text-ink-soft",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded px-2 py-1 font-semibold ${tones[tone]}`}>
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
