import type { GlyphSpec } from "@/components/test/Glyph";
import type { Option, Question } from "./types";

/* The quick test has its own questions, so it gives away nothing in the full test. */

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
    prompt: "Thermometer is to temperature as barometer is to …?",
    options: textOpts(["wind", "altitude", "air pressure", "rainfall"]),
    answer: 2,
    explanation: "A thermometer measures temperature, and a barometer measures air pressure.",
  },
  {
    id: "q2",
    category: "series",
    difficulty: 2,
    prompt: "Which number comes next?  5, 6, 8, 12, 20, …",
    options: textOpts(["28", "32", "36", "40"]),
    answer: 2,
    explanation: "The gap doubles each time: +1, +2, +4, +8, +16. 20 + 16 = 36.",
  },
  {
    id: "q3",
    category: "spatial",
    difficulty: 2,
    prompt: "The arrow turns further each step. What comes next?",
    grid: [arrow(0), arrow(45), arrow(135), arrow(270), null],
    gridCols: 5,
    options: glyphOpts([arrow(0), arrow(90), arrow(315), arrow(45)]),
    answer: 1,
    explanation:
      "The arrow turns 45°, then 90°, then 135°, then 180°. 270° + 180° = 450°, which is the same as 90°.",
  },
  {
    id: "q4",
    category: "verbal",
    difficulty: 2,
    prompt:
      "Drought is to flood as shortage is to …?",
    options: textOpts(["need", "loss", "hunger", "surplus"]),
    answer: 3,
    explanation:
      "Drought and flood are too little and too much water. The opposite of shortage is surplus.",
  },
  {
    id: "q5",
    category: "matrix",
    difficulty: 2,
    prompt: "Which tile completes the grid?",
    grid: [
      poly(3, true), poly(4), poly(5),
      poly(4), poly(5, true), poly(3),
      poly(5), poly(3), null,
    ],
    options: glyphOpts([poly(4), poly(3, true), poly(4, true), poly(5, true)]),
    answer: 2,
    explanation:
      "Each row has one triangle, one square and one pentagon, and one of them is filled. The last row is missing the square and the filled shape.",
  },
  {
    id: "q6",
    category: "series",
    difficulty: 3,
    prompt:
      "Which number comes next?  2, 9, 4, 12, 8, 15, 16, …",
    options: textOpts(["24", "18", "32", "19"]),
    answer: 1,
    explanation:
      "Two series are interleaved: 2, 4, 8, 16 doubles, and 9, 12, 15 goes up by 3. The next number is 15 + 3 = 18.",
  },
  {
    id: "q7",
    category: "spatial",
    difficulty: 3,
    prompt:
      "Two things change at once. What comes next?",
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
      "The arrow turns 135° clockwise each step: 270° + 135° = 405°, which is the same as 45°. The dot moves one corner anticlockwise and ends at bottom right.",
  },
  {
    id: "q8",
    category: "logic",
    difficulty: 3,
    prompt:
      "A coin is in box A, B or C. Box A says “The coin is here”. Box B says “The coin is not here”. Box C says “The coin is not in A”. Only one statement is true. Where is the coin?",
    options: textOpts(["Box A", "Box B", "Box C", "Impossible to say"]),
    answer: 1,
    explanation:
      "In A, both A and B would be true. In C, both B and C would be true. In B, only the statement on C is true, so the coin is in box B.",
  },
  {
    id: "q9",
    category: "matrix",
    difficulty: 3,
    prompt:
      "Which tile completes the grid?",
    grid: [
      arrow(45), arrow(90), arrow(135),
      arrow(90), arrow(135), arrow(225),
      arrow(180), arrow(225), null,
    ],
    options: glyphOpts([arrow(270), arrow(315), arrow(0), arrow(45)]),
    answer: 3,
    explanation:
      "Measured in degrees from the right, the third arrow is the sum of the first two: 45 + 90 = 135 and 90 + 135 = 225. 180 + 225 = 405, which is the same as 45°.",
  },
  {
    id: "q10",
    category: "logic",
    difficulty: 3,
    prompt:
      "All blue crates are round. No round crates are large. Some large crates are heavy. What must be true?",
    options: textOpts(["No blue crates are heavy", "Some blue crates are heavy", "Some heavy crates are not blue", "All heavy crates are large"]),
    answer: 2,
    explanation:
      "The large, heavy crates are not round. All blue crates are round, so these crates cannot be blue.",
  },
];
