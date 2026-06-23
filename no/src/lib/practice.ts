import type { GlyphSpec, Layer, ThemeColor } from "@/components/test/Glyph";
import type { Category, Option, Question } from "./types";

/* Øvingsoppgaver er ATSKILT fra den ekte testen, slik at øving aldri røper
   svarene på testen. Samme former/regler, andre oppgaver. */

/* ----------------------------- glyph-hjelpere ----------------------------- */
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

/* ------------------------------ strategier ------------------------------ */
export interface Strategy {
  category: Category;
  intro: string;
  tips: string[];
}

export const STRATEGIES: Record<Category, Strategy> = {
  matrix: {
    category: "matrix",
    intro:
      "Skann ett trekk om gangen — form, antall, størrelse, rotasjon, farge, posisjon. Finn ut hva som endrer seg bortover hver rad, så nedover hver kolonne, og forutsi den manglende brikken.",
    tips: [
      "Les radene fra venstre mot høyre først, så kolonnene ovenfra og ned.",
      "Isoler ett trekk (f.eks. bare farge) og se bort fra resten et øyeblikk.",
      "Vanskelige rutenett har to–tre regler samtidig — hold styr på hver for seg.",
    ],
  },
  series: {
    category: "series",
    intro:
      "Se på gapene mellom tallene. Er det et fast steg, en multiplikasjon, vokser gapene selv, eller er det en kjent rekke (kvadrattall, dobling, Fibonacci, fakultet)?",
    tips: [
      "Skriv ned differansen mellom hvert par av tall — den avslører som regel regelen.",
      "Vokser tallene raskt, test forhold (÷) i stedet for differanser.",
      "Lær klassikerne: kvadrattall 1·4·9·16, dobling, Fibonacci, fakultet.",
    ],
  },
  verbal: {
    category: "verbal",
    intro:
      "Sett ord på den nøyaktige sammenhengen i det første paret — del-til-helhet, motsetning, skaper-til-ting, yrke-til-sted — og bruk samme sammenheng på det andre paret.",
    tips: [
      "Si sammenhengen høyt som en setning: «Et reir er der en fugl bor.»",
      "For «passer ikke inn», finn den ene kategorien de tre andre deler.",
      "Vær obs på nesten-treff i svarene — velg det nærmeste og mest presise.",
    ],
  },
  logic: {
    category: "logic",
    intro:
      "Behandle hvert premiss som strengt sant, og godta bare en konklusjon som MÅ følge. Vær nøye med «alle», «noen» og «ingen» — og legg aldri til kunnskap utenfra.",
    tips: [
      "«Noen» betyr aldri «alle», og «alle» kan ikke snus.",
      "Kjede regler: hvis A→B og B→C, så A→C.",
      "Modus tollens: hvis P→Q og Q er usant, må P være usant.",
    ],
  },
  spatial: {
    category: "spatial",
    intro:
      "Se for deg at figuren beveger seg — roter den i like steg, eller følg ett punkt mens det går rundt formen. Bestem stegstørrelse og retning før du velger.",
    tips: [
      "Bestem rotasjonssteget (45°, 90°…) og retningen (med eller mot klokken) først.",
      "For «passer ikke inn», roter hver figur i hodet for å se hvilken som ikke stemmer.",
      "Tell hjørner eller sider for å fange opp regler som endrer form.",
    ],
  },
};

