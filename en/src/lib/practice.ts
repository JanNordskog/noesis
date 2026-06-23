import type { GlyphSpec, Layer, ThemeColor } from "@/components/test/Glyph";
import type { Category, Option, Question } from "./types";

/* Practice items are SEPARATE from the real test so practising never leaks
   the test answers. Same shapes/rules, different questions. */

/* ----------------------------- glyph helpers ----------------------------- */
const dots = (count: number, color: ThemeColor = "ink"): GlyphSpec => [
  { shape: "dots", count, color },
];
const poly = (sides: number, opts: Partial<Layer> = {}): GlyphSpec => [
  { shape: "poly", sides, size: 0.66, ...opts },
];
const circle = (size: number, opts: Partial<Layer> = {}): GlyphSpec => [
  { shape: "circle", size, ...opts },
];
const arrow = (rotate: number): GlyphSpec => [
  { shape: "arrow", rotate, size: 0.74, color: "violet" },
];
const corner = (dx: number, dy: number): GlyphSpec => [
  { shape: "square", size: 0.7 },
  { shape: "circle", size: 0.16, fill: true, color: "coral", dx, dy },
];
const TL: [number, number] = [-0.7, -0.7];
const TR: [number, number] = [0.7, -0.7];
const BR: [number, number] = [0.7, 0.7];
const BL: [number, number] = [-0.7, 0.7];

const glyphOpts = (specs: GlyphSpec[]): Option[] =>
  specs.map((spec) => ({ kind: "glyph", spec }));
const textOpts = (labels: string[]): Option[] =>
  labels.map((label) => ({ kind: "text", label }));

/* ------------------------------ strategies ------------------------------ */
export interface Strategy {
  category: Category;
  intro: string;
  tips: string[];
}

export const STRATEGIES: Record<Category, Strategy> = {
  matrix: {
    category: "matrix",
    intro:
      "Scan one attribute at a time — shape, count, size, rotation, colour, position. Work out what changes across each row, then down each column, then predict the missing cell.",
    tips: [
      "Read rows left-to-right first, then columns top-to-bottom.",
      "Isolate a single feature (e.g. only colour) and ignore everything else for a moment.",
      "Hard grids run two or three rules at once — track each rule separately.",
    ],
  },
  series: {
    category: "series",
    intro:
      "Look at the gaps between the numbers. Is it a constant step, a multiplication, are the gaps themselves growing, or is it a famous sequence (squares, doubling, Fibonacci, factorials)?",
    tips: [
      "Write the difference between each pair of terms — it usually reveals the rule.",
      "If the numbers grow fast, test ratios (÷) instead of differences.",
      "Memorise the classics: squares 1·4·9·16, doubling, Fibonacci, factorials.",
    ],
  },
  verbal: {
    category: "verbal",
    intro:
      "Name the exact relationship in the first pair — part-to-whole, opposite, maker-to-thing, worker-to-place — then apply that same relationship to the second pair.",
    tips: [
      "Say the link out loud as a sentence: 'A nest is where a bird lives.'",
      "For odd-one-out, find the single category the other three share.",
      "Watch for near-misses in the options — pick the closest, most precise fit.",
    ],
  },
  logic: {
    category: "logic",
    intro:
      "Treat every premise as strictly true and accept only a conclusion that MUST follow. Pay close attention to 'all', 'some' and 'no' — and never add outside knowledge.",
    tips: [
      "'Some' never means 'all', and 'all' is not reversible.",
      "Chain rules: if A→B and B→C, then A→C.",
      "Modus tollens: if P→Q and Q is false, then P must be false.",
    ],
  },
  spatial: {
    category: "spatial",
    intro:
      "Picture the figure moving — rotate it in equal steps, or follow a single point as it travels around the shape. Fix the step size and the direction before you choose.",
    tips: [
      "Decide the rotation step (45°, 90°…) and direction (clockwise or not) first.",
      "For odd-one-out, mentally rotate each option to see which one can't match.",
      "Count corners or sides to catch shape-changing rules.",
    ],
  },
};

