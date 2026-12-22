import type { GlyphSpec } from "@/components/test/Glyph";
import type { Option, Question } from "./types";

/* Hurtigtesten har egne oppgaver, slik at den ikke røper svar på den fulle testen. */

const poly = (sides: number, fill = false): GlyphSpec => [
  { shape: "poly", sides, size: 0.66, fill },
];
const arrow = (rotate: number): GlyphSpec => [
  { shape: "arrow", rotate, size: 0.74, color: "violet" },
];
const turning = (rotate: number, dx: number, dy: number): GlyphSpec => [
  { shape: "square", size: 0.7 },
  { shape: "arrow", rotate, size: 0.36, color: "violet" },
  { shape: "circle", size: 0.16, fill: true, color: "coral", dx, dy },
];

const glyphOpts = (specs: GlyphSpec[]): Option[] =>
  specs.map((spec) => ({ kind: "glyph", spec }));
const textOpts = (labels: string[]): Option[] =>
  labels.map((label) => ({ kind: "text", label }));

export const QUICK_MINUTES = 7;

export const QUICK_QUESTIONS: Question[] = [
  {
    id: "q1",
    category: "verbal",
    difficulty: 1,
    prompt: "Termometer er til temperatur som barometer er til …?",
    options: textOpts(["vind", "højde", "lufttryk", "nedbør"]),
    answer: 2,
    explanation: "Et termometer måler temperatur, og et barometer måler lufttryk.",
  },
  {
    id: "q2",
    category: "series",
    difficulty: 2,
    prompt: "Hvilket tal kommer som det næste? 5, 6, 8, 12, 20, …",
    options: textOpts(["28", "32", "36", "40"]),
    answer: 2,
    explanation: "Forskellen fordobles hver gang: +1, +2, +4, +8, +16. 20 + 16 = 36.",
  },
  {
    id: "q3",
    category: "spatial",
    difficulty: 2,
    prompt: "Pilen drejer mere for hvert trin. Hvad kommer som det næste?",
    grid: [arrow(0), arrow(45), arrow(135), arrow(270), null],
    gridCols: 5,
    options: glyphOpts([arrow(0), arrow(90), arrow(315), arrow(45)]),
    answer: 1,
    explanation:
      "Pilen drejer 45°, så 90°, så 135°, så 180°. 270° + 180° = 450°, som er det samme som 90°.",
  },
  {
    id: "q4",
    category: "verbal",
    difficulty: 2,
    prompt:
      "Tørke er til oversvømmelse som mangel er til …?",
    options: textOpts(["behov", "tab", "sult", "overflod"]),
    answer: 3,
    explanation:
      "Tørke og oversvømmelse er for lidt og for meget vand. Det modsatte af mangel er overflod.",
  },
  {
    id: "q5",
    category: "matrix",
    difficulty: 2,
    prompt: "Hvilken brik fuldender gitteret?",
    grid: [
      poly(3, true), poly(4), poly(5),
      poly(4), poly(5, true), poly(3),
      poly(5), poly(3), null,
    ],
    options: glyphOpts([poly(4), poly(3, true), poly(4, true), poly(5, true)]),
    answer: 2,
    explanation:
      "Hver række har én trekant, én firkant og én femkant, og én af dem er udfyldt. Den sidste række mangler firkanten og den udfyldte figur.",
  },
  {
    id: "q6",
    category: "series",
    difficulty: 3,
    prompt:
      "Hvilket tal kommer som det næste? 2, 9, 4, 12, 8, 15, 16, …",
    options: textOpts(["24", "18", "32", "19"]),
    answer: 1,
    explanation:
      "To rækker er flettet sammen: 2, 4, 8, 16 fordobles, og 9, 12, 15 øges med 3. Det næste tal er 15 + 3 = 18.",
  },
  {
    id: "q7",
    category: "spatial",
    difficulty: 3,
    prompt:
      "To ting ændrer sig på samme tid. Hvad kommer som det næste?",
    grid: [
      turning(0, 0.7, -0.7),
      turning(135, -0.7, -0.7),
      turning(270, -0.7, 0.7),
      null,
    ],
    gridCols: 4,
    options: glyphOpts([
      turning(45, 0.7, 0.7),
      turning(0, 0.7, 0.7),
      turning(45, 0.7, -0.7),
      turning(315, 0.7, 0.7),
    ]),
    answer: 0,
    explanation:
      "Pilen drejer 135° med uret for hvert trin: 270° + 135° = 405°, som er det samme som 45°. Prikken går ét hjørne mod uret og ender nederst til højre.",
  },
  {
    id: "q8",
    category: "logic",
    difficulty: 3,
    prompt:
      "En mønt ligger i skrin A, B eller C. På A står »Mønten er her«. På B står »Mønten er ikke her«. På C står »Mønten er ikke i A«. Kun ét af udsagnene er sandt. Hvor er mønten?",
    options: textOpts(["Skrin A", "Skrin B", "Skrin C", "Umuligt at sige"]),
    answer: 1,
    explanation:
      "I A ville både A og B være sande. I C ville både B og C være sande. I B er kun udsagnet på C sandt, så mønten er i skrin B.",
  },
  {
    id: "q9",
    category: "matrix",
    difficulty: 3,
    prompt:
      "Hvilken brik fuldender gitteret?",
    grid: [
      arrow(45), arrow(90), arrow(135),
      arrow(90), arrow(135), arrow(225),
      arrow(180), arrow(225), null,
    ],
    options: glyphOpts([arrow(270), arrow(315), arrow(0), arrow(45)]),
    answer: 3,
    explanation:
      "Regnet i grader fra højre er den tredje pil summen af de to første: 45 + 90 = 135 og 90 + 135 = 225. 180 + 225 = 405, som er det samme som 45°.",
  },
  {
    id: "q10",
    category: "logic",
    difficulty: 3,
    prompt:
      "Alle blå kasser er runde. Ingen runde kasser er store. Nogle store kasser er tunge. Hvad må være sandt?",
    options: textOpts(["Ingen blå kasser er tunge", "Nogle blå kasser er tunge", "Nogle tunge kasser er ikke blå", "Alle tunge kasser er store"]),
    answer: 2,
    explanation:
      "De store, tunge kasser er ikke runde. Alle blå kasser er runde, så disse kasser kan ikke være blå.",
  },
];
