import type { CategoryMeta } from "./types";

export const CATEGORIES: CategoryMeta[] = [
  {
    key: "matrix",
    label: "Abstract Reasoning",
    blurb:
      "Raven's-style visual matrices — find the rule that completes the pattern.",
    measures: "Fluid intelligence & pattern induction",
    color: "var(--color-violet)",
  },
  {
    key: "series",
    label: "Number Series",
    blurb: "Infer the hidden rule in a sequence and predict what comes next.",
    measures: "Quantitative reasoning",
    color: "var(--color-coral)",
  },
  {
    key: "verbal",
    label: "Verbal Reasoning",
    blurb: "Analogies and relationships between words and concepts.",
    measures: "Verbal comprehension",
    color: "var(--color-mint)",
  },
  {
    key: "logic",
    label: "Logical Deduction",
    blurb: "Draw the conclusion that must follow from the premises.",
    measures: "Deductive logic",
    color: "var(--color-gold)",
  },
  {
    key: "spatial",
    label: "Spatial Reasoning",
    blurb: "Rotate and transform shapes in your mind's eye.",
    measures: "Spatial visualisation",
    color: "var(--color-grape)",
  },
];

export const categoryMap = Object.fromEntries(
  CATEGORIES.map((c) => [c.key, c]),
) as Record<CategoryMeta["key"], CategoryMeta>;
