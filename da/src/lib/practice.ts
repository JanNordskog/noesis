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
      "Undersøg ét træk ad gangen – form, antal, størrelse, rotation, farve, position. Find ud af, hvad der ændrer sig hen ad hver række, så ned ad hver kolonne, og forudsig den manglende brik.",
    tips: [
      "Læs rækkerne fra venstre mod højre først, så kolonnerne oppefra og ned.",
      "Isolér ét træk (f.eks. kun farve), og se bort fra resten et øjeblik.",
      "Svære gitre har to-tre regler på samme tid – hold styr på dem hver for sig.",
    ],
  },
  series: {
    category: "series",
    intro:
      "Se på forskellene mellem tallene. Er det et fast trin, en multiplikation, vokser forskellene selv, eller er det en kendt række (kvadrattal, fordobling, Fibonacci, fakultet)?",
    tips: [
      "Skriv forskellen ned mellem hvert par af tal – den afslører som regel reglen.",
      "Vokser tallene hurtigt, så prøv forhold (÷) i stedet for forskelle.",
      "Lær klassikerne: kvadrattal 1·4·9·16, fordobling, Fibonacci, fakultet.",
    ],
  },
  verbal: {
    category: "verbal",
    intro:
      "Sæt ord på den præcise sammenhæng i det første par – del til helhed, modsætning, skaber til værk, erhverv til sted – og brug samme sammenhæng på det andet par.",
    tips: [
      "Sig sammenhængen højt som en sætning: »En rede er der, hvor en fugl bor.«",
      "Ved »passer ikke ind« skal du finde den ene kategori, som de tre andre deler.",
      "Pas på næsten rigtige svar – vælg det nærmeste og mest præcise.",
    ],
  },
  logic: {
    category: "logic",
    intro:
      "Behandl hver præmis som strengt sand, og godtag kun en konklusion, der SKAL følge. Vær omhyggelig med »alle«, »nogle« og »ingen« – og tilføj aldrig viden udefra.",
    tips: [
      "»Nogle« betyder aldrig »alle«, og »alle« kan ikke vendes om.",
      "Kæd regler sammen: hvis A→B og B→C, så A→C.",
      "Modus tollens: hvis P→Q, og Q er falsk, må P være falsk.",
    ],
  },
  spatial: {
    category: "spatial",
    intro:
      "Forestil dig, at figuren bevæger sig – rotér den i lige store trin, eller følg ét punkt, mens det går rundt om formen. Bestem trinstørrelse og retning, før du vælger.",
    tips: [
      "Bestem rotationstrinnet (45°, 90°…) og retningen (med eller mod uret) først.",
      "Ved »passer ikke ind« kan du rotere hver figur i hovedet for at se, hvilken der ikke stemmer.",
      "Tæl hjørner eller sider for at fange regler, der ændrer formen.",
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
    prompt: "Hvilken brik fuldender gitteret?",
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
      "Kun én ting ændrer sig her: Cirklen bliver større mod højre. Den manglende brik er den største cirkel.",
  },
  {
    id: "pm2",
    category: "matrix",
    difficulty: 1,
    prompt: "Hvilken brik fuldender gitteret?",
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
      "Farven skifter efter kolonne: violet, koral, mint. Den manglende brik er en mintgrøn cirkel.",
  },
  {
    id: "pm3",
    category: "matrix",
    difficulty: 2,
    prompt: "Hvilken brik fuldender gitteret?",
    grid: [
      arrow(0), arrow(90), arrow(180),
      arrow(270), arrow(0), arrow(90),
      arrow(180), arrow(270), null,
    ],
    options: glyphOpts([arrow(0), arrow(90), arrow(180), arrow(270)]),
    answer: 0,
    explanation:
      "Læst i rækkefølge drejer pilen 90° med uret for hvert trin. Efter 270° går den tilbage til 0° (peger mod højre).",
  },
  {
    id: "pm4",
    category: "matrix",
    difficulty: 2,
    prompt: "Hvilken brik fuldender gitteret?",
    grid: [
      poly(3), poly(3), poly(3),
      poly(4), poly(4), poly(4),
      poly(5), poly(5), null,
    ],
    options: glyphOpts([poly(5), poly(4), poly(6), poly(3)]),
    answer: 0,
    explanation:
      "Denne gang går reglen ned ad kolonnerne: Hver række får en side mere (3 → 4 → 5). Den manglende brik er en femkant.",
  },
  {
    id: "pm5",
    category: "matrix",
    difficulty: 3,
    prompt: "Hvilken brik fuldender gitteret?",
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
      "To regler på samme tid: Antallet af sider øges hen ad hver række (3, 4, 5), og kun den midterste række er udfyldt. Svaret er en femkant med omrids.",
  },

  /* ---- tallrekker (5) ---- */
  {
    id: "ps1",
    category: "series",
    difficulty: 1,
    prompt: "Hvad kommer som det næste? 5, 10, 15, 20, …",
    options: textOpts(["22", "24", "25", "30"]),
    answer: 2,
    explanation: "Læg 5 til hver gang: 20 + 5 = 25.",
  },
  {
    id: "ps2",
    category: "series",
    difficulty: 2,
    prompt: "Hvad kommer som det næste? 1, 2, 4, 7, 11, …",
    options: textOpts(["14", "15", "16", "18"]),
    answer: 2,
    explanation: "Forskellen øges med én hver gang (+1, +2, +3, +4, +5): 11 + 5 = 16.",
  },
  {
    id: "ps3",
    category: "series",
    difficulty: 2,
    prompt: "Hvad kommer som det næste? 3, 9, 27, 81, …",
    options: textOpts(["108", "162", "243", "324"]),
    answer: 2,
    explanation: "Gang med 3 for hvert trin: 81 × 3 = 243.",
  },
  {
    id: "ps4",
    category: "series",
    difficulty: 3,
    prompt: "Hvad kommer som det næste? 1, 2, 6, 24, 120, …",
    options: textOpts(["240", "600", "720", "840"]),
    answer: 2,
    explanation: "Gang med 2, så 3, så 4, så 5, så 6 (fakultet): 120 × 6 = 720.",
  },
  {
    id: "ps5",
    category: "series",
    difficulty: 2,
    prompt: "Hvilket bogstav kommer som det næste? B, D, G, K, …",
    options: textOpts(["N", "O", "P", "Q"]),
    answer: 2,
    explanation:
      "Trinnet øges med én hver gang (+2, +3, +4, +5): B→D→G→K→P. Svaret er P.",
  },

  /* ---- verbal (5) ---- */
  {
    id: "pv1",
    category: "verbal",
    difficulty: 1,
    prompt: "Hvalp er til hund som killing er til …?",
    options: textOpts(["mus", "kat", "kæledyr", "killing"]),
    answer: 1,
    explanation: "En hvalp er en ung hund; en killing er en ung kat.",
  },
  {
    id: "pv2",
    category: "verbal",
    difficulty: 1,
    prompt: "Dag er til nat som sommer er til …?",
    options: textOpts(["forår", "varm", "vinter", "årstid"]),
    answer: 2,
    explanation: "Sammenhængen er modsætninger; det modsatte af sommer er vinter.",
  },
  {
    id: "pv3",
    category: "verbal",
    difficulty: 2,
    prompt: "Læge er til hospital som lærer er til …?",
    options: textOpts(["elev", "skole", "bog", "time"]),
    answer: 1,
    explanation: "En læge arbejder på et hospital; en lærer arbejder på en skole.",
  },
  {
    id: "pv4",
    category: "verbal",
    difficulty: 2,
    prompt: "Hvilket ord passer IKKE ind?",
    options: textOpts(["æble", "banan", "gulerod", "drue"]),
    answer: 2,
    explanation: "Æble, banan og drue er frugter; en gulerod er en grøntsag.",
  },
  {
    id: "pv5",
    category: "verbal",
    difficulty: 3,
    prompt: "Hvilket ord ligger tættest på »enorm« i betydning?",
    options: textOpts(["lillebitte", "kæmpestor", "smal", "kort"]),
    answer: 1,
    explanation: "»Enorm« betyder meget stor – det nærmeste er »kæmpestor«.",
  },

  /* ---- logikk (5) ---- */
  {
    id: "pl1",
    category: "logic",
    difficulty: 1,
    prompt: "Alle fugle har fjer. En rødhals er en fugl. Så en rødhals har …?",
    options: textOpts(["skæl", "fjer", "pels", "finner"]),
    answer: 1,
    explanation: "Hvis alle fugle har fjer, og en rødhals er en fugl, har en rødhals fjer.",
  },
  {
    id: "pl2",
    category: "logic",
    difficulty: 2,
    prompt:
      "Anna sidder til venstre for Ben. Ben sidder til venstre for Cara. Hvem sidder længst til højre?",
    options: textOpts(["Anna", "Ben", "Cara", "Umuligt at sige"]),
    answer: 2,
    explanation:
      "Rækkefølgen fra venstre er Anna, Ben, Cara – så Cara sidder længst til højre.",
  },
  {
    id: "pl3",
    category: "logic",
    difficulty: 2,
    prompt: "Hvis alarmen lyder, går alle ud. Ingen gik ud. Derfor …?",
    options: textOpts([
      "Alarmen lød",
      "Alarmen lød ikke",
      "Alle gik ud",
      "Umuligt at sige",
    ]),
    answer: 1,
    explanation:
      "Hvis alarmen får alle til at gå ud, og ingen gik ud, kan alarmen ikke have lydt (modus tollens).",
  },
  {
    id: "pl4",
    category: "logic",
    difficulty: 2,
    prompt: "Nogle biler er røde. Alle røde ting er synlige. Hvad må være sandt?",
    options: textOpts([
      "Alle biler er synlige",
      "Nogle biler er synlige",
      "Ingen biler er synlige",
      "Alle synlige ting er biler",
    ]),
    answer: 1,
    explanation:
      "De biler, der er røde, må være synlige, så mindst nogle biler er synlige.",
  },
  {
    id: "pl5",
    category: "logic",
    difficulty: 3,
    prompt: "Alle kvadrater er rektangler. Ingen rektangler er runde. Derfor …?",
    options: textOpts([
      "Nogle kvadrater er runde",
      "Ingen kvadrater er runde",
      "Alle rektangler er kvadrater",
      "Umuligt at sige",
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
    prompt: "Pilen drejer lige meget for hvert trin. Hvad kommer som det næste?",
    grid: [arrow(0), arrow(90), arrow(180), null],
    gridCols: 4,
    options: glyphOpts([arrow(270), arrow(0), arrow(90), arrow(180)]),
    answer: 0,
    explanation: "Pilen drejer 90° med uret for hvert trin: 180° + 90° = 270°.",
  },
  {
    id: "pp2",
    category: "spatial",
    difficulty: 1,
    prompt: "Hver figur mister en side. Hvad kommer som det næste?",
    grid: [poly(6), poly(5), poly(4), null],
    gridCols: 4,
    options: glyphOpts([poly(3), poly(4), poly(5), poly(3, { fill: true })]),
    answer: 0,
    explanation: "Antallet af sider falder med én (6, 5, 4). Den næste figur er en trekant (3).",
  },
  {
    id: "pp3",
    category: "spatial",
    difficulty: 2,
    prompt: "Prikken flytter sig rundt i hjørnerne. Hvad kommer som det næste?",
    grid: [corner(...TL), corner(...TR), corner(...BR), null],
    gridCols: 4,
    options: glyphOpts([corner(...BL), corner(...TL), corner(...TR), corner(...BR)]),
    answer: 0,
    explanation:
      "Prikken flytter sig ét hjørne med uret for hvert trin (øverst til venstre → øverst til højre → nederst til højre → nederst til venstre).",
  },
  {
    id: "pp4",
    category: "spatial",
    difficulty: 2,
    prompt: "Hvad kommer som det næste?",
    grid: [circle(0.3), circle(0.45), circle(0.6), null],
    gridCols: 4,
    options: glyphOpts([
      circle(0.75),
      circle(0.6),
      circle(0.45),
      circle(0.75, { fill: true }),
    ]),
    answer: 0,
    explanation: "Cirklen vokser lige meget for hvert trin, så den næste er endnu større.",
  },
];

export function practiceByCategory(cat: Category): Question[] {
  return PRACTICE_QUESTIONS.filter((q) => q.category === cat);
}
