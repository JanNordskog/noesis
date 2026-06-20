import type { GlyphSpec, Layer, ThemeColor } from "@/components/test/Glyph";
import type { Option, Question } from "./types";

/* ----------------------------- glyph helpers ----------------------------- */

const dots = (count: number, color: ThemeColor = "ink"): GlyphSpec => [
  { shape: "dots", count, color },
];

const poly = (
  sides: number,
  opts: Partial<Layer> = {},
): GlyphSpec => [{ shape: "poly", sides, size: 0.66, ...opts }];

const arrow = (rotate: number): GlyphSpec => [
  { shape: "arrow", rotate, size: 0.74, color: "violet" },
];

// square outline with a small filled dot in one corner
const corner = (dx: number, dy: number): GlyphSpec => [
  { shape: "square", size: 0.7 },
  { shape: "circle", size: 0.16, fill: true, color: "coral", dx, dy },
];

const TL: [number, number] = [-0.7, -0.7];
const TR: [number, number] = [0.7, -0.7];
const BR: [number, number] = [0.7, 0.7];
const BL: [number, number] = [-0.7, 0.7];

// superimposed pair of shapes
const overlay = (a: Layer, b: Layer): GlyphSpec => [a, b];
const G = {
  circle: (o: Partial<Layer> = {}): Layer => ({ shape: "circle", size: 0.62, ...o }),
  square: (o: Partial<Layer> = {}): Layer => ({ shape: "square", size: 0.6, ...o }),
  triangle: (o: Partial<Layer> = {}): Layer => ({ shape: "triangle", size: 0.7, ...o }),
  diamond: (o: Partial<Layer> = {}): Layer => ({ shape: "diamond", size: 0.66, ...o }),
};

const glyphOpts = (specs: GlyphSpec[]): Option[] =>
  specs.map((spec) => ({ kind: "glyph", spec }));

const textOpts = (labels: string[]): Option[] =>
  labels.map((label) => ({ kind: "text", label }));

/* ------------------------------ the bank ------------------------------ */