/* ------------------------------ practice bank ------------------------------ */
export const PRACTICE_QUESTIONS: Question[] = [
  /* ---- matrix (5) ---- */
  {
    id: "pm1",
    category: "matrix",
    difficulty: 1,
    prompt: "Which tile completes the grid?",
    grid: [
      circle(0.35), circle(0.55), circle(0.78),
      circle(0.35), circle(0.55), circle(0.78),
      circle(0.35), circle(0.55), null,
    ],
    options: glyphOpts([
      circle(0.78),
      circle(0.55),
      circle(0.78, { fill: true }),
      poly(4, { size: 0.78 }),
    ]),
    answer: 0,
    explanation:
      "Only one thing changes here: the circle grows larger left-to-right. The missing tile is the largest circle.",
  },
  {
    id: "pm2",
    category: "matrix",
    difficulty: 1,
    prompt: "Which tile completes the grid?",
    grid: [
      circle(0.6, { color: "violet" }), circle(0.6, { color: "coral" }), circle(0.6, { color: "mint" }),
      circle(0.6, { color: "violet" }), circle(0.6, { color: "coral" }), circle(0.6, { color: "mint" }),
      circle(0.6, { color: "violet" }), circle(0.6, { color: "coral" }), null,
    ],
    options: glyphOpts([
      circle(0.6, { color: "mint" }),
      circle(0.6, { color: "violet" }),
      circle(0.6, { color: "gold" }),
      circle(0.6, { color: "mint", fill: true }),
    ]),
    answer: 0,
    explanation:
      "The colour cycles by column: violet, coral, mint. The missing tile is a mint circle.",
  },
  {
    id: "pm3",
    category: "matrix",
    difficulty: 2,
    prompt: "Which tile completes the grid?",
    grid: [
      arrow(0), arrow(90), arrow(180),
      arrow(270), arrow(0), arrow(90),
      arrow(180), arrow(270), null,
    ],
    options: glyphOpts([arrow(0), arrow(90), arrow(180), arrow(270)]),
    answer: 0,
    explanation:
      "Reading in order, the arrow turns 90° clockwise each step. After 270° it returns to 0° (pointing right).",
  },
  {
    id: "pm4",
    category: "matrix",
    difficulty: 2,
    prompt: "Which tile completes the grid?",
    grid: [
      poly(3), poly(3), poly(3),
      poly(4), poly(4), poly(4),
      poly(5), poly(5), null,
    ],
    options: glyphOpts([poly(5), poly(4), poly(6), poly(3)]),
    answer: 0,
    explanation:
      "This time the rule runs down the columns: each row adds a side (3 → 4 → 5). The missing tile is a pentagon.",
  },
  {
    id: "pm5",
    category: "matrix",
    difficulty: 3,
    prompt: "Which tile completes the grid?",
    grid: [
      poly(3), poly(4), poly(5),
      poly(3, { fill: true }), poly(4, { fill: true }), poly(5, { fill: true }),
      poly(3), poly(4), null,
    ],
    options: glyphOpts([
      poly(5),
      poly(5, { fill: true }),
      poly(6),
      poly(4),
    ]),
    answer: 0,
    explanation:
      "Two rules at once: sides increase across each row (3, 4, 5) and only the middle row is filled. The answer is an outlined pentagon.",
  },

  /* ---- series (5) ---- */
  {
    id: "ps1",
    category: "series",
    difficulty: 1,
    prompt: "What comes next?  5, 10, 15, 20, …",
    options: textOpts(["22", "24", "25", "30"]),
    answer: 2,
    explanation: "Add 5 each time: 20 + 5 = 25.",
  },
  {
    id: "ps2",
    category: "series",
    difficulty: 2,
    prompt: "What comes next?  1, 2, 4, 7, 11, …",
    options: textOpts(["14", "15", "16", "18"]),
    answer: 2,
    explanation: "The gap grows by one each time (+1, +2, +3, +4, +5): 11 + 5 = 16.",
  },
  {
    id: "ps3",
    category: "series",
    difficulty: 2,
    prompt: "What comes next?  3, 9, 27, 81, …",
    options: textOpts(["108", "162", "243", "324"]),
    answer: 2,
    explanation: "Multiply by 3 each step: 81 × 3 = 243.",
  },
  {
    id: "ps4",
    category: "series",
    difficulty: 3,
    prompt: "What comes next?  1, 2, 6, 24, 120, …",
    options: textOpts(["240", "600", "720", "840"]),
    answer: 2,
    explanation: "Multiply by 2, then 3, then 4, then 5, then 6 (factorials): 120 × 6 = 720.",
  },
  {
    id: "ps5",
    category: "series",
    difficulty: 2,
    prompt: "What letter comes next?  B, D, G, K, …",
    options: textOpts(["N", "O", "P", "Q"]),
    answer: 2,
    explanation:
      "The gap grows by one each time (+2, +3, +4, +5): B→D→G→K→P. The answer is P.",
  },

  /* ---- verbal (5) ---- */
  {
    id: "pv1",
    category: "verbal",
    difficulty: 1,
    prompt: "Puppy is to dog as kitten is to …?",
    options: textOpts(["mouse", "cat", "pet", "kitten"]),
    answer: 1,
    explanation: "A puppy is a young dog; a kitten is a young cat.",
  },
  {
    id: "pv2",
    category: "verbal",
    difficulty: 1,
    prompt: "Day is to night as summer is to …?",
    options: textOpts(["spring", "warm", "winter", "season"]),
    answer: 2,
    explanation: "The relationship is opposites; the opposite of summer is winter.",
  },
  {
    id: "pv3",
    category: "verbal",
    difficulty: 2,
    prompt: "Doctor is to hospital as teacher is to …?",
    options: textOpts(["student", "school", "book", "lesson"]),
    answer: 1,
    explanation: "A doctor works in a hospital; a teacher works in a school.",
  },
  {
    id: "pv4",
    category: "verbal",
    difficulty: 2,
    prompt: "Which word does NOT belong?",
    options: textOpts(["apple", "banana", "carrot", "grape"]),
    answer: 2,
    explanation: "Apple, banana and grape are fruits; a carrot is a vegetable.",
  },
  {
    id: "pv5",
    category: "verbal",
    difficulty: 3,
    prompt: "Which word is closest in meaning to 'enormous'?",
    options: textOpts(["tiny", "huge", "narrow", "brief"]),
    answer: 1,
    explanation: "'Enormous' means extremely large — the closest match is 'huge'.",
  },

  /* ---- logic (5) ---- */
  {
    id: "pl1",
    category: "logic",
    difficulty: 1,
    prompt: "All birds have feathers. A robin is a bird. So a robin has …?",
    options: textOpts(["scales", "feathers", "fur", "fins"]),
    answer: 1,
    explanation: "If all birds have feathers and a robin is a bird, a robin has feathers.",
  },
  {
    id: "pl2",
    category: "logic",
    difficulty: 2,
    prompt: "Anna sits left of Ben. Ben sits left of Cara. Who is on the far right?",
    options: textOpts(["Anna", "Ben", "Cara", "Cannot tell"]),
    answer: 2,
    explanation: "The order left-to-right is Anna, Ben, Cara — so Cara is on the far right.",
  },
  {
    id: "pl3",
    category: "logic",
    difficulty: 2,
    prompt: "If the alarm rings, everyone leaves. Nobody left. Therefore …?",
    options: textOpts([
      "The alarm rang",
      "The alarm did not ring",
      "Everyone left",
      "Cannot tell",
    ]),
    answer: 1,
    explanation:
      "If ringing forces everyone to leave and nobody left, the alarm cannot have rung (modus tollens).",
  },
  {
    id: "pl4",
    category: "logic",
    difficulty: 2,
    prompt: "Some cars are red. All red things are visible. Which must be true?",
    options: textOpts([
      "All cars are visible",
      "Some cars are visible",
      "No cars are visible",
      "All visible things are cars",
    ]),
    answer: 1,
    explanation:
      "The cars that are red must be visible, so at least some cars are visible.",
  },
  {
    id: "pl5",
    category: "logic",
    difficulty: 3,
    prompt: "All squares are rectangles. No rectangles are round. Therefore …?",
    options: textOpts([
      "Some squares are round",
      "No squares are round",
      "All rectangles are squares",
      "Cannot tell",
    ]),
    answer: 1,
    explanation:
      "Squares are rectangles, and no rectangle is round, so no square is round.",
  },

  /* ---- spatial (4) ---- */
  {
    id: "pp1",
    category: "spatial",
    difficulty: 1,
    prompt: "The arrow turns the same way each step. What comes next?",
    grid: [arrow(0), arrow(90), arrow(180), null],
    gridCols: 4,
    options: glyphOpts([arrow(270), arrow(0), arrow(90), arrow(180)]),
    answer: 0,
    explanation: "The arrow turns 90° clockwise each step: 180° + 90° = 270°.",
  },
  {
    id: "pp2",
    category: "spatial",
    difficulty: 1,
    prompt: "Each shape loses a side. What comes next?",
    grid: [poly(6), poly(5), poly(4), null],
    gridCols: 4,
    options: glyphOpts([poly(3), poly(4), poly(5), poly(3, { fill: true })]),
    answer: 0,
    explanation: "The number of sides drops by one (6, 5, 4). The next shape is a triangle (3).",
  },
  {
    id: "pp3",
    category: "spatial",
    difficulty: 2,
    prompt: "The dot moves around the corners. What comes next?",
    grid: [corner(...TL), corner(...TR), corner(...BR), null],
    gridCols: 4,
    options: glyphOpts([corner(...BL), corner(...TL), corner(...TR), corner(...BR)]),
    answer: 0,
    explanation:
      "The dot moves one corner clockwise each step (top-left → top-right → bottom-right → bottom-left).",
  },
  {
    id: "pp4",
    category: "spatial",
    difficulty: 2,
    prompt: "What comes next?",
    grid: [circle(0.3), circle(0.45), circle(0.6), null],
    gridCols: 4,
    options: glyphOpts([
      circle(0.75),
      circle(0.6),
      circle(0.45),
      circle(0.75, { fill: true }),
    ]),
    answer: 0,
    explanation: "The circle grows by the same amount each step, so the next one is larger again.",
  },
];

export function practiceByCategory(cat: Category): Question[] {
  return PRACTICE_QUESTIONS.filter((q) => q.category === cat);
}
