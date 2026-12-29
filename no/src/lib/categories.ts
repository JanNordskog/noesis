import type { CategoryMeta } from "./types";

export const CATEGORIES: CategoryMeta[] = [
  {
    key: "matrix",
    label: "Abstrakt resonnering",
    blurb:
      "Visuelle matriser i Raven-stil. Finn regelen som fullfører mønsteret.",
    measures: "Flytende intelligens og mønstergjenkjenning",
  },
  {
    key: "series",
    label: "Tallrekker",
    blurb: "Finn den skjulte regelen i en rekke og forutsi neste tall.",
    measures: "Kvantitativ resonnering",
  },
  {
    key: "verbal",
    label: "Verbal resonnering",
    blurb: "Analogier og sammenhenger mellom ord og begreper.",
    measures: "Språkforståelse",
  },
  {
    key: "logic",
    label: "Logisk deduksjon",
    blurb: "Trekk konklusjonen som må følge av premissene.",
    measures: "Deduktiv logikk",
  },
  {
    key: "spatial",
    label: "Romlig resonnering",
    blurb: "Roter og transformer figurer i hodet.",
    measures: "Romlig visualisering",
  },
];

export const categoryMap = Object.fromEntries(
  CATEGORIES.map((c) => [c.key, c]),
) as Record<CategoryMeta["key"], CategoryMeta>;
