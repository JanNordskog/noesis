import type { CategoryMeta } from "./types";

export const CATEGORIES: CategoryMeta[] = [
  {
    key: "matrix",
    label: "Abstrakt ræsonnement",
    blurb:
      "Visuelle matricer i Raven-stil – find reglen, der fuldender mønsteret.",
    measures: "Flydende intelligens og mønstergenkendelse",
    color: "var(--color-violet)",
  },
  {
    key: "series",
    label: "Talrækker",
    blurb: "Find den skjulte regel i en række, og forudsig det næste tal.",
    measures: "Kvantitativt ræsonnement",
    color: "var(--color-coral)",
  },
  {
    key: "verbal",
    label: "Verbalt ræsonnement",
    blurb: "Analogier og sammenhænge mellem ord og begreber.",
    measures: "Sprogforståelse",
    color: "var(--color-mint)",
  },
  {
    key: "logic",
    label: "Logisk deduktion",
    blurb: "Drag den konklusion, der må følge af præmisserne.",
    measures: "Deduktiv logik",
    color: "var(--color-gold)",
  },
  {
    key: "spatial",
    label: "Rumligt ræsonnement",
    blurb: "Rotér og omform figurer i hovedet.",
    measures: "Rumlig visualisering",
    color: "var(--color-grape)",
  },
];

export const categoryMap = Object.fromEntries(
  CATEGORIES.map((c) => [c.key, c]),
) as Record<CategoryMeta["key"], CategoryMeta>;
