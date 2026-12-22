import type { GlyphSpec } from "@/components/test/Glyph";

export type Category = "matrix" | "series" | "verbal" | "logic" | "spatial";

export interface TextOption {
  kind: "text";
  label: string;
}
export interface GlyphOption {
  kind: "glyph";
  spec: GlyphSpec;
}
export type Option = TextOption | GlyphOption;

export interface Question {
  id: string;
  category: Category;
  difficulty: 1 | 2 | 3;
  prompt: string;
  /** Optional visual stem: a matrix (9 cells, missing = null) or a sequence. */
  grid?: GlyphSpec[];
  gridCols?: number;
  options: Option[];
  answer: number; // index into options
  explanation: string;
}

export interface CategoryMeta {
  key: Category;
  label: string;
  blurb: string;
  measures: string;
  color: string; // theme color var
}
