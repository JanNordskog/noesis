import { CATEGORIES } from "./categories";
import { QUESTIONS, TOTAL_WEIGHT } from "./questions";
import type { Category } from "./types";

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

/** Standard normal CDF (Abramowitz & Stegun 7.1.26). */
function normalCdf(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989422804014327 * Math.exp(-(z * z) / 2);
  const p =
    d *
    t *
    (0.319381530 +
      t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z >= 0 ? 1 - p : p;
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

export function scoreTest(answers: Answers): ScoreResult {
  let weightedCorrect = 0;
  let correct = 0;

  const byCat: Record<string, { correct: number; total: number }> = {};
  for (const c of CATEGORIES) byCat[c.key] = { correct: 0, total: 0 };

  for (const q of QUESTIONS) {
    byCat[q.category].total += 1;
    if (answers[q.id] === q.answer) {
      correct += 1;
      weightedCorrect += q.difficulty;
      byCat[q.category].correct += 1;
    }
  }

  const weightedRatio = weightedCorrect / TOTAL_WEIGHT;

  // Correct for guessing: every item is 4-option multiple choice, so pure
  // chance earns ~25% of the weight. Strip that floor before mapping.
  const CHANCE = 0.25;
  const corrected = Math.max(0, (weightedRatio - CHANCE) / (1 - CHANCE));

  // Map the chance-corrected performance to a deviation IQ (mean 100, SD 15).
  // Calibrated so a typical timed run (~0.40 corrected) lands near 100.
  const clamp = (n: number) => Math.max(55, Math.min(145, n));
  const iq = clamp(Math.round(100 + 70 * (corrected - 0.4)));

  // Standard error of measurement for a short screening test (reliability ~0.82):
  // SEM = SD * sqrt(1 - r). We report a ±1-SEM "likely range".
  const sem = Math.round(15 * Math.sqrt(1 - 0.82)); // ≈ 6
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
    total: QUESTIONS.length,
    weightedRatio,
    sem,
    ciLow,
    ciHigh,
    rarity: rarity(percentile),
    band: band(iq),
    categories,
  };
}
