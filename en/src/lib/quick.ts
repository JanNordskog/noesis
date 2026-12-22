import type { GlyphSpec } from "@/components/test/Glyph";
import type { Option, Question } from "./types";

/* The quick test has its own questions, so it gives away nothing in the full test. */

const poly = (sides: number, fill = false): GlyphSpec => [
  { shape: "poly", sides, size: 0.66, fill },
];
const arrow = (rotate: number): GlyphSpec => [
  { shape: "arrow", rotate, size: 0.74, color: "violet" },
];
const corner = (dx: number, dy: number): GlyphSpec => [
  { shape: "square", size: 0.7 },
  { shape: "circle", size: 0.16, fill: true, color: "coral", dx, dy },
];
const TL = corner(-0.7, -0.7);
const TR = corner(0.7, -0.7);
const BR = corner(0.7, 0.7);
const BL = corner(-0.7, 0.7);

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
    prompt: "Glove is to hand as sock is to …?",
    options: textOpts(["shoe", "foot", "wool", "leg"]),
    answer: 1,
    explanation: "A glove goes on a hand, and a sock goes on a foot.",
  },
  {
    id: "q2",
    category: "spatial",
    difficulty: 1,
    prompt: "The dot moves around the corners. What comes next?",
    grid: [TR, TL, BL, null],
    gridCols: 4,
    options: glyphOpts([TL, TR, BL, BR]),
    answer: 3,
    explanation:
      "The dot moves one corner anticlockwise each step. After bottom left comes bottom right.",
  },
  {
    id: "q3",
    category: "series",
    difficulty: 2,
    prompt: "Which number comes next?  4, 7, 12, 19, 28, …",
    options: textOpts(["37", "38", "39", "41"]),
    answer: 2,
    explanation: "The gaps are rising odd numbers: +3, +5, +7, +9, +11. 28 + 11 = 39.",
  },
  {
    id: "q4",
    category: "matrix",
    difficulty: 2,
    prompt: "Which tile completes the grid?",
    grid: [
      arrow(0), arrow(45), arrow(90),
      arrow(90), arrow(135), arrow(180),
      arrow(180), arrow(225), null,
    ],
    options: glyphOpts([arrow(315), arrow(270), arrow(180), arrow(0)]),
    answer: 1,
    explanation:
      "The arrow turns 45° along each row and 90° down each column. 225° + 45° = 270°.",
  },
  {
    id: "q5",
    category: "logic",
    difficulty: 2,
    prompt:
      "Tom is older than Sarah. Sarah is older than Ben. Kate is younger than Ben. Who is second youngest?",
    options: textOpts(["Sarah", "Kate", "Tom", "Ben"]),
    answer: 3,
    explanation: "From oldest to youngest: Tom, Sarah, Ben, Kate. Second youngest is Ben.",
  },
  {
    id: "q6",
    category: "verbal",
    difficulty: 2,
    prompt: "Which word does NOT belong?",
    options: textOpts(["violin", "cello", "trumpet", "guitar"]),
    answer: 2,
    explanation:
      "Violin, cello and guitar are string instruments. A trumpet is a wind instrument.",
  },
  {
    id: "q7",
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
    id: "q8",
    category: "series",
    difficulty: 3,
    prompt: "Which number comes next?  5, 6, 8, 12, 20, …",
    options: textOpts(["28", "32", "36", "40"]),
    answer: 2,
    explanation: "The gap doubles each time: +1, +2, +4, +8, +16. 20 + 16 = 36.",
  },
  {
    id: "q9",
    category: "matrix",
    difficulty: 3,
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
    id: "q10",
    category: "logic",
    difficulty: 3,
    prompt:
      "A coin is in box A, B or C. Box A says “The coin is here”. Box B says “The coin is not here”. Box C says “The coin is not in A”. Only one statement is true. Where is the coin?",
    options: textOpts(["Box A", "Box B", "Box C", "Impossible to say"]),
    answer: 1,
    explanation:
      "In A, both A and B would be true. In C, both B and C would be true. In B, only the statement on C is true, so the coin is in box B.",
  },
];
