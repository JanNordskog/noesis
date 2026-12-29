import type { CategoryMeta } from "./types";

export const CATEGORIES: CategoryMeta[] = [
  {
    key: "matrix",
    label: "Abstrakt resonemang",
    blurb:
      "Visuella matriser i Raven-stil. Hitta regeln som fullbordar mönstret.",
    measures: "Flytande intelligens och mönsterigenkänning",
  },
  {
    key: "series",
    label: "Talserier",
    blurb: "Hitta den dolda regeln i en serie och förutse nästa tal.",
    measures: "Kvantitativt resonemang",
  },
  {
    key: "verbal",
    label: "Verbalt resonemang",
    blurb: "Analogier och samband mellan ord och begrepp.",
    measures: "Språkförståelse",
  },
  {
    key: "logic",
    label: "Logisk slutledning",
    blurb: "Dra slutsatsen som måste följa av premisserna.",
    measures: "Deduktiv logik",
  },
  {
    key: "spatial",
    label: "Rumsligt resonemang",
    blurb: "Rotera och förändra figurer i huvudet.",
    measures: "Rumslig visualisering",
  },
];

export const categoryMap = Object.fromEntries(
  CATEGORIES.map((c) => [c.key, c]),
) as Record<CategoryMeta["key"], CategoryMeta>;
