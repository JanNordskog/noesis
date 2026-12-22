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
    prompt: "Termometer är till temperatur som barometer är till …?",
    options: textOpts(["vind", "höjd", "lufttryck", "nederbörd"]),
    answer: 2,
    explanation: "En termometer mäter temperatur, och en barometer mäter lufttryck.",
  },
  {
    id: "q2",
    category: "series",
    difficulty: 2,
    prompt: "Vilket tal kommer härnäst? 5, 6, 8, 12, 20, …",
    options: textOpts(["28", "32", "36", "40"]),
    answer: 2,
    explanation: "Skillnaden dubblas varje gång: +1, +2, +4, +8, +16. 20 + 16 = 36.",
  },
  {
    id: "q3",
    category: "spatial",
    difficulty: 2,
    prompt: "Pilen vrids mer för varje steg. Vad kommer härnäst?",
    grid: [arrow(0), arrow(45), arrow(135), arrow(270), null],
    gridCols: 5,
    options: glyphOpts([arrow(0), arrow(90), arrow(315), arrow(45)]),
    answer: 1,
    explanation:
      "Pilen vrids 45°, sedan 90°, sedan 135°, sedan 180°. 270° + 180° = 450°, vilket är detsamma som 90°.",
  },
  {
    id: "q4",
    category: "verbal",
    difficulty: 2,
    prompt:
      "Torka är till översvämning som brist är till …?",
    options: textOpts(["behov", "förlust", "hunger", "överflöd"]),
    answer: 3,
    explanation:
      "Torka och översvämning är för lite och för mycket vatten. Motsatsen till brist är överflöd.",
  },
  {
    id: "q5",
    category: "matrix",
    difficulty: 2,
    prompt: "Vilken bricka fullbordar rutnätet?",
    grid: [
      poly(3, true), poly(4), poly(5),
      poly(4), poly(5, true), poly(3),
      poly(5), poly(3), null,
    ],
    options: glyphOpts([poly(4), poly(3, true), poly(4, true), poly(5, true)]),
    answer: 2,
    explanation:
      "Varje rad har en triangel, en fyrhörning och en femhörning, och en av dem är fylld. Sista raden saknar fyrhörningen och den fyllda figuren.",
  },
  {
    id: "q6",
    category: "series",
    difficulty: 3,
    prompt:
      "Vilket tal kommer härnäst? 2, 9, 4, 12, 8, 15, 16, …",
    options: textOpts(["24", "18", "32", "19"]),
    answer: 1,
    explanation:
      "Två serier är sammanflätade: 2, 4, 8, 16 dubblas, och 9, 12, 15 ökar med 3. Nästa tal är 15 + 3 = 18.",
  },
  {
    id: "q7",
    category: "spatial",
    difficulty: 3,
    prompt:
      "Två saker ändras samtidigt. Vad kommer härnäst?",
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
      "Pilen vrids 135° medurs för varje steg: 270° + 135° = 405°, vilket är detsamma som 45°. Pricken går ett hörn moturs och hamnar nere till höger.",
  },
  {
    id: "q8",
    category: "logic",
    difficulty: 3,
    prompt:
      "Ett mynt ligger i skrin A, B eller C. På A står ”Myntet är här”. På B står ”Myntet är inte här”. På C står ”Myntet är inte i A”. Bara ett av påståendena är sant. Var är myntet?",
    options: textOpts(["Skrin A", "Skrin B", "Skrin C", "Omöjligt att säga"]),
    answer: 1,
    explanation:
      "I A skulle både A och B vara sanna. I C skulle både B och C vara sanna. I B är bara påståendet på C sant, så myntet är i skrin B.",
  },
  {
    id: "q9",
    category: "matrix",
    difficulty: 3,
    prompt:
      "Vilken bricka fullbordar rutnätet?",
    grid: [
      arrow(45), arrow(90), arrow(135),
      arrow(90), arrow(135), arrow(225),
      arrow(180), arrow(225), null,
    ],
    options: glyphOpts([arrow(270), arrow(315), arrow(0), arrow(45)]),
    answer: 3,
    explanation:
      "Räknat i grader från höger är den tredje pilen summan av de två första: 45 + 90 = 135 och 90 + 135 = 225. 180 + 225 = 405, vilket är detsamma som 45°.",
  },
  {
    id: "q10",
    category: "logic",
    difficulty: 3,
    prompt:
      "Alla blå lådor är runda. Inga runda lådor är stora. Några stora lådor är tunga. Vad måste vara sant?",
    options: textOpts(["Inga blå lådor är tunga", "Några blå lådor är tunga", "Några tunga lådor är inte blå", "Alla tunga lådor är stora"]),
    answer: 2,
    explanation:
      "De stora, tunga lådorna är inte runda. Alla blå lådor är runda, så de här lådorna kan inte vara blå.",
  },
];
