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
    prompt: "Vilken bricka fullbordar rutnätet?",
    grid: [
      dots(1), dots(2), dots(3),
      dots(2), dots(3), dots(4),
      dots(3), dots(4), null,
    ],
    options: glyphOpts([dots(3), dots(4), dots(5), dots(6)]),
    answer: 2,
    explanation:
      "Antalet prickar ökar med ett åt höger och med ett nedåt, så brickan som saknas har 3 + 2 = 5 prickar.",
  },
  {
    id: "m2",
    category: "matrix",
    difficulty: 1,
    prompt: "Vilken bricka fullbordar rutnätet?",
    grid: [
      poly(3), poly(4), poly(5),
      poly(3), poly(4), poly(5),
      poly(3), poly(4), null,
    ],
    options: glyphOpts([poly(4), poly(5), poly(6), poly(3)]),
    answer: 1,
    explanation:
      "Varje kolumn lägger till en sida: triangel (3), fyrhörning (4), femhörning (5). Brickan som saknas är en femhörning.",
  },
  {
    id: "m3",
    category: "matrix",
    difficulty: 2,
    prompt: "Vilken bricka fullbordar rutnätet?",
    grid: [
      arrow(0), arrow(45), arrow(90),
      arrow(135), arrow(180), arrow(225),
      arrow(270), arrow(315), null,
    ],
    options: glyphOpts([arrow(0), arrow(45), arrow(180), arrow(270)]),
    answer: 0,
    explanation:
      "Läst från vänster till höger och uppifrån och ner roterar pilen 45° medurs för varje steg. Efter 315° är nästa 360° – den pekar åt höger igen.",
  },
  {
    id: "m4",
    category: "matrix",
    difficulty: 2,
    prompt: "Vilken bricka fullbordar rutnätet?",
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
      "Pricken flyttar sig ett hörn medurs för varje steg (uppe till vänster → uppe till höger → nere till höger → nere till vänster → …). Efter nere till vänster går den tillbaka till uppe till vänster.",
  },
  {
    id: "m5",
    category: "matrix",
    difficulty: 3,
    prompt: "Vilken bricka fullbordar rutnätet?",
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
      "Tre regler gäller samtidigt: antalet sidor ökar per rad (3→4→5), färgen ändras per kolumn (violett, korall, mint) och bara den tredje kolumnen är fylld. Svaret är en fylld mintgrön femhörning.",
  },
  {
    id: "m6",
    category: "matrix",
    difficulty: 3,
    prompt: "Vilken bricka fullbordar rutnätet?",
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
      "I varje rad är den tredje brickan de två första figurerna lagda ovanpå varandra. Cirkel + triangel ger brickan som saknas.",
  },

  /* ---------- Tallrekker (8) ---------- */
  {
    id: "s1",
    category: "series",
    difficulty: 1,
    prompt: "Vilket tal kommer härnäst? 2, 4, 8, 16, …",
    options: textOpts(["20", "24", "32", "30"]),
    answer: 2,
    explanation: "Varje tal dubblas: 16 × 2 = 32.",
  },
  {
    id: "s2",
    category: "series",
    difficulty: 1,
    prompt: "Vilket tal kommer härnäst? 3, 6, 9, 12, …",
    options: textOpts(["13", "14", "15", "18"]),
    answer: 2,
    explanation: "Lägg till 3 varje gång: 12 + 3 = 15.",
  },
  {
    id: "s3",
    category: "series",
    difficulty: 2,
    prompt: "Vilket tal kommer härnäst? 1, 1, 2, 3, 5, 8, …",
    options: textOpts(["11", "12", "13", "15"]),
    answer: 2,
    explanation: "Fibonacci – varje tal är summan av de två föregående: 5 + 8 = 13.",
  },
  {
    id: "s4",
    category: "series",
    difficulty: 2,
    prompt: "Vilket tal kommer härnäst? 2, 3, 5, 9, 17, …",
    options: textOpts(["25", "33", "31", "34"]),
    answer: 1,
    explanation: "Varje tal är det dubbla av det föregående minus ett: 17 × 2 − 1 = 33.",
  },
  {
    id: "s5",
    category: "series",
    difficulty: 2,
    prompt: "Vilket tal kommer härnäst? 1, 4, 9, 16, 25, …",
    options: textOpts(["30", "36", "35", "49"]),
    answer: 1,
    explanation: "Kvadrattal (1², 2², 3², …). Nästa är 6² = 36.",
  },
  {
    id: "s6",
    category: "series",
    difficulty: 2,
    prompt: "Vilket tal kommer härnäst? 81, 27, 9, 3, …",
    options: textOpts(["0", "1", "2", "1,5"]),
    answer: 1,
    explanation: "Dela med 3 varje steg: 3 ÷ 3 = 1.",
  },
  {
    id: "s7",
    category: "series",
    difficulty: 3,
    prompt: "Vilket tal kommer härnäst? 2, 6, 12, 20, 30, …",
    options: textOpts(["40", "42", "36", "44"]),
    answer: 1,
    explanation: "Produkter av på varandra följande heltal (1·2, 2·3, 3·4, 4·5, 5·6). Nästa är 6·7 = 42.",
  },
  {
    id: "s8",
    category: "series",
    difficulty: 3,
    prompt: "Vilket tal kommer härnäst? 7, 10, 16, 28, …",
    options: textOpts(["46", "52", "40", "56"]),
    answer: 1,
    explanation: "Ökningen dubblas varje gång (+3, +6, +12, +24): 28 + 24 = 52.",
  },

  /* ---------- Verbal (7) ---------- */
  {
    id: "v1",
    category: "verbal",
    difficulty: 1,
    prompt: "Fågel är till bo som bi är till …?",
    options: textOpts(["honung", "bikupa", "blomma", "nät"]),
    answer: 1,
    explanation: "Ett bo är där en fågel bor; en bikupa är där ett bi bor.",
  },
  {
    id: "v2",
    category: "verbal",
    difficulty: 1,
    prompt: "Varm är till kall som upp är till …?",
    options: textOpts(["hög", "ner", "topp", "över"]),
    answer: 1,
    explanation: "Sambandet är motsatser. Motsatsen till ”upp” är ”ner”.",
  },
  {
    id: "v3",
    category: "verbal",
    difficulty: 2,
    prompt: "Författare är till bok som kompositör är till …?",
    options: textOpts(["piano", "orkester", "symfoni", "konsert"]),
    answer: 2,
    explanation: "En författare skapar en bok; en kompositör skapar en symfoni.",
  },
  {
    id: "v4",
    category: "verbal",
    difficulty: 2,
    prompt: "Vilket ord passar INTE in?",
    options: textOpts(["ros", "tulpan", "ek", "tusensköna"]),
    answer: 2,
    explanation: "Ros, tulpan och tusensköna är blommor; en ek är ett träd.",
  },
  {
    id: "v5",
    category: "verbal",
    difficulty: 3,
    prompt: "Sparsam är till slösaktig som blyg är till …?",
    options: textOpts(["tyst", "djärv", "svag", "blygsam"]),
    answer: 1,
    explanation:
      "Sparsam och slösaktig är motsatser; motsatsen till blyg är djärv.",
  },
  {
    id: "v6",
    category: "verbal",
    difficulty: 2,
    prompt: "Vilket ord är mest motsatsen till ”välvillig”?",
    options: textOpts(["givmild", "grym", "mild", "ärlig"]),
    answer: 1,
    explanation: "Välvillig betyder vänlig och godhjärtad; motsatsen är grym.",
  },
  {
    id: "v7",
    category: "verbal",
    difficulty: 3,
    prompt: "Strof är till dikt som akt är till …?",
    options: textOpts(["pjäs", "scen", "skådespelare", "teater"]),
    answer: 0,
    explanation:
      "En strof är en huvuddel av en dikt; en akt är en huvuddel av en pjäs.",
  },

  /* ---------- Logikk (6) ---------- */
  {
    id: "l1",
    category: "logic",
    difficulty: 1,
    prompt: "Alla katter är däggdjur. Findus är en katt. Därför är Findus ett …?",
    options: textOpts(["kräldjur", "däggdjur", "fågel", "fisk"]),
    answer: 1,
    explanation:
      "Om alla katter är däggdjur och Findus är en katt, måste Findus vara ett däggdjur.",
  },
  {
    id: "l2",
    category: "logic",
    difficulty: 2,
    prompt:
      "Alla rosor är blommor. Alla blommor behöver vatten. Vad måste vara sant?",
    options: textOpts([
      "Alla blommor är rosor",
      "Alla rosor behöver vatten",
      "Några rosor behöver inte vatten",
      "Bara rosor behöver vatten",
    ]),
    answer: 1,
    explanation:
      "Rosor är blommor, och alla blommor behöver vatten, så alla rosor behöver vatten.",
  },
  {
    id: "l3",
    category: "logic",
    difficulty: 2,
    prompt: "Tom är längre än Sam. Sam är längre än Bob. Vem är kortast?",
    options: textOpts(["Tom", "Sam", "Bob", "Omöjligt att säga"]),
    answer: 2,
    explanation: "Tom > Sam > Bob, så Bob är kortast.",
  },
  {
    id: "l4",
    category: "logic",
    difficulty: 3,
    prompt:
      "Om det regnar blir matchen inställd. Matchen blev INTE inställd. Därför …?",
    options: textOpts([
      "Det regnade",
      "Det regnade inte",
      "Matchen sköts upp",
      "Omöjligt att säga",
    ]),
    answer: 1,
    explanation:
      "Om regn leder till att matchen ställs in och den inte ställdes in, kan det inte ha regnat (modus tollens).",
  },
  {
    id: "l5",
    category: "logic",
    difficulty: 3,
    prompt:
      "Några konstnärer är drömmare. Alla drömmare är optimister. Vad måste vara sant?",
    options: textOpts([
      "Alla konstnärer är optimister",
      "Några konstnärer är optimister",
      "Inga konstnärer är optimister",
      "Alla optimister är konstnärer",
    ]),
    answer: 1,
    explanation:
      "Konstnärerna som är drömmare måste vara optimister, så åtminstone några konstnärer är optimister.",
  },
  {
    id: "l6",
    category: "logic",
    difficulty: 2,
    prompt: "Inga kräldjur har päls. Alla ormar är kräldjur. Därför …?",
    options: textOpts([
      "Några ormar har päls",
      "Inga ormar har päls",
      "Alla ormar har päls",
      "Omöjligt att säga",
    ]),
    answer: 1,
    explanation:
      "Ormar är kräldjur och inga kräldjur har päls, så inga ormar har päls.",
  },

  /* ---------- Romlig (3) ---------- */
  {
    id: "p1",
    category: "spatial",
    difficulty: 1,
    prompt: "Pilen roterar lika mycket för varje steg. Vad kommer härnäst?",
    grid: [arrow(0), arrow(45), arrow(90), arrow(135), null],
    gridCols: 5,
    options: glyphOpts([arrow(180), arrow(225), arrow(90), arrow(0)]),
    answer: 0,
    explanation: "Pilen vrids 45° medurs för varje steg: 135° + 45° = 180°.",
  },
  {
    id: "p2",
    category: "spatial",
    difficulty: 2,
    prompt: "Varje figur får en sida till. Vad kommer härnäst?",
    grid: [poly(3), poly(4), poly(5), poly(6), null],
    gridCols: 5,
    options: glyphOpts([poly(7), poly(8), poly(6), poly(7, { fill: true })]),
    answer: 0,
    explanation: "Antalet sidor ökar med ett (3, 4, 5, 6). Nästa figur har 7 sidor.",
  },
  {
    id: "p3",
    category: "spatial",
    difficulty: 3,
    prompt: "Två saker ändras för varje steg. Vad kommer härnäst?",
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
      "Två regler gäller samtidigt: antalet prickar ökar med ett (1, 2, 3 → 4) och pilen vrids 90° medurs (0°, 90°, 180° → 270°).",
  },
];

