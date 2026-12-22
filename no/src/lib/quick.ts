import type { GlyphSpec } from "@/components/test/Glyph";
import type { Option, Question } from "./types";

/* Hurtigtesten har egne oppgaver, slik at den ikke røper svar på den fulle testen. */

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
    prompt: "Hanske er til hånd som sokk er til …?",
    options: textOpts(["sko", "fot", "ull", "ben"]),
    answer: 1,
    explanation: "En hanske har du på hånden, og en sokk har du på foten.",
  },
  {
    id: "q2",
    category: "spatial",
    difficulty: 1,
    prompt: "Prikken flytter seg rundt hjørnene. Hva kommer som det neste?",
    grid: [TR, TL, BL, null],
    gridCols: 4,
    options: glyphOpts([TL, TR, BL, BR]),
    answer: 3,
    explanation:
      "Prikken flytter seg ett hjørne mot klokken for hvert steg. Etter nederst til venstre kommer nederst til høyre.",
  },
  {
    id: "q3",
    category: "series",
    difficulty: 2,
    prompt: "Hvilket tall kommer som det neste?  4, 7, 12, 19, 28, …",
    options: textOpts(["37", "38", "39", "41"]),
    answer: 2,
    explanation: "Gapene er oddetall som øker: +3, +5, +7, +9, +11. 28 + 11 = 39.",
  },
  {
    id: "q4",
    category: "matrix",
    difficulty: 2,
    prompt: "Hvilken brikke fullfører rutenettet?",
    grid: [
      arrow(0), arrow(45), arrow(90),
      arrow(90), arrow(135), arrow(180),
      arrow(180), arrow(225), null,
    ],
    options: glyphOpts([arrow(315), arrow(270), arrow(180), arrow(0)]),
    answer: 1,
    explanation:
      "Pilen dreier 45° bortover hver rad og 90° nedover hver kolonne. 225° + 45° = 270°.",
  },
  {
    id: "q5",
    category: "logic",
    difficulty: 2,
    prompt:
      "Ola er eldre enn Siri. Siri er eldre enn Per. Kari er yngre enn Per. Hvem er nest yngst?",
    options: textOpts(["Siri", "Kari", "Ola", "Per"]),
    answer: 3,
    explanation: "Fra eldst til yngst: Ola, Siri, Per, Kari. Nest yngst er Per.",
  },
  {
    id: "q6",
    category: "verbal",
    difficulty: 2,
    prompt: "Hvilket ord passer IKKE inn?",
    options: textOpts(["fiolin", "cello", "trompet", "gitar"]),
    answer: 2,
    explanation:
      "Fiolin, cello og gitar er strengeinstrumenter. Trompet er et blåseinstrument.",
  },
  {
    id: "q7",
    category: "spatial",
    difficulty: 2,
    prompt: "Pilen dreier mer for hvert steg. Hva kommer som det neste?",
    grid: [arrow(0), arrow(45), arrow(135), arrow(270), null],
    gridCols: 5,
    options: glyphOpts([arrow(0), arrow(90), arrow(315), arrow(45)]),
    answer: 1,
    explanation:
      "Pilen dreier 45°, så 90°, så 135°, så 180°. 270° + 180° = 450°, som er det samme som 90°.",
  },
  {
    id: "q8",
    category: "series",
    difficulty: 3,
    prompt: "Hvilket tall kommer som det neste?  5, 6, 8, 12, 20, …",
    options: textOpts(["28", "32", "36", "40"]),
    answer: 2,
    explanation: "Gapet dobles hver gang: +1, +2, +4, +8, +16. 20 + 16 = 36.",
  },
  {
    id: "q9",
    category: "matrix",
    difficulty: 3,
    prompt: "Hvilken brikke fullfører rutenettet?",
    grid: [
      poly(3, true), poly(4), poly(5),
      poly(4), poly(5, true), poly(3),
      poly(5), poly(3), null,
    ],
    options: glyphOpts([poly(4), poly(3, true), poly(4, true), poly(5, true)]),
    answer: 2,
    explanation:
      "Hver rad har én trekant, én firkant og én femkant, og én av dem er fylt. Siste rad mangler firkanten og den fylte figuren.",
  },
  {
    id: "q10",
    category: "logic",
    difficulty: 3,
    prompt:
      "En mynt ligger i skrin A, B eller C. På A står «Mynten er her». På B står «Mynten er ikke her». På C står «Mynten er ikke i A». Bare én av påstandene er sann. Hvor er mynten?",
    options: textOpts(["Skrin A", "Skrin B", "Skrin C", "Umulig å si"]),
    answer: 1,
    explanation:
      "I A ville både A og B vært sanne. I C ville både B og C vært sanne. I B er bare påstanden på C sann, så mynten er i skrin B.",
  },
];