export const QUESTIONS: Question[] = [
  /* ---------- Abstract / matrix (6) ---------- */
  {
    id: "m1",
    category: "matrix",
    difficulty: 1,
    prompt: "Which tile completes the grid?",
    grid: [
      dots(1), dots(2), dots(3),
      dots(2), dots(3), dots(4),
      dots(3), dots(4), null,
    ],
    options: glyphOpts([dots(3), dots(4), dots(5), dots(6)]),
    answer: 2,
    explanation:
      "The number of dots increases by one moving right and by one moving down, so the missing tile has 3 + 2 = 5 dots.",
  },
  {
    id: "m2",
    category: "matrix",
    difficulty: 1,
    prompt: "Which tile completes the grid?",
    grid: [
      poly(3), poly(4), poly(5),
      poly(3), poly(4), poly(5),
      poly(3), poly(4), null,
    ],
    options: glyphOpts([poly(4), poly(5), poly(6), poly(3)]),
    answer: 1,
    explanation:
      "Each column adds a side: triangle (3), square (4), pentagon (5). The missing tile is a pentagon.",
  },
  {
    id: "m3",
    category: "matrix",
    difficulty: 2,
    prompt: "Which tile completes the grid?",
    grid: [
      arrow(0), arrow(45), arrow(90),
      arrow(135), arrow(180), arrow(225),
      arrow(270), arrow(315), null,
    ],
    options: glyphOpts([arrow(0), arrow(45), arrow(180), arrow(270)]),
    answer: 0,
    explanation:
      "Reading left-to-right, top-to-bottom, the arrow rotates 45° clockwise each step. After 315° the next is 360° — pointing right again.",
  },
  {
    id: "m4",
    category: "matrix",
    difficulty: 2,
    prompt: "Which tile completes the grid?",
    grid: [
      corner(...TL), corner(...TR), corner(...BR),
      corner(...BL), corner(...TL), corner(...TR),
      corner(...BR), corner(...BL), null,
    ],
    options: glyphOpts([
      corner(...TL),
      corner(...TR),
      corner(...BR),
      corner(...BL),
    ]),
    answer: 0,
    explanation:
      "The dot moves one corner clockwise each step (TL → TR → BR → BL → …). After bottom-left it returns to the top-left corner.",
  },
  {
    id: "m5",
    category: "matrix",
    difficulty: 3,
    prompt: "Which tile completes the grid?",
    grid: [
      poly(3, { color: "violet" }), poly(3, { color: "coral" }), poly(3, { color: "mint", fill: true }),
      poly(4, { color: "violet" }), poly(4, { color: "coral" }), poly(4, { color: "mint", fill: true }),
      poly(5, { color: "violet" }), poly(5, { color: "coral" }), null,
    ],
    options: glyphOpts([
      poly(5, { color: "mint", fill: true }),
      poly(5, { color: "mint" }),
      poly(5, { color: "coral", fill: true }),
      poly(6, { color: "mint", fill: true }),
    ]),
    answer: 0,
    explanation:
      "Three rules run at once: sides increase by row (3→4→5), colour changes by column (violet, coral, mint), and only the third column is filled. The answer is a filled mint pentagon.",
  },
  {
    id: "m6",
    category: "matrix",
    difficulty: 3,
    prompt: "Which tile completes the grid?",
    grid: [
      overlay(G.circle(), { shape: "none" }), overlay(G.square(), { shape: "none" }), overlay(G.circle(), G.square()),
      overlay(G.triangle(), { shape: "none" }), overlay(G.diamond(), { shape: "none" }), overlay(G.triangle(), G.diamond()),
      overlay(G.circle(), { shape: "none" }), overlay(G.triangle(), { shape: "none" }), null,
    ],
    options: glyphOpts([
      overlay(G.circle(), G.triangle()),
      overlay(G.circle(), G.square()),
      [G.triangle()],
      overlay(G.circle({ fill: true }), G.triangle()),
    ]),
    answer: 0,
    explanation:
      "In each row the third tile is the first two shapes superimposed. Circle + triangle gives the missing tile.",
  },

  /* ---------- Number series (8) ---------- */
  {
    id: "s1",
    category: "series",
    difficulty: 1,
    prompt: "What number comes next?  2, 4, 8, 16, …",
    options: textOpts(["20", "24", "32", "30"]),
    answer: 2,
    explanation: "Each term doubles: 16 × 2 = 32.",
  },
  {
    id: "s2",
    category: "series",
    difficulty: 1,
    prompt: "What number comes next?  3, 6, 9, 12, …",
    options: textOpts(["13", "14", "15", "18"]),
    answer: 2,
    explanation: "Add 3 each time: 12 + 3 = 15.",
  },
  {
    id: "s3",
    category: "series",
    difficulty: 2,
    prompt: "What number comes next?  1, 1, 2, 3, 5, 8, …",
    options: textOpts(["11", "12", "13", "15"]),
    answer: 2,
    explanation: "Fibonacci — each term is the sum of the previous two: 5 + 8 = 13.",
  },
  {
    id: "s4",
    category: "series",
    difficulty: 2,
    prompt: "What number comes next?  2, 3, 5, 9, 17, …",
    options: textOpts(["25", "33", "31", "34"]),
    answer: 1,
    explanation: "Each term is double the previous minus one: 17 × 2 − 1 = 33.",
  },
  {
    id: "s5",
    category: "series",
    difficulty: 2,
    prompt: "What number comes next?  1, 4, 9, 16, 25, …",
    options: textOpts(["30", "36", "35", "49"]),
    answer: 1,
    explanation: "Perfect squares (1², 2², 3², …). Next is 6² = 36.",
  },
  {
    id: "s6",
    category: "series",
    difficulty: 2,
    prompt: "What number comes next?  81, 27, 9, 3, …",
    options: textOpts(["0", "1", "2", "1.5"]),
    answer: 1,
    explanation: "Divide by 3 each step: 3 ÷ 3 = 1.",
  },
  {
    id: "s7",
    category: "series",
    difficulty: 3,
    prompt: "What number comes next?  2, 6, 12, 20, 30, …",
    options: textOpts(["40", "42", "36", "44"]),
    answer: 1,
    explanation: "Products of consecutive integers (1·2, 2·3, 3·4, 4·5, 5·6). Next is 6·7 = 42.",
  },
  {
    id: "s8",
    category: "series",
    difficulty: 3,
    prompt: "What number comes next?  7, 10, 16, 28, …",
    options: textOpts(["46", "52", "40", "56"]),
    answer: 1,
    explanation: "The amount added doubles each time (+3, +6, +12, +24): 28 + 24 = 52.",
  },

  /* ---------- Verbal (7) ---------- */
  {
    id: "v1",
    category: "verbal",
    difficulty: 1,
    prompt: "Bird is to nest as bee is to …?",
    options: textOpts(["honey", "hive", "flower", "web"]),
    answer: 1,
    explanation: "A nest is where a bird lives; a hive is where a bee lives.",
  },
  {
    id: "v2",
    category: "verbal",
    difficulty: 1,
    prompt: "Hot is to cold as up is to …?",
    options: textOpts(["high", "down", "top", "over"]),
    answer: 1,
    explanation: "The relationship is opposites. The opposite of 'up' is 'down'.",
  },
  {
    id: "v3",
    category: "verbal",
    difficulty: 2,
    prompt: "Author is to book as composer is to …?",
    options: textOpts(["piano", "orchestra", "symphony", "concert"]),
    answer: 2,
    explanation: "An author creates a book; a composer creates a symphony.",
  },
  {
    id: "v4",
    category: "verbal",
    difficulty: 2,
    prompt: "Which word does NOT belong?",
    options: textOpts(["rose", "tulip", "oak", "daisy"]),
    answer: 2,
    explanation: "Rose, tulip and daisy are flowers; an oak is a tree.",
  },
  {
    id: "v5",
    category: "verbal",
    difficulty: 3,
    prompt: "Frugal is to lavish as timid is to …?",
    options: textOpts(["shy", "bold", "quiet", "weak"]),
    answer: 1,
    explanation: "Frugal and lavish are opposites; the opposite of timid is bold.",
  },
  {
    id: "v6",
    category: "verbal",
    difficulty: 2,
    prompt: "Which word is most nearly OPPOSITE to 'benevolent'?",
    options: textOpts(["generous", "cruel", "gentle", "honest"]),
    answer: 1,
    explanation: "Benevolent means kind and well-meaning; its opposite is cruel.",
  },
  {
    id: "v7",
    category: "verbal",
    difficulty: 3,
    prompt: "Stanza is to poem as act is to …?",
    options: textOpts(["play", "scene", "actor", "stage"]),
    answer: 0,
    explanation: "A stanza is a major division of a poem; an act is a major division of a play.",
  },

  /* ---------- Logic (6) ---------- */
  {
    id: "l1",
    category: "logic",
    difficulty: 1,
    prompt:
      "All cats are mammals. Fluffy is a cat. Therefore Fluffy is a …?",
    options: textOpts(["reptile", "mammal", "bird", "fish"]),
    answer: 1,
    explanation: "If all cats are mammals and Fluffy is a cat, Fluffy must be a mammal.",
  },
  {
    id: "l2",
    category: "logic",
    difficulty: 2,
    prompt:
      "All roses are flowers. All flowers need water. Which must be true?",
    options: textOpts([
      "All flowers are roses",
      "All roses need water",
      "Some roses do not need water",
      "Only roses need water",
    ]),
    answer: 1,
    explanation:
      "Roses are flowers, and all flowers need water, so all roses need water.",
  },
  {
    id: "l3",
    category: "logic",
    difficulty: 2,
    prompt: "Tom is taller than Sam. Sam is taller than Bob. Who is shortest?",
    options: textOpts(["Tom", "Sam", "Bob", "Cannot tell"]),
    answer: 2,
    explanation: "Tom > Sam > Bob, so Bob is the shortest.",
  },
  {
    id: "l4",
    category: "logic",
    difficulty: 3,
    prompt:
      "If it rains, the match is cancelled. The match was NOT cancelled. Therefore …?",
    options: textOpts([
      "It rained",
      "It did not rain",
      "The match was postponed",
      "Cannot tell",
    ]),
    answer: 1,
    explanation:
      "If rain forces cancellation and there was no cancellation, then it cannot have rained (modus tollens).",
  },
  {
    id: "l5",
    category: "logic",
    difficulty: 3,
    prompt:
      "Some artists are dreamers. All dreamers are optimists. Which must be true?",
    options: textOpts([
      "All artists are optimists",
      "Some artists are optimists",
      "No artists are optimists",
      "All optimists are artists",
    ]),
    answer: 1,
    explanation:
      "The artists who are dreamers must be optimists, so at least some artists are optimists.",
  },
  {
    id: "l6",
    category: "logic",
    difficulty: 2,
    prompt: "No reptiles have fur. All snakes are reptiles. Therefore …?",
    options: textOpts([
      "Some snakes have fur",
      "No snakes have fur",
      "All snakes have fur",
      "Cannot tell",
    ]),
    answer: 1,
    explanation:
      "Snakes are reptiles and no reptile has fur, so no snake has fur.",
  },

  /* ---------- Spatial (3) ---------- */
  {
    id: "p1",
    category: "spatial",
    difficulty: 1,
    prompt: "The arrow rotates the same way each step. What comes next?",
    grid: [arrow(0), arrow(45), arrow(90), arrow(135), null],
    gridCols: 5,
    options: glyphOpts([arrow(180), arrow(225), arrow(90), arrow(0)]),
    answer: 0,
    explanation: "The arrow turns 45° clockwise each step: 135° + 45° = 180°.",
  },
  {
    id: "p2",
    category: "spatial",
    difficulty: 2,
    prompt: "Each shape gains one side. What comes next?",
    grid: [poly(3), poly(4), poly(5), poly(6), null],
    gridCols: 5,
    options: glyphOpts([poly(7), poly(8), poly(6), poly(7, { fill: true })]),
    answer: 0,
    explanation: "Sides increase by one (3, 4, 5, 6). The next shape has 7 sides.",
  },
  {
    id: "p3",
    category: "spatial",
    difficulty: 3,
    prompt: "Two things change each step. What comes next?",
    grid: [
      [{ shape: "dots", count: 1 }, { shape: "arrow", rotate: 0, size: 0.78, color: "violet" }],
      [{ shape: "dots", count: 2 }, { shape: "arrow", rotate: 90, size: 0.78, color: "violet" }],
      [{ shape: "dots", count: 3 }, { shape: "arrow", rotate: 180, size: 0.78, color: "violet" }],
      null,
    ],
    gridCols: 4,
    options: glyphOpts([
      [{ shape: "dots", count: 4 }, { shape: "arrow", rotate: 270, size: 0.78, color: "violet" }],
      [{ shape: "dots", count: 4 }, { shape: "arrow", rotate: 180, size: 0.78, color: "violet" }],
      [{ shape: "dots", count: 3 }, { shape: "arrow", rotate: 270, size: 0.78, color: "violet" }],
      [{ shape: "dots", count: 5 }, { shape: "arrow", rotate: 270, size: 0.78, color: "violet" }],
    ]),
    answer: 0,
    explanation:
      "Two rules run together: the dot count rises by one (1, 2, 3 → 4) and the arrow turns 90° clockwise (0°, 90°, 180° → 270°).",
  },
];

export const TOTAL_WEIGHT = QUESTIONS.reduce((s, q) => s + q.difficulty, 0);
