import { CATEGORIES } from "./categories";
import { QUESTIONS } from "./questions";
import type { Category, Question } from "./types";
import { normalCdf } from "./iq";

export type Answers = Record<string, number | null>;

export interface CategoryScore {
  key: Category;
  label: string;
  color: string;
  correct: number;
  total: number;
  percent: number; // 0..100
}

export interface ScoreResult {
  iq: number;
  percentile: number; // 0..100
  correct: number;
  total: number;
  weightedRatio: number; // 0..1
  sem: number; // standard error of measurement (IQ points)
  ciLow: number; // likely-range lower bound
  ciHigh: number; // likely-range upper bound
  rarity: string;
  band: { label: string; blurb: string };
  categories: CategoryScore[];
}

function band(iq: number): { label: string; blurb: string } {
  if (iq >= 130)
    return {
      label: "Svært høy",
      blurb:
        "Dette er de øverste ~2 % — grensen mange høy-IQ-foreninger bruker. Eksepsjonell mønstergjenkjenning under tidspress.",
    };
  if (iq >= 120)
    return {
      label: "Betydelig over",
      blurb:
        "Godt over gjennomsnittet. Du håndterte de vanskeligere oppgavene med flere regler med god margin.",
    };
  if (iq >= 110)
    return {
      label: "Over gjennomsnittet",
      blurb:
        "Over det typiske nivået — sterk og jevn resonnering på tvers av kategoriene.",
    };
  if (iq >= 90)
    return {
      label: "Gjennomsnittlig",
      blurb:
        "Akkurat rundt sentrum av befolkningen (de fleste skårer 85–115). Et solid og balansert resultat.",
    };
  if (iq >= 80)
    return {
      label: "Under gjennomsnittet",
      blurb:
        "Litt under midtpunktet. Tidspress og noen vanskelige oppgaver med flere regler kan trekke dette ned — prøv igjen i ro og mak.",
    };
  return {
    label: "Lavt",
    blurb:
      "Under det typiske nivået på akkurat denne testen. Husk at én test på tid er et tilfeldig øyeblikksbilde, ikke en dom.",
  };
}

function rarity(percentile: number): string {
  const top = 100 - percentile;
  if (percentile >= 50) return `Topp ${Math.max(1, Math.round(top))} %`;
  return `Rundt ${Math.max(1, Math.round(percentile))}. persentil`;
}

export interface Scale {
  questions: Question[];
  reliability: number;
  min: number;
  max: number;
}

export const FULL_SCALE: Scale = { questions: QUESTIONS, reliability: 0.82, min: 55, max: 145 };

/** The same scale for a shorter test: reliability follows from the length (Spearman–Brown). */
export function shortScale(questions: Question[]): Scale {
  const k = questions.length / QUESTIONS.length;
  const r = FULL_SCALE.reliability;
  return { questions, reliability: (k * r) / (1 + (k - 1) * r), min: 70, max: 130 };
}

export function scoreTest(answers: Answers, scale: Scale = FULL_SCALE): ScoreResult {
  const { questions, reliability } = scale;
  let weightedCorrect = 0;
  let correct = 0;

  const byCat: Record<string, { correct: number; total: number }> = {};
  for (const c of CATEGORIES) byCat[c.key] = { correct: 0, total: 0 };

  for (const q of questions) {
    byCat[q.category].total += 1;
    if (answers[q.id] === q.answer) {
      correct += 1;
      weightedCorrect += q.difficulty;
      byCat[q.category].correct += 1;
    }
  }

  const weightedRatio = weightedCorrect / questions.reduce((sum, q) => sum + q.difficulty, 0);

  // Correct for guessing: every item is 4-option multiple choice, so pure
  // chance earns ~25% of the weight. Strip that floor before mapping.
  const CHANCE = 0.25;
  const corrected = Math.max(0, (weightedRatio - CHANCE) / (1 - CHANCE));

  // Map the chance-corrected performance to a deviation IQ (mean 100, SD 15).
  // Calibrated so a typical timed run (~0.40 corrected) lands near 100.
  const clamp = (n: number) => Math.max(scale.min, Math.min(scale.max, n));
  const iq = clamp(Math.round(100 + 70 * (corrected - 0.4)));

  // Standard error of measurement for a short screening test (reliability ~0.82):
  // SEM = SD * sqrt(1 - r). We report a ±1-SEM "likely range".
  const sem = Math.round(15 * Math.sqrt(1 - reliability)); // ≈ 6 for the full test, 9 for the quick one
  const ciLow = clamp(iq - sem);
  const ciHigh = clamp(iq + sem);

  const percentile = Math.max(
    0.1,
    Math.min(99.9, Number((normalCdf((iq - 100) / 15) * 100).toFixed(1))),
  );

  const categories: CategoryScore[] = CATEGORIES.map((c) => {
    const { correct: cc, total } = byCat[c.key];
    return {
      key: c.key,
      label: c.label,
      color: c.color,
      correct: cc,
      total,
      percent: Math.round((cc / total) * 100),
    };
  });

  return {
    iq,
    percentile,
    correct,
    total: questions.length,
    weightedRatio,
    sem,
    ciLow,
    ciHigh,
    rarity: rarity(percentile),
    band: band(iq),
    categories,
  };
}
