/** Standard normal CDF (Abramowitz & Stegun 7.1.26). */
export function normalCdf(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989422804014327 * Math.exp(-(z * z) / 2);
  const p =
    d *
    t *
    (0.319381530 +
      t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z >= 0 ? 1 - p : p;
}

/** The range the test can report. */
export const IQ_MIN = 55;
export const IQ_MAX = 145;

/** Share of the population (0–100) expected to score below this IQ (mean 100, SD 15). */
export const percentBelow = (iq: number) => normalCdf((iq - 100) / 15) * 100;

export const scoreParams = () =>
  Array.from({ length: IQ_MAX - IQ_MIN + 1 }, (_, i) => ({ iq: String(IQ_MIN + i) }));
