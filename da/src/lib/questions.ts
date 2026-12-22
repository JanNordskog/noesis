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

// firkant-omriss med en liten fylt prikk i ett hjørne
const corner = (dx: number, dy: number): GlyphSpec => [
  { shape: "square", size: 0.7 },
  { shape: "circle", size: 0.16, fill: true, color: "coral", dx, dy },
];

const TL: [number, number] = [-0.7, -0.7];
const TR: [number, number] = [0.7, -0.7];
const BR: [number, number] = [0.7, 0.7];
const BL: [number, number] = [-0.7, 0.7];

// to figurer lagt oppå hverandre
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

/* ------------------------------ oppgavebanken ------------------------------ */

export const QUESTIONS: Question[] = [
  /* ---------- Abstrakt / matrise (6) ---------- */
  {
    id: "m1",
    category: "matrix",
    difficulty: 1,
    prompt: "Hvilken brik fuldender gitteret?",
    grid: [
      dots(1), dots(2), dots(3),
      dots(2), dots(3), dots(4),
      dots(3), dots(4), null,
    ],
    options: glyphOpts([dots(3), dots(4), dots(5), dots(6)]),
    answer: 2,
    explanation:
      "Antallet af prikker øges med én mod højre og med én nedad, så den manglende brik har 3 + 2 = 5 prikker.",
  },
  {
    id: "m2",
    category: "matrix",
    difficulty: 1,
    prompt: "Hvilken brik fuldender gitteret?",
    grid: [
      poly(3), poly(4), poly(5),
      poly(3), poly(4), poly(5),
      poly(3), poly(4), null,
    ],
    options: glyphOpts([poly(4), poly(5), poly(6), poly(3)]),
    answer: 1,
    explanation:
      "Hver kolonne lægger en side til: trekant (3), firkant (4), femkant (5). Den manglende brik er en femkant.",
  },
  {
    id: "m3",
    category: "matrix",
    difficulty: 2,
    prompt: "Hvilken brik fuldender gitteret?",
    grid: [
      arrow(0), arrow(45), arrow(90),
      arrow(135), arrow(180), arrow(225),
      arrow(270), arrow(315), null,
    ],
    options: glyphOpts([arrow(0), arrow(45), arrow(180), arrow(270)]),
    answer: 0,
    explanation:
      "Læst fra venstre mod højre og oppefra og ned roterer pilen 45° med uret for hvert trin. Efter 315° er den næste 360° – den peger mod højre igen.",
  },
  {
    id: "m4",
    category: "matrix",
    difficulty: 2,
    prompt: "Hvilken brik fuldender gitteret?",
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
      "Prikken flytter sig ét hjørne med uret for hvert trin (øverst til venstre → øverst til højre → nederst til højre → nederst til venstre → …). Efter nederst til venstre går den tilbage til øverst til venstre.",
  },
  {
    id: "m5",
    category: "matrix",
    difficulty: 3,
    prompt: "Hvilken brik fuldender gitteret?",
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
      "Tre regler gælder på samme tid: Antallet af sider øges pr. række (3→4→5), farven ændres pr. kolonne (violet, koral, mint), og kun den tredje kolonne er udfyldt. Svaret er en udfyldt mintgrøn femkant.",
  },
  {
    id: "m6",
    category: "matrix",
    difficulty: 3,
    prompt: "Hvilken brik fuldender gitteret?",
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
      "I hver række er den tredje brik de to første figurer lagt oven på hinanden. Cirkel + trekant giver den manglende brik.",
  },

  /* ---------- Tallrekker (8) ---------- */
  {
    id: "s1",
    category: "series",
    difficulty: 1,
    prompt: "Hvilket tal kommer som det næste? 2, 4, 8, 16, …",
    options: textOpts(["20", "24", "32", "30"]),
    answer: 2,
    explanation: "Hvert tal fordobles: 16 × 2 = 32.",
  },
  {
    id: "s2",
    category: "series",
    difficulty: 1,
    prompt: "Hvilket tal kommer som det næste? 3, 6, 9, 12, …",
    options: textOpts(["13", "14", "15", "18"]),
    answer: 2,
    explanation: "Læg 3 til hver gang: 12 + 3 = 15.",
  },
  {
    id: "s3",
    category: "series",
    difficulty: 2,
    prompt: "Hvilket tal kommer som det næste? 1, 1, 2, 3, 5, 8, …",
    options: textOpts(["11", "12", "13", "15"]),
    answer: 2,
    explanation: "Fibonacci – hvert tal er summen af de to foregående: 5 + 8 = 13.",
  },
  {
    id: "s4",
    category: "series",
    difficulty: 2,
    prompt: "Hvilket tal kommer som det næste? 2, 3, 5, 9, 17, …",
    options: textOpts(["25", "33", "31", "34"]),
    answer: 1,
    explanation: "Hvert tal er det dobbelte af det foregående minus én: 17 × 2 − 1 = 33.",
  },
  {
    id: "s5",
    category: "series",
    difficulty: 2,
    prompt: "Hvilket tal kommer som det næste? 1, 4, 9, 16, 25, …",
    options: textOpts(["30", "36", "35", "49"]),
    answer: 1,
    explanation: "Kvadrattal (1², 2², 3², …). Det næste er 6² = 36.",
  },
  {
    id: "s6",
    category: "series",
    difficulty: 2,
    prompt: "Hvilket tal kommer som det næste? 81, 27, 9, 3, …",
    options: textOpts(["0", "1", "2", "1,5"]),
    answer: 1,
    explanation: "Divider med 3 for hvert trin: 3 ÷ 3 = 1.",
  },
  {
    id: "s7",
    category: "series",
    difficulty: 3,
    prompt: "Hvilket tal kommer som det næste? 2, 6, 12, 20, 30, …",
    options: textOpts(["40", "42", "36", "44"]),
    answer: 1,
    explanation: "Produkter af på hinanden følgende hele tal (1·2, 2·3, 3·4, 4·5, 5·6). Det næste er 6·7 = 42.",
  },
  {
    id: "s8",
    category: "series",
    difficulty: 3,
    prompt: "Hvilket tal kommer som det næste? 7, 10, 16, 28, …",
    options: textOpts(["46", "52", "40", "56"]),
    answer: 1,
    explanation: "Tillægget fordobles hver gang (+3, +6, +12, +24): 28 + 24 = 52.",
  },

  /* ---------- Verbal (7) ---------- */
  {
    id: "v1",
    category: "verbal",
    difficulty: 1,
    prompt: "Fugl er til rede som bi er til …?",
    options: textOpts(["honning", "bistade", "blomst", "net"]),
    answer: 1,
    explanation: "En rede er der, hvor en fugl bor; et bistade er der, hvor en bi bor.",
  },
  {
    id: "v2",
    category: "verbal",
    difficulty: 1,
    prompt: "Varm er til kold som op er til …?",
    options: textOpts(["høj", "ned", "top", "over"]),
    answer: 1,
    explanation: "Sammenhængen er modsætninger. Det modsatte af »op« er »ned«.",
  },
  {
    id: "v3",
    category: "verbal",
    difficulty: 2,
    prompt: "Forfatter er til bog som komponist er til …?",
    options: textOpts(["klaver", "orkester", "symfoni", "koncert"]),
    answer: 2,
    explanation: "En forfatter skaber en bog; en komponist skaber en symfoni.",
  },
  {
    id: "v4",
    category: "verbal",
    difficulty: 2,
    prompt: "Hvilket ord passer IKKE ind?",
    options: textOpts(["rose", "tulipan", "eg", "tusindfryd"]),
    answer: 2,
    explanation: "Rose, tulipan og tusindfryd er blomster; en eg er et træ.",
  },
  {
    id: "v5",
    category: "verbal",
    difficulty: 3,
    prompt: "Sparsommelig er til ødsel som genert er til …?",
    options: textOpts(["stille", "dristig", "svag", "beskeden"]),
    answer: 1,
    explanation:
      "Sparsommelig og ødsel er modsætninger; det modsatte af genert er dristig.",
  },
  {
    id: "v6",
    category: "verbal",
    difficulty: 2,
    prompt: "Hvilket ord er mest det modsatte af »godhjertet«?",
    options: textOpts(["gavmild", "grusom", "mild", "ærlig"]),
    answer: 1,
    explanation: "Godhjertet betyder venlig og god mod andre; det modsatte er grusom.",
  },
  {
    id: "v7",
    category: "verbal",
    difficulty: 3,
    prompt: "Strofe er til digt som akt er til …?",
    options: textOpts(["skuespil", "scene", "skuespiller", "teater"]),
    answer: 0,
    explanation:
      "En strofe er en hoveddel af et digt; en akt er en hoveddel af et skuespil.",
  },

  /* ---------- Logikk (6) ---------- */
  {
    id: "l1",
    category: "logic",
    difficulty: 1,
    prompt: "Alle katte er pattedyr. Findus er en kat. Derfor er Findus et …?",
    options: textOpts(["krybdyr", "pattedyr", "fugl", "fisk"]),
    answer: 1,
    explanation:
      "Hvis alle katte er pattedyr, og Findus er en kat, må Findus være et pattedyr.",
  },
  {
    id: "l2",
    category: "logic",
    difficulty: 2,
    prompt:
      "Alle roser er blomster. Alle blomster har brug for vand. Hvad må være sandt?",
    options: textOpts([
      "Alle blomster er roser",
      "Alle roser har brug for vand",
      "Nogle roser har ikke brug for vand",
      "Kun roser har brug for vand",
    ]),
    answer: 1,
    explanation:
      "Roser er blomster, og alle blomster har brug for vand, så alle roser har brug for vand.",
  },
  {
    id: "l3",
    category: "logic",
    difficulty: 2,
    prompt: "Tom er højere end Sam. Sam er højere end Bob. Hvem er lavest?",
    options: textOpts(["Tom", "Sam", "Bob", "Umuligt at sige"]),
    answer: 2,
    explanation: "Tom > Sam > Bob, så Bob er lavest.",
  },
  {
    id: "l4",
    category: "logic",
    difficulty: 3,
    prompt:
      "Hvis det regner, bliver kampen aflyst. Kampen blev IKKE aflyst. Derfor …?",
    options: textOpts([
      "Det regnede",
      "Det regnede ikke",
      "Kampen blev udsat",
      "Umuligt at sige",
    ]),
    answer: 1,
    explanation:
      "Hvis regn fører til aflysning, og kampen ikke blev aflyst, kan det ikke have regnet (modus tollens).",
  },
  {
    id: "l5",
    category: "logic",
    difficulty: 3,
    prompt:
      "Nogle kunstnere er drømmere. Alle drømmere er optimister. Hvad må være sandt?",
    options: textOpts([
      "Alle kunstnere er optimister",
      "Nogle kunstnere er optimister",
      "Ingen kunstnere er optimister",
      "Alle optimister er kunstnere",
    ]),
    answer: 1,
    explanation:
      "De kunstnere, der er drømmere, må være optimister, så mindst nogle kunstnere er optimister.",
  },
  {
    id: "l6",
    category: "logic",
    difficulty: 2,
    prompt: "Ingen krybdyr har pels. Alle slanger er krybdyr. Derfor …?",
    options: textOpts([
      "Nogle slanger har pels",
      "Ingen slanger har pels",
      "Alle slanger har pels",
      "Umuligt at sige",
    ]),
    answer: 1,
    explanation:
      "Slanger er krybdyr, og ingen krybdyr har pels, så ingen slanger har pels.",
  },

  /* ---------- Romlig (3) ---------- */
  {
    id: "p1",
    category: "spatial",
    difficulty: 1,
    prompt: "Pilen roterer lige meget for hvert trin. Hvad kommer som det næste?",
    grid: [arrow(0), arrow(45), arrow(90), arrow(135), null],
    gridCols: 5,
    options: glyphOpts([arrow(180), arrow(225), arrow(90), arrow(0)]),
    answer: 0,
    explanation: "Pilen drejer 45° med uret for hvert trin: 135° + 45° = 180°.",
  },
  {
    id: "p2",
    category: "spatial",
    difficulty: 2,
    prompt: "Hver figur får én side mere. Hvad kommer som det næste?",
    grid: [poly(3), poly(4), poly(5), poly(6), null],
    gridCols: 5,
    options: glyphOpts([poly(7), poly(8), poly(6), poly(7, { fill: true })]),
    answer: 0,
    explanation: "Antallet af sider øges med én (3, 4, 5, 6). Den næste figur har 7 sider.",
  },
  {
    id: "p3",
    category: "spatial",
    difficulty: 3,
    prompt: "To ting ændrer sig for hvert trin. Hvad kommer som det næste?",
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
      "To regler gælder på samme tid: Antallet af prikker øges med én (1, 2, 3 → 4), og pilen drejer 90° med uret (0°, 90°, 180° → 270°).",
  },
];

