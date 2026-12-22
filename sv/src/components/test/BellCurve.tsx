/** Normal distribution curve with a marker at the user's IQ and an optional
 *  shaded "likely range" (confidence) band. */
export function BellCurve({
  iq,
  ciLow,
  ciHigh,
}: {
  iq: number;
  ciLow?: number;
  ciHigh?: number;
}) {
  const W = 460;
  const H = 150;
  const padX = 20;
  const minIq = 55;
  const maxIq = 145;
  const clampIq = (v: number) => Math.max(minIq, Math.min(maxIq, v));
  const xFor = (v: number) =>
    padX + ((clampIq(v) - minIq) / (maxIq - minIq)) * (W - padX * 2);
  const yFor = (v: number) => {
    const z = (v - 100) / 15;
    const d = Math.exp(-(z * z) / 2);
    return H - 18 - d * (H - 40);
  };

  const pts: string[] = [];
  for (let v = minIq; v <= maxIq; v += 2) pts.push(`${xFor(v)},${yFor(v)}`);
  const area = `M${xFor(minIq)},${H - 18} L${pts.join(" L")} L${xFor(maxIq)},${H - 18} Z`;

  const markX = xFor(iq);
  const markY = yFor(clampIq(iq));
  const hasBand = ciLow != null && ciHigh != null;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Var ${iq} ligger på normalfördelningen`}>
      <defs>
        <linearGradient id="bell" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--color-violet)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--color-violet)" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#bell)" />
      {/* likely-range band */}
      {hasBand && (
        <rect
          x={xFor(ciLow)}
          y={10}
          width={Math.max(2, xFor(ciHigh) - xFor(ciLow))}
          height={H - 28}
          fill="var(--color-coral)"
          opacity={0.12}
        />
      )}
      <polyline points={pts.join(" ")} fill="none" stroke="var(--color-violet)" strokeWidth={2.5} />
      {/* axis ticks */}
      {[70, 85, 100, 115, 130].map((t) => (
        <g key={t}>
          <line x1={xFor(t)} y1={H - 18} x2={xFor(t)} y2={H - 13} stroke="var(--color-line)" strokeWidth={1.5} />
          <text x={xFor(t)} y={H - 3} textAnchor="middle" fontSize={9} fill="var(--color-ink-soft)" fontWeight={600}>
            {t}
          </text>
        </g>
      ))}
      <line x1={padX} y1={H - 18} x2={W - padX} y2={H - 18} stroke="var(--color-line)" strokeWidth={1.5} />
      {/* marker */}
      <line x1={markX} y1={markY - 4} x2={markX} y2={H - 18} stroke="var(--color-coral)" strokeWidth={2.5} strokeDasharray="3 3" />
      <circle cx={markX} cy={markY - 4} r={6} fill="var(--color-coral)" stroke="#fff" strokeWidth={2} />
      <g transform={`translate(${Math.max(24, Math.min(W - 24, markX))}, ${markY - 16})`}>
        <rect x={-18} y={-15} width={36} height={20} rx={6} fill="var(--color-grape)" />
        <text x={0} y={-1} textAnchor="middle" fontSize={11} fontWeight={800} fill="#fff">
          {iq}
        </text>
      </g>
    </svg>
  );
}
