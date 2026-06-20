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
    prompt: "Hvilken brikke fullfører rutenettet?",
    grid: [
      dots(1), dots(2), dots(3),
      dots(2), dots(3), dots(4),
      dots(3), dots(4), null,
    ],
    options: glyphOpts([dots(3), dots(4), dots(5), dots(6)]),
    answer: 2,
    explanation:
      "Antall prikker øker med én mot høyre og med én nedover, så den manglende brikken har 3 + 2 = 5 prikker.",
  },
  {
    id: "m2",
    category: "matrix",
    difficulty: 1,
    prompt: "Hvilken brikke fullfører rutenettet?",
    grid: [
      poly(3), poly(4), poly(5),
      poly(3), poly(4), poly(5),
      poly(3), poly(4), null,
    ],
    options: glyphOpts([poly(4), poly(5), poly(6), poly(3)]),
    answer: 1,
    explanation:
      "Hver kolonne legger til en side: trekant (3), firkant (4), femkant (5). Den manglende brikken er en femkant.",
  },
  {
    id: "m3",
    category: "matrix",
    difficulty: 2,
    prompt: "Hvilken brikke fullfører rutenettet?",
    grid: [
      arrow(0), arrow(45), arrow(90),
      arrow(135), arrow(180), arrow(225),
      arrow(270), arrow(315), null,
    ],
    options: glyphOpts([arrow(0), arrow(45), arrow(180), arrow(270)]),
    answer: 0,
    explanation:
      "Lest fra venstre mot høyre og ovenfra og ned roterer pilen 45° med klokken for hvert steg. Etter 315° er neste 360° — den peker mot høyre igjen.",
  },
  {
    id: "m4",
    category: "matrix",
    difficulty: 2,
    prompt: "Hvilken brikke fullfører rutenettet?",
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
      "Prikken flytter seg ett hjørne med klokken for hvert steg (øverst venstre → øverst høyre → nederst høyre → nederst venstre → …). Etter nederst venstre går den tilbake til øverst venstre.",
  },
  {
    id: "m5",
    category: "matrix",
    difficulty: 3,
    prompt: "Hvilken brikke fullfører rutenettet?",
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
      "Tre regler gjelder samtidig: antall sider øker per rad (3→4→5), fargen endres per kolonne (fiolett, korall, mynte), og bare den tredje kolonnen er fylt. Svaret er en fylt myntegrønn femkant.",
  },
  {
    id: "m6",
    category: "matrix",
    difficulty: 3,
    prompt: "Hvilken brikke fullfører rutenettet?",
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
      "I hver rad er den tredje brikken de to første figurene lagt oppå hverandre. Sirkel + trekant gir den manglende brikken.",
  },

  /* ---------- Tallrekker (8) ---------- */
  {
    id: "s1",
    category: "series",
    difficulty: 1,
    prompt: "Hvilket tall kommer som det neste?  2, 4, 8, 16, …",
    options: textOpts(["20", "24", "32", "30"]),
    answer: 2,
    explanation: "Hvert tall dobles: 16 × 2 = 32.",
  },
  {
    id: "s2",
    category: "series",
    difficulty: 1,
    prompt: "Hvilket tall kommer som det neste?  3, 6, 9, 12, …",
    options: textOpts(["13", "14", "15", "18"]),
    answer: 2,
    explanation: "Legg til 3 hver gang: 12 + 3 = 15.",
  },
  {
    id: "s3",
    category: "series",
    difficulty: 2,
    prompt: "Hvilket tall kommer som det neste?  1, 1, 2, 3, 5, 8, …",
    options: textOpts(["11", "12", "13", "15"]),
    answer: 2,
    explanation: "Fibonacci — hvert tall er summen av de to forrige: 5 + 8 = 13.",
  },
  {
    id: "s4",
    category: "series",
    difficulty: 2,
    prompt: "Hvilket tall kommer som det neste?  2, 3, 5, 9, 17, …",
    options: textOpts(["25", "33", "31", "34"]),
    answer: 1,
    explanation: "Hvert tall er det dobbelte av det forrige minus én: 17 × 2 − 1 = 33.",
  },
  {
    id: "s5",
    category: "series",
    difficulty: 2,
    prompt: "Hvilket tall kommer som det neste?  1, 4, 9, 16, 25, …",
    options: textOpts(["30", "36", "35", "49"]),
    answer: 1,
    explanation: "Kvadrattall (1², 2², 3², …). Neste er 6² = 36.",
  },
  {
    id: "s6",
    category: "series",
    difficulty: 2,
    prompt: "Hvilket tall kommer som det neste?  81, 27, 9, 3, …",
    options: textOpts(["0", "1", "2", "1,5"]),
    answer: 1,
    explanation: "Del på 3 hvert steg: 3 ÷ 3 = 1.",
  },
  {
    id: "s7",
    category: "series",
    difficulty: 3,
    prompt: "Hvilket tall kommer som det neste?  2, 6, 12, 20, 30, …",
    options: textOpts(["40", "42", "36", "44"]),
    answer: 1,
    explanation: "Produkter av etterfølgende heltall (1·2, 2·3, 3·4, 4·5, 5·6). Neste er 6·7 = 42.",
  },
  {
    id: "s8",
    category: "series",
    difficulty: 3,
    prompt: "Hvilket tall kommer som det neste?  7, 10, 16, 28, …",
    options: textOpts(["46", "52", "40", "56"]),
    answer: 1,
    explanation: "Tillegget dobles hver gang (+3, +6, +12, +24): 28 + 24 = 52.",
  },

  /* ---------- Verbal (7) ---------- */
  {
    id: "v1",
    category: "verbal",
    difficulty: 1,
    prompt: "Fugl er til reir som bie er til …?",
    options: textOpts(["honning", "bikube", "blomst", "nett"]),
    answer: 1,
    explanation: "Et reir er der en fugl bor; en bikube er der en bie bor.",
  },
  {
    id: "v2",
    category: "verbal",
    difficulty: 1,
    prompt: "Varm er til kald som opp er til …?",
    options: textOpts(["høy", "ned", "topp", "over"]),
    answer: 1,
    explanation: "Forholdet er motsetninger. Det motsatte av «opp» er «ned».",
  },
  {
    id: "v3",
    category: "verbal",
    difficulty: 2,
    prompt: "Forfatter er til bok som komponist er til …?",
    options: textOpts(["piano", "orkester", "symfoni", "konsert"]),
    answer: 2,
    explanation: "En forfatter skaper en bok; en komponist skaper en symfoni.",
  },
  {
    id: "v4",
    category: "verbal",
    difficulty: 2,
    prompt: "Hvilket ord passer IKKE inn?",
    options: textOpts(["rose", "tulipan", "eik", "tusenfryd"]),
    answer: 2,
    explanation: "Rose, tulipan og tusenfryd er blomster; en eik er et tre.",
  },
  {
    id: "v5",
    category: "verbal",
    difficulty: 3,
    prompt: "Sparsommelig er til ødsel som sjenert er til …?",
    options: textOpts(["stille", "dristig", "svak", "beskjeden"]),
    answer: 1,
    explanation:
      "Sparsommelig og ødsel er motsetninger; det motsatte av sjenert er dristig.",
  },
  {
    id: "v6",
    category: "verbal",
    difficulty: 2,
    prompt: "Hvilket ord er mest det motsatte av «velvillig»?",
    options: textOpts(["gavmild", "grusom", "mild", "ærlig"]),
    answer: 1,
    explanation: "Velvillig betyr vennlig og godhjertet; det motsatte er grusom.",
  },
  {
    id: "v7",
    category: "verbal",
    difficulty: 3,
    prompt: "Strofe er til dikt som akt er til …?",
    options: textOpts(["skuespill", "scene", "skuespiller", "teater"]),
    answer: 0,
    explanation:
      "En strofe er en hoveddel av et dikt; en akt er en hoveddel av et skuespill.",
  },

  /* ---------- Logikk (6) ---------- */
  {
    id: "l1",
    category: "logic",
    difficulty: 1,
    prompt: "Alle katter er pattedyr. Findus er en katt. Derfor er Findus et …?",
    options: textOpts(["krypdyr", "pattedyr", "fugl", "fisk"]),
    answer: 1,
    explanation:
      "Hvis alle katter er pattedyr og Findus er en katt, må Findus være et pattedyr.",
  },
  {
    id: "l2",
    category: "logic",
    difficulty: 2,
    prompt:
      "Alle roser er blomster. Alle blomster trenger vann. Hva må være sant?",
    options: textOpts([
      "Alle blomster er roser",
      "Alle roser trenger vann",
      "Noen roser trenger ikke vann",
      "Bare roser trenger vann",
    ]),
    answer: 1,
    explanation:
      "Roser er blomster, og alle blomster trenger vann, så alle roser trenger vann.",
  },
  {
    id: "l3",
    category: "logic",
    difficulty: 2,
    prompt: "Tom er høyere enn Sam. Sam er høyere enn Bob. Hvem er lavest?",
    options: textOpts(["Tom", "Sam", "Bob", "Umulig å si"]),
    answer: 2,
    explanation: "Tom > Sam > Bob, så Bob er lavest.",
  },
  {
    id: "l4",
    category: "logic",
    difficulty: 3,
    prompt:
      "Hvis det regner, blir kampen avlyst. Kampen ble IKKE avlyst. Derfor …?",
    options: textOpts([
      "Det regnet",
      "Det regnet ikke",
      "Kampen ble utsatt",
      "Umulig å si",
    ]),
    answer: 1,
    explanation:
      "Hvis regn tvinger frem avlysning og det ikke ble avlyst, kan det ikke ha regnet (modus tollens).",
  },
  {
    id: "l5",
    category: "logic",
    difficulty: 3,
    prompt:
      "Noen kunstnere er drømmere. Alle drømmere er optimister. Hva må være sant?",
    options: textOpts([
      "Alle kunstnere er optimister",
      "Noen kunstnere er optimister",
      "Ingen kunstnere er optimister",
      "Alle optimister er kunstnere",
    ]),
    answer: 1,
    explanation:
      "Kunstnerne som er drømmere, må være optimister, så minst noen kunstnere er optimister.",
  },
  {
    id: "l6",
    category: "logic",
    difficulty: 2,
    prompt: "Ingen krypdyr har pels. Alle slanger er krypdyr. Derfor …?",
    options: textOpts([
      "Noen slanger har pels",
      "Ingen slanger har pels",
      "Alle slanger har pels",
      "Umulig å si",
    ]),
    answer: 1,
    explanation:
      "Slanger er krypdyr og ingen krypdyr har pels, så ingen slanger har pels.",
  },

  /* ---------- Romlig (3) ---------- */
  {
    id: "p1",
    category: "spatial",
    difficulty: 1,
    prompt: "Pilen roterer likt for hvert steg. Hva kommer som det neste?",
    grid: [arrow(0), arrow(45), arrow(90), arrow(135), null],
    gridCols: 5,
    options: glyphOpts([arrow(180), arrow(225), arrow(90), arrow(0)]),
    answer: 0,
    explanation: "Pilen dreier 45° med klokken for hvert steg: 135° + 45° = 180°.",
  },
  {
    id: "p2",
    category: "spatial",
    difficulty: 2,
    prompt: "Hver figur får én side til. Hva kommer som det neste?",
    grid: [poly(3), poly(4), poly(5), poly(6), null],
    gridCols: 5,
    options: glyphOpts([poly(7), poly(8), poly(6), poly(7, { fill: true })]),
    answer: 0,
    explanation: "Antall sider øker med én (3, 4, 5, 6). Neste figur har 7 sider.",
  },
  {
    id: "p3",
    category: "spatial",
    difficulty: 3,
    prompt: "To ting endrer seg for hvert steg. Hva kommer som det neste?",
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
      "To regler gjelder samtidig: antall prikker øker med én (1, 2, 3 → 4) og pilen dreier 90° med klokken (0°, 90°, 180° → 270°).",
  },
];

export const TOTAL_WEIGHT = QUESTIONS.reduce((s, q) => s + q.difficulty, 0);
