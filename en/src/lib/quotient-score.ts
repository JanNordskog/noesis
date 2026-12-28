// Types and pure scoring for the self-assessments. Identical in every language edition;
// all text lives in ./quotients.

export const QUOTIENT_KEYS = ["eq", "sq", "aq", "mq", "pq", "tq"] as const;
export type QuotientKey = (typeof QUOTIENT_KEYS)[number];

export interface Statement {
  text: string;
  /** Agreeing often counts against the facet. */
  reversed?: boolean;
}

export interface Facet {
  name: string;
  /** Shown when this is the lowest facet. */
  tip: string;
  statements: Statement[];
}

export interface Quotient {
  code: string;
  /** Full name, used on cards and in tables. */
  name: string;
  /** One sentence for cards. */
  short: string;
  /** What it looks at, for the comparison table. */
  looksAt: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** Extra caution shown on the start screen and with the result. */
  caution?: string;
  /** Lower, middle and upper part of the scale. */
  bands: [Band, Band, Band];
  facets: [Facet, Facet, Facet];
  sections: { title: string; paragraphs: string[] }[];
  faq: { q: string; a: string }[];
}

export interface Band {
  label: string;
  text: string;
}

/** Answers from 1 (never) to 5 (almost always), keyed by statement id. */
export type QuotientAnswers = Record<string, number>;

export const slugFor = (key: QuotientKey) => `${key}-test`;
export const pathFor = (key: QuotientKey) => `/${slugFor(key)}`;
export const keyFromSlug = (slug: string) => QUOTIENT_KEYS.find((k) => slugFor(k) === slug);
export const storageKeyFor = (key: QuotientKey) => `noesis_q_${key}_v1`;

/** All statements in the order they are shown: one from each facet in turn. */
export function statementsOf(quotient: Quotient) {
  const rounds = Math.max(...quotient.facets.map((f) => f.statements.length));
  return Array.from({ length: rounds }, (_, round) =>
    quotient.facets.flatMap((facet, f) => {
      const statement = facet.statements[round];
      return statement ? [{ ...statement, id: `${f}-${round}`, facet: f }] : [];
    }),
  ).flat();
}

export interface QuotientScore {
  /** Share of the maximum on this person's own answers, 0 to 100. */
  percent: number;
  band: 0 | 1 | 2;
  facets: number[];
  /** Index of the lowest facet (the first one if several are equal). */
  lowest: number;
}

const isAnswer = (v: unknown): v is number => v === 1 || v === 2 || v === 3 || v === 4 || v === 5;

/** Null until every statement has an answer. */
export function scoreQuotient(quotient: Quotient, answers: QuotientAnswers): QuotientScore | null {
  const statements = statementsOf(quotient);
  if (!statements.every((s) => isAnswer(answers[s.id]))) return null;

  const percentOf = (list: typeof statements) => {
    const points = list.reduce((sum, s) => sum + (s.reversed ? 5 - answers[s.id] : answers[s.id] - 1), 0);
    return Math.round((points / (list.length * 4)) * 100);
  };
  const percent = percentOf(statements);
  const facets = quotient.facets.map((_, f) => percentOf(statements.filter((s) => s.facet === f)));

  return {
    percent,
    band: percent >= 70 ? 2 : percent >= 40 ? 1 : 0,
    facets,
    lowest: facets.indexOf(Math.min(...facets)),
  };
}