/* ------------------------------ øvingsbanken ------------------------------ */
export const PRACTICE_QUESTIONS: Question[] = [
  /* ---- matrise (5) ---- */
  {
    id: "pm1",
    category: "matrix",
    difficulty: 1,
    prompt: "Hvilken brikke fullfører rutenettet?",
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
      "Bare én ting endrer seg her: sirkelen blir større mot høyre. Den manglende brikken er den største sirkelen.",
  },
  {
    id: "pm2",
    category: "matrix",
    difficulty: 1,
    prompt: "Hvilken brikke fullfører rutenettet?",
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
      "Fargen veksler etter kolonne: fiolett, korall, mynte. Den manglende brikken er en myntegrønn sirkel.",
  },
  {
    id: "pm3",
    category: "matrix",
    difficulty: 2,
    prompt: "Hvilken brikke fullfører rutenettet?",
    grid: [
      arrow(0), arrow(90), arrow(180),
      arrow(270), arrow(0), arrow(90),
      arrow(180), arrow(270), null,
    ],
    options: glyphOpts([arrow(0), arrow(90), arrow(180), arrow(270)]),
    answer: 0,
    explanation:
      "Lest i rekkefølge dreier pilen 90° med klokken for hvert steg. Etter 270° går den tilbake til 0° (peker mot høyre).",
  },
  {
    id: "pm4",
    category: "matrix",
    difficulty: 2,
    prompt: "Hvilken brikke fullfører rutenettet?",
    grid: [
      poly(3), poly(3), poly(3),
      poly(4), poly(4), poly(4),
      poly(5), poly(5), null,
    ],
    options: glyphOpts([poly(5), poly(4), poly(6), poly(3)]),
    answer: 0,
    explanation:
      "Denne gangen går regelen nedover kolonnene: hver rad får en side til (3 → 4 → 5). Den manglende brikken er en femkant.",
  },
  {
    id: "pm5",
    category: "matrix",
    difficulty: 3,
    prompt: "Hvilken brikke fullfører rutenettet?",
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
      "To regler samtidig: antall sider øker bortover hver rad (3, 4, 5) og bare midtraden er fylt. Svaret er en femkant med omriss.",
  },

  /* ---- tallrekker (5) ---- */
  {
    id: "ps1",
    category: "series",
    difficulty: 1,
    prompt: "Hva kommer som det neste?  5, 10, 15, 20, …",
    options: textOpts(["22", "24", "25", "30"]),
    answer: 2,
    explanation: "Legg til 5 hver gang: 20 + 5 = 25.",
  },
  {
    id: "ps2",
    category: "series",
    difficulty: 2,
    prompt: "Hva kommer som det neste?  1, 2, 4, 7, 11, …",
    options: textOpts(["14", "15", "16", "18"]),
    answer: 2,
    explanation: "Gapet øker med én hver gang (+1, +2, +3, +4, +5): 11 + 5 = 16.",
  },
  {
    id: "ps3",
    category: "series",
    difficulty: 2,
    prompt: "Hva kommer som det neste?  3, 9, 27, 81, …",
    options: textOpts(["108", "162", "243", "324"]),
    answer: 2,
    explanation: "Gang med 3 hvert steg: 81 × 3 = 243.",
  },
  {
    id: "ps4",
    category: "series",
    difficulty: 3,
    prompt: "Hva kommer som det neste?  1, 2, 6, 24, 120, …",
    options: textOpts(["240", "600", "720", "840"]),
    answer: 2,
    explanation: "Gang med 2, så 3, så 4, så 5, så 6 (fakultet): 120 × 6 = 720.",
  },
  {
    id: "ps5",
    category: "series",
    difficulty: 2,
    prompt: "Hvilken bokstav kommer som det neste?  B, D, G, K, …",
    options: textOpts(["N", "O", "P", "Q"]),
    answer: 2,
    explanation:
      "Gapet øker med én hver gang (+2, +3, +4, +5): B→D→G→K→P. Svaret er P.",
  },

  /* ---- verbal (5) ---- */
  {
    id: "pv1",
    category: "verbal",
    difficulty: 1,
    prompt: "Valp er til hund som kattunge er til …?",
    options: textOpts(["mus", "katt", "kjæledyr", "kattunge"]),
    answer: 1,
    explanation: "En valp er en ung hund; en kattunge er en ung katt.",
  },
  {
    id: "pv2",
    category: "verbal",
    difficulty: 1,
    prompt: "Dag er til natt som sommer er til …?",
    options: textOpts(["vår", "varm", "vinter", "årstid"]),
    answer: 2,
    explanation: "Sammenhengen er motsetninger; det motsatte av sommer er vinter.",
  },
  {
    id: "pv3",
    category: "verbal",
    difficulty: 2,
    prompt: "Lege er til sykehus som lærer er til …?",
    options: textOpts(["elev", "skole", "bok", "time"]),
    answer: 1,
    explanation: "En lege jobber på sykehus; en lærer jobber på skole.",
  },
  {
    id: "pv4",
    category: "verbal",
    difficulty: 2,
    prompt: "Hvilket ord passer IKKE inn?",
    options: textOpts(["eple", "banan", "gulrot", "drue"]),
    answer: 2,
    explanation: "Eple, banan og drue er frukt; en gulrot er en grønnsak.",
  },
  {
    id: "pv5",
    category: "verbal",
    difficulty: 3,
    prompt: "Hvilket ord ligger nærmest «enorm» i betydning?",
    options: textOpts(["bitteliten", "diger", "smal", "kort"]),
    answer: 1,
    explanation: "«Enorm» betyr svært stor — det nærmeste er «diger».",
  },

  /* ---- logikk (5) ---- */
  {
    id: "pl1",
    category: "logic",
    difficulty: 1,
    prompt: "Alle fugler har fjær. En rødstrupe er en fugl. Så en rødstrupe har …?",
    options: textOpts(["skjell", "fjær", "pels", "finner"]),
    answer: 1,
    explanation: "Hvis alle fugler har fjær og en rødstrupe er en fugl, har en rødstrupe fjær.",
  },
  {
    id: "pl2",
    category: "logic",
    difficulty: 2,
    prompt:
      "Anna sitter til venstre for Ben. Ben sitter til venstre for Cara. Hvem sitter lengst til høyre?",
    options: textOpts(["Anna", "Ben", "Cara", "Umulig å si"]),
    answer: 2,
    explanation:
      "Rekkefølgen fra venstre er Anna, Ben, Cara — så Cara sitter lengst til høyre.",
  },
  {
    id: "pl3",
    category: "logic",
    difficulty: 2,
    prompt: "Hvis alarmen ringer, går alle ut. Ingen gikk ut. Derfor …?",
    options: textOpts([
      "Alarmen ringte",
      "Alarmen ringte ikke",
      "Alle gikk ut",
      "Umulig å si",
    ]),
    answer: 1,
    explanation:
      "Hvis ringing tvinger alle ut og ingen gikk ut, kan ikke alarmen ha ringt (modus tollens).",
  },
  {
    id: "pl4",
    category: "logic",
    difficulty: 2,
    prompt: "Noen biler er røde. Alle røde ting er synlige. Hva må være sant?",
    options: textOpts([
      "Alle biler er synlige",
      "Noen biler er synlige",
      "Ingen biler er synlige",
      "Alle synlige ting er biler",
    ]),
    answer: 1,
    explanation:
      "Bilene som er røde, må være synlige, så minst noen biler er synlige.",
  },
  {
    id: "pl5",
    category: "logic",
    difficulty: 3,
    prompt: "Alle kvadrater er rektangler. Ingen rektangler er runde. Derfor …?",
    options: textOpts([
      "Noen kvadrater er runde",
      "Ingen kvadrater er runde",
      "Alle rektangler er kvadrater",
      "Umulig å si",
    ]),
    answer: 1,
    explanation:
      "Kvadrater er rektangler, og ingen rektangler er runde, så ingen kvadrater er runde.",
  },

  /* ---- romlig (4) ---- */
  {
    id: "pp1",
    category: "spatial",
    difficulty: 1,
    prompt: "Pilen dreier likt for hvert steg. Hva kommer som det neste?",
    grid: [arrow(0), arrow(90), arrow(180), null],
    gridCols: 4,
    options: glyphOpts([arrow(270), arrow(0), arrow(90), arrow(180)]),
    answer: 0,
    explanation: "Pilen dreier 90° med klokken for hvert steg: 180° + 90° = 270°.",
  },
  {
    id: "pp2",
    category: "spatial",
    difficulty: 1,
    prompt: "Hver figur mister en side. Hva kommer som det neste?",
    grid: [poly(6), poly(5), poly(4), null],
    gridCols: 4,
    options: glyphOpts([poly(3), poly(4), poly(5), poly(3, { fill: true })]),
    answer: 0,
    explanation: "Antall sider synker med én (6, 5, 4). Neste figur er en trekant (3).",
  },
  {
    id: "pp3",
    category: "spatial",
    difficulty: 2,
    prompt: "Prikken flytter seg rundt hjørnene. Hva kommer som det neste?",
    grid: [corner(...TL), corner(...TR), corner(...BR), null],
    gridCols: 4,
    options: glyphOpts([corner(...BL), corner(...TL), corner(...TR), corner(...BR)]),
    answer: 0,
    explanation:
      "Prikken flytter seg ett hjørne med klokken for hvert steg (øverst venstre → øverst høyre → nederst høyre → nederst venstre).",
  },
  {
    id: "pp4",
    category: "spatial",
    difficulty: 2,
    prompt: "Hva kommer som det neste?",
    grid: [circle(0.3), circle(0.45), circle(0.6), null],
    gridCols: 4,
    options: glyphOpts([
      circle(0.75),
      circle(0.6),
      circle(0.45),
      circle(0.75, { fill: true }),
    ]),
    answer: 0,
    explanation: "Sirkelen vokser like mye for hvert steg, så den neste er enda større.",
  },
];

export function practiceByCategory(cat: Category): Question[] {
  return PRACTICE_QUESTIONS.filter((q) => q.category === cat);
}
