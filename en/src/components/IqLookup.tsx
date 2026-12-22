"use client";

import { useState } from "react";
import { BellCurve } from "@/components/test/BellCurve";
import { IQ_MAX, IQ_MIN, percentBelow } from "@/lib/iq";

export function IqLookup() {
  const [iq, setIq] = useState(115);
  const below = percentBelow(iq);
  const top = 100 - below;
  const share = iq >= 100 ? top : below;
  const pct = (n: number) =>
    n.toLocaleString("en-GB", { maximumFractionDigits: n < 1 || n > 99 ? 1 : 0 });

  return (
    <div className="rounded-[var(--radius-card)] border-2 border-ink bg-white p-6 shadow-[var(--shadow-pop)] sm:p-8">
      <label htmlFor="iq" className="font-display text-lg font-bold">
        Pick an IQ score: <output className="text-violet">{iq}</output>
      </label>
      <input
        id="iq"
        type="range"
        min={IQ_MIN}
        max={IQ_MAX}
        value={iq}
        onChange={(e) => setIq(Number(e.target.value))}
        className="mt-4 h-8 w-full cursor-pointer accent-violet"
      />
      <BellCurve iq={iq} />
      <p className="mt-3 text-center text-lg">
        An IQ of <strong>{iq}</strong> is higher than{" "}
        <strong className="text-violet">{pct(below)}%</strong> of the population.
      </p>
      <p className="mt-1 text-center text-sm text-ink-soft">
        About 1 in {Math.max(2, Math.round(100 / share)).toLocaleString("en-GB")}{" "}
        score {iq >= 100 ? "this high or higher" : "this low or lower"}.
      </p>
    </div>
  );
}
