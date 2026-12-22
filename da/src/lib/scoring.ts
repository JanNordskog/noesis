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
      label: "Meget høj",
      blurb:
        "Dette er de øverste ~2 % – grænsen, som mange høj-IQ-foreninger bruger. Exceptionel mønstergenkendelse under tidspres.",
    };
  if (iq >= 120)
    return {
      label: "Klart over gennemsnittet",
      blurb:
        "Klart over gennemsnittet. Du klarede de sværere opgaver med flere regler med god margin.",
    };
  if (iq >= 110)
    return {
      label: "Over gennemsnittet",
      blurb:
        "Over det typiske niveau – stærkt og jævnt ræsonnement på tværs af kategorierne.",
    };
  if (iq >= 90)
    return {
      label: "Gennemsnitlig",
      blurb:
        "Lige omkring midten af befolkningen (de fleste ligger på 85–115). Et solidt og afbalanceret resultat.",
    };
  if (iq >= 80)
    return {
      label: "Under gennemsnittet",
      blurb:
        "Lidt under midten. Tidspres og nogle svære opgaver med flere regler kan trække ned – prøv igen i ro og mag.",
    };
  return {
    label: "Lav",
    blurb:
      "Under det typiske niveau på netop denne test. Husk, at en enkelt test på tid er et tilfældigt øjebliksbillede, ikke en dom.",
  };
}

function rarity(percentile: number): string {
  const top = 100 - percentile;
  if (percentile >= 50) return `Top ${Math.max(1, Math.round(top))} %`;
  return `Omkring ${Math.max(1, Math.round(percentile))}. percentil`;
}

/** The IQ estimate and its standard error for one set of answers. */
type Estimate = (answers: Answers, questions: Question[]) => { iq: number; sem: number };

export interface Scale {
  questions: Question[];
  estimate: Estimate;
}

const share = (answers: Answers, questions: Question[]) => {
  const total = questions.reduce((sum, q) => sum + q.difficulty, 0);
  return questions.reduce((sum, q) => sum + (answers[q.id] === q.answer ? q.difficulty : 0), 0) / total;
};

/** Full test: chance-corrected weighted share, mapped so ~0.40 lands near 100. */
export const FULL_SCALE: Scale = {
  questions: QUESTIONS,
  estimate: (answers, questions) => {
    // Every item has 4 options, so pure guessing earns ~25% of the weight.
    const corrected = Math.max(0, (share(answers, questions) - 0.25) / 0.75);
    const iq = Math.round(100 + 70 * (corrected - 0.4));
    // SEM = SD * sqrt(1 - r), with reliability ~0.82.
    return { iq: clamp(iq), sem: Math.round(15 * Math.sqrt(1 - 0.82)) };
  },
};

/**
 * Quick test: the average ability of people who would answer this way, using a
 * three-parameter item response model. Few questions say little, so the estimate
 * stays closer to 100 than a straight percentage would: 77 to 126.
 * The item difficulties are assumptions. Replace them once the anonymous
 * quick-score counts show how many people get each number right.
 */
const ITEM_DIFFICULTY = { 1: -1, 2: 0, 3: 1 };
const DISCRIMINATION = 1.5;

export const QUICK_SCALE: Omit<Scale, "questions"> = {
  estimate: (answers, questions) => {
    let weight = 0;
    let mean = 0;
    let square = 0;
    for (let step = -40; step <= 40; step++) {
      const ability = step / 10;
      let w = Math.exp((-ability * ability) / 2);
      for (const q of questions) {
        const p = 0.25 + 0.75 / (1 + Math.exp(-DISCRIMINATION * (ability - ITEM_DIFFICULTY[q.difficulty])));
        w *= answers[q.id] === q.answer ? p : 1 - p;
      }
      weight += w;
      mean += w * ability;
      square += w * ability * ability;
    }
    mean /= weight;
    return {
      iq: Math.round(100 + 15 * mean),
      sem: Math.round(15 * Math.sqrt(square / weight - mean * mean)),
    };
  },
};

function clamp(n: number) {
  return Math.max(55, Math.min(145, n));
}

export function scoreTest(answers: Answers, scale: Scale = FULL_SCALE): ScoreResult {
  const { questions } = scale;
  let correct = 0;

  const byCat: Record<string, { correct: number; total: number }> = {};
  for (const c of CATEGORIES) byCat[c.key] = { correct: 0, total: 0 };

  for (const q of questions) {
    byCat[q.category].total += 1;
    if (answers[q.id] === q.answer) {
      correct += 1;
      byCat[q.category].correct += 1;
    }
  }

  const { iq, sem } = scale.estimate(answers, questions);

  // ±1 SEM is shown as the "likely range".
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
    sem,
    ciLow,
    ciHigh,
    rarity: rarity(percentile),
    band: band(iq),
    categories,
  };
}
