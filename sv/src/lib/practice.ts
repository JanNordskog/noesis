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
      "Granska en egenskap i taget – form, antal, storlek, rotation, färg, position. Ta reda på vad som ändras längs varje rad, sedan nedåt i varje kolumn, och förutse brickan som saknas.",
    tips: [
      "Läs raderna från vänster till höger först, sedan kolumnerna uppifrån och ner.",
      "Isolera en egenskap (t.ex. bara färg) och bortse från resten ett ögonblick.",
      "Svåra rutnät har två–tre regler samtidigt – håll reda på var och en för sig.",
    ],
  },
  series: {
    category: "series",
    intro:
      "Titta på skillnaderna mellan talen. Är det ett fast steg, en multiplikation, växer skillnaderna själva, eller är det en känd serie (kvadrattal, dubbling, Fibonacci, fakultet)?",
    tips: [
      "Skriv ner skillnaden mellan varje par av tal – den avslöjar oftast regeln.",
      "Växer talen snabbt, prova kvoter (÷) i stället för skillnader.",
      "Lär dig klassikerna: kvadrattal 1·4·9·16, dubbling, Fibonacci, fakultet.",
    ],
  },
  verbal: {
    category: "verbal",
    intro:
      "Sätt ord på det exakta sambandet i det första paret – del till helhet, motsats, skapare till verk, yrke till plats – och använd samma samband på det andra paret.",
    tips: [
      "Säg sambandet högt som en mening: ”Ett bo är där en fågel bor.”",
      "För ”passar inte in”, hitta den enda kategori som de tre andra delar.",
      "Se upp för nästan rätta svar – välj det närmaste och mest exakta.",
    ],
  },
  logic: {
    category: "logic",
    intro:
      "Behandla varje premiss som strikt sann och godta bara en slutsats som MÅSTE följa. Var noga med ”alla”, ”några” och ”inga” – och lägg aldrig till kunskap utifrån.",
    tips: [
      "”Några” betyder aldrig ”alla”, och ”alla” går inte att vända på.",
      "Kedja regler: om A→B och B→C, så A→C.",
      "Modus tollens: om P→Q och Q är falskt, måste P vara falskt.",
    ],
  },
  spatial: {
    category: "spatial",
    intro:
      "Föreställ dig att figuren rör sig – rotera den i lika stora steg, eller följ en punkt medan den går runt formen. Bestäm stegets storlek och riktning innan du väljer.",
    tips: [
      "Bestäm rotationssteget (45°, 90°…) och riktningen (medurs eller moturs) först.",
      "För ”passar inte in”, rotera varje figur i huvudet för att se vilken som inte stämmer.",
      "Räkna hörn eller sidor för att upptäcka regler som ändrar formen.",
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
    prompt: "Vilken bricka fullbordar rutnätet?",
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
      "Bara en sak ändras här: cirkeln blir större åt höger. Brickan som saknas är den största cirkeln.",
  },
  {
    id: "pm2",
    category: "matrix",
    difficulty: 1,
    prompt: "Vilken bricka fullbordar rutnätet?",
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
      "Färgen växlar per kolumn: violett, korall, mint. Brickan som saknas är en mintgrön cirkel.",
  },
  {
    id: "pm3",
    category: "matrix",
    difficulty: 2,
    prompt: "Vilken bricka fullbordar rutnätet?",
    grid: [
      arrow(0), arrow(90), arrow(180),
      arrow(270), arrow(0), arrow(90),
      arrow(180), arrow(270), null,
    ],
    options: glyphOpts([arrow(0), arrow(90), arrow(180), arrow(270)]),
    answer: 0,
    explanation:
      "Läst i ordning vrids pilen 90° medurs för varje steg. Efter 270° går den tillbaka till 0° (pekar åt höger).",
  },
  {
    id: "pm4",
    category: "matrix",
    difficulty: 2,
    prompt: "Vilken bricka fullbordar rutnätet?",
    grid: [
      poly(3), poly(3), poly(3),
      poly(4), poly(4), poly(4),
      poly(5), poly(5), null,
    ],
    options: glyphOpts([poly(5), poly(4), poly(6), poly(3)]),
    answer: 0,
    explanation:
      "Den här gången går regeln nedåt i kolumnerna: varje rad får en sida till (3 → 4 → 5). Brickan som saknas är en femhörning.",
  },
  {
    id: "pm5",
    category: "matrix",
    difficulty: 3,
    prompt: "Vilken bricka fullbordar rutnätet?",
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
      "Två regler samtidigt: antalet sidor ökar längs varje rad (3, 4, 5) och bara mittraden är fylld. Svaret är en femhörning med kontur.",
  },

  /* ---- tallrekker (5) ---- */
  {
    id: "ps1",
    category: "series",
    difficulty: 1,
    prompt: "Vad kommer härnäst? 5, 10, 15, 20, …",
    options: textOpts(["22", "24", "25", "30"]),
    answer: 2,
    explanation: "Lägg till 5 varje gång: 20 + 5 = 25.",
  },
  {
    id: "ps2",
    category: "series",
    difficulty: 2,
    prompt: "Vad kommer härnäst? 1, 2, 4, 7, 11, …",
    options: textOpts(["14", "15", "16", "18"]),
    answer: 2,
    explanation: "Skillnaden ökar med ett varje gång (+1, +2, +3, +4, +5): 11 + 5 = 16.",
  },
  {
    id: "ps3",
    category: "series",
    difficulty: 2,
    prompt: "Vad kommer härnäst? 3, 9, 27, 81, …",
    options: textOpts(["108", "162", "243", "324"]),
    answer: 2,
    explanation: "Multiplicera med 3 varje steg: 81 × 3 = 243.",
  },
  {
    id: "ps4",
    category: "series",
    difficulty: 3,
    prompt: "Vad kommer härnäst? 1, 2, 6, 24, 120, …",
    options: textOpts(["240", "600", "720", "840"]),
    answer: 2,
    explanation: "Multiplicera med 2, sedan 3, 4, 5 och 6 (fakultet): 120 × 6 = 720.",
  },
  {
    id: "ps5",
    category: "series",
    difficulty: 2,
    prompt: "Vilken bokstav kommer härnäst? B, D, G, K, …",
    options: textOpts(["N", "O", "P", "Q"]),
    answer: 2,
    explanation:
      "Steget ökar med ett varje gång (+2, +3, +4, +5): B→D→G→K→P. Svaret är P.",
  },

  /* ---- verbal (5) ---- */
  {
    id: "pv1",
    category: "verbal",
    difficulty: 1,
    prompt: "Valp är till hund som kattunge är till …?",
    options: textOpts(["mus", "katt", "husdjur", "kattunge"]),
    answer: 1,
    explanation: "En valp är en ung hund; en kattunge är en ung katt.",
  },
  {
    id: "pv2",
    category: "verbal",
    difficulty: 1,
    prompt: "Dag är till natt som sommar är till …?",
    options: textOpts(["vår", "varm", "vinter", "årstid"]),
    answer: 2,
    explanation: "Sambandet är motsatser; motsatsen till sommar är vinter.",
  },
  {
    id: "pv3",
    category: "verbal",
    difficulty: 2,
    prompt: "Läkare är till sjukhus som lärare är till …?",
    options: textOpts(["elev", "skola", "bok", "lektion"]),
    answer: 1,
    explanation: "En läkare arbetar på sjukhus; en lärare arbetar i en skola.",
  },
  {
    id: "pv4",
    category: "verbal",
    difficulty: 2,
    prompt: "Vilket ord passar INTE in?",
    options: textOpts(["äpple", "banan", "morot", "druva"]),
    answer: 2,
    explanation: "Äpple, banan och druva är frukter; en morot är en grönsak.",
  },
  {
    id: "pv5",
    category: "verbal",
    difficulty: 3,
    prompt: "Vilket ord ligger närmast ”enorm” i betydelse?",
    options: textOpts(["pytteliten", "jättestor", "smal", "kort"]),
    answer: 1,
    explanation: "”Enorm” betyder mycket stor – närmast är ”jättestor”.",
  },

  /* ---- logikk (5) ---- */
  {
    id: "pl1",
    category: "logic",
    difficulty: 1,
    prompt: "Alla fåglar har fjädrar. En rödhake är en fågel. Alltså har en rödhake …?",
    options: textOpts(["fjäll", "fjädrar", "päls", "fenor"]),
    answer: 1,
    explanation: "Om alla fåglar har fjädrar och en rödhake är en fågel, har en rödhake fjädrar.",
  },
  {
    id: "pl2",
    category: "logic",
    difficulty: 2,
    prompt:
      "Anna sitter till vänster om Ben. Ben sitter till vänster om Cara. Vem sitter längst till höger?",
    options: textOpts(["Anna", "Ben", "Cara", "Omöjligt att säga"]),
    answer: 2,
    explanation:
      "Ordningen från vänster är Anna, Ben, Cara – så Cara sitter längst till höger.",
  },
  {
    id: "pl3",
    category: "logic",
    difficulty: 2,
    prompt: "Om larmet går, går alla ut. Ingen gick ut. Därför …?",
    options: textOpts([
      "Larmet gick",
      "Larmet gick inte",
      "Alla gick ut",
      "Omöjligt att säga",
    ]),
    answer: 1,
    explanation:
      "Om larmet får alla att gå ut och ingen gick ut, kan larmet inte ha gått (modus tollens).",
  },
  {
    id: "pl4",
    category: "logic",
    difficulty: 2,
    prompt: "Några bilar är röda. Alla röda saker är synliga. Vad måste vara sant?",
    options: textOpts([
      "Alla bilar är synliga",
      "Några bilar är synliga",
      "Inga bilar är synliga",
      "Alla synliga saker är bilar",
    ]),
    answer: 1,
    explanation:
      "Bilarna som är röda måste vara synliga, så åtminstone några bilar är synliga.",
  },
  {
    id: "pl5",
    category: "logic",
    difficulty: 3,
    prompt: "Alla kvadrater är rektanglar. Inga rektanglar är runda. Därför …?",
    options: textOpts([
      "Några kvadrater är runda",
      "Inga kvadrater är runda",
      "Alla rektanglar är kvadrater",
      "Omöjligt att säga",
    ]),
    answer: 1,
    explanation:
      "Kvadrater är rektanglar, och inga rektanglar är runda, så inga kvadrater är runda.",
  },

  /* ---- romlig (4) ---- */
  {
    id: "pp1",
    category: "spatial",
    difficulty: 1,
    prompt: "Pilen vrids lika mycket för varje steg. Vad kommer härnäst?",
    grid: [arrow(0), arrow(90), arrow(180), null],
    gridCols: 4,
    options: glyphOpts([arrow(270), arrow(0), arrow(90), arrow(180)]),
    answer: 0,
    explanation: "Pilen vrids 90° medurs för varje steg: 180° + 90° = 270°.",
  },
  {
    id: "pp2",
    category: "spatial",
    difficulty: 1,
    prompt: "Varje figur förlorar en sida. Vad kommer härnäst?",
    grid: [poly(6), poly(5), poly(4), null],
    gridCols: 4,
    options: glyphOpts([poly(3), poly(4), poly(5), poly(3, { fill: true })]),
    answer: 0,
    explanation: "Antalet sidor minskar med ett (6, 5, 4). Nästa figur är en triangel (3).",
  },
  {
    id: "pp3",
    category: "spatial",
    difficulty: 2,
    prompt: "Pricken flyttar sig runt hörnen. Vad kommer härnäst?",
    grid: [corner(...TL), corner(...TR), corner(...BR), null],
    gridCols: 4,
    options: glyphOpts([corner(...BL), corner(...TL), corner(...TR), corner(...BR)]),
    answer: 0,
    explanation:
      "Pricken flyttar sig ett hörn medurs för varje steg (uppe till vänster → uppe till höger → nere till höger → nere till vänster).",
  },
  {
    id: "pp4",
    category: "spatial",
    difficulty: 2,
    prompt: "Vad kommer härnäst?",
    grid: [circle(0.3), circle(0.45), circle(0.6), null],
    gridCols: 4,
    options: glyphOpts([
      circle(0.75),
      circle(0.6),
      circle(0.45),
      circle(0.75, { fill: true }),
    ]),
    answer: 0,
    explanation: "Cirkeln växer lika mycket för varje steg, så nästa är ännu större.",
  },
];

export function practiceByCategory(cat: Category): Question[] {
  return PRACTICE_QUESTIONS.filter((q) => q.category === cat);
}
