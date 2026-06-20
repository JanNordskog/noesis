import type { CategoryMeta } from "./types";

export const CATEGORIES: CategoryMeta[] = [
  {
    key: "matrix",
    label: "Abstrakt resonnering",
    blurb:
      "Visuelle matriser i Raven-stil — finn regelen som fullfører mønsteret.",
    measures: "Flytende intelligens og mønstergjenkjenning",
    color: "var(--color-violet)",
  },
  {
    key: "series",
    label: "Tallrekker",
    blurb: "Finn den skjulte regelen i en rekke og forutsi neste tall.",
    measures: "Kvantitativ resonnering",
    color: "var(--color-coral)",
  },
  {
    key: "verbal",
    label: "Verbal resonnering",
    blurb: "Analogier og sammenhenger mellom ord og begreper.",
    measures: "Språkforståelse",
    color: "var(--color-mint)",
  },
  {
    key: "logic",
    label: "Logisk deduksjon",
    blurb: "Trekk konklusjonen som må følge av premissene.",
    measures: "Deduktiv logikk",
    color: "var(--color-gold)",
  },
  {
    key: "spatial",
    label: "Romlig resonnering",
    blurb: "Roter og transformer figurer i hodet.",
    measures: "Romlig visualisering",
    color: "var(--color-grape)",
  },
];

export const categoryMap = Object.fromEntries(
  CATEGORIES.map((c) => [c.key, c]),
) as Record<CategoryMeta["key"], CategoryMeta>;
