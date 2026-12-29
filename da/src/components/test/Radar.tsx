import type { CategoryScore } from "@/lib/scoring";

/** Pentagon radar chart of the five category scores (0–100%). */
export function Radar({ data }: { data: CategoryScore[] }) {
  const size = 280;
  const c = size / 2;
  const R = 104;
  const n = data.length;

  const pt = (i: number, r: number) => {
    const a = (-90 + (360 / n) * i) * (Math.PI / 180);
    return [c + r * Math.cos(a), c + r * Math.sin(a)] as const;
  };

  const rings = [0.25, 0.5, 0.75, 1];
  const valuePoly = data
    .map((d, i) => pt(i, (Math.max(6, d.percent) / 100) * R).join(","))
    .join(" ");

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="h-auto w-full max-w-sm" role="img" aria-label="Diagram over point pr. kategori">
      {/* grid rings */}
      {rings.map((ring) => (
        <polygon
          key={ring}
          points={data.map((_, i) => pt(i, ring * R).join(",")).join(" ")}
          fill="none"
          stroke="var(--color-line)"
          strokeWidth={1}
        />
      ))}
      {/* spokes */}
      {data.map((_, i) => {
        const [x, y] = pt(i, R);
        return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="var(--color-line)" strokeWidth={1} />;
      })}
      {/* value area */}
      <polygon points={valuePoly} fill="var(--color-accent)" fillOpacity={0.22} stroke="var(--color-accent)" strokeWidth={2.5} strokeLinejoin="round" />
      {/* value dots + labels */}
      {data.map((d, i) => {
        const [x, y] = pt(i, (Math.max(6, d.percent) / 100) * R);
        const [lx, ly] = pt(i, R + 22);
        return (
          <g key={d.key}>
            <circle cx={x} cy={y} r={4.5} fill="var(--color-accent)" stroke="#fff" strokeWidth={1.5} />
            <text
              x={lx}
              y={ly}
              textAnchor={lx > c + 5 ? "start" : lx < c - 5 ? "end" : "middle"}
              dominantBaseline="middle"
              fontSize={10.5}
              fontWeight={700}
              fill="var(--color-ink-soft)"
            >
              {d.label.split(" ")[0]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
