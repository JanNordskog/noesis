import type { CategoryMeta } from "./types";

export const CATEGORIES: CategoryMeta[] = [
  {
    key: "matrix",
    label: "Abstrakt ræsonnement",
    blurb:
      "Visuelle matricer i Raven-stil. Find reglen, der fuldender mønsteret.",
    measures: "Flydende intelligens og mønstergenkendelse",
  },
  {
    key: "series",
    label: "Talrækker",
    blurb: "Find den skjulte regel i en række, og forudsig det næste tal.",
    measures: "Kvantitativt ræsonnement",
  },
  {
    key: "verbal",
    label: "Verbalt ræsonnement",
    blurb: "Analogier og sammenhænge mellem ord og begreber.",
    measures: "Sprogforståelse",
  },
  {
    key: "logic",
    label: "Logisk deduktion",
    blurb: "Drag den konklusion, der må følge af præmisserne.",
    measures: "Deduktiv logik",
  },
  {
    key: "spatial",
    label: "Rumligt ræsonnement",
    blurb: "Rotér og omform figurer i hovedet.",
    measures: "Rumlig visualisering",
  },
];

export const categoryMap = Object.fromEntries(
  CATEGORIES.map((c) => [c.key, c]),
) as Record<CategoryMeta["key"], CategoryMeta>;
