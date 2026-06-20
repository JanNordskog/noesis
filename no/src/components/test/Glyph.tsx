/**
 * A composable SVG glyph renderer used for matrix & spatial questions.
 * A glyph is a stack of layers, each a simple primitive with transforms,
 * so we can encode genuine reasoning rules (rotation, count, sides, fill...).
 */

export type ThemeColor = "ink" | "violet" | "coral" | "mint" | "gold";

const COLORS: Record<ThemeColor, string> = {
  ink: "var(--color-grape)",
  violet: "var(--color-violet)",
  coral: "var(--color-coral)",
  mint: "var(--color-mint)",
  gold: "var(--color-gold)",
};

export type Shape =
  | "circle"
  | "square"
  | "triangle"
  | "diamond"
  | "poly"
  | "line"
  | "arrow"
  | "plus"
  | "dots"
  | "none";

export interface Layer {
  shape: Shape;
  sides?: number; // for poly
  rotate?: number; // degrees
  size?: number; // 0..1 (fraction of tile)
  fill?: boolean;
  color?: ThemeColor;
  count?: number; // for dots
  dx?: number; // -1..1 offset
  dy?: number;
  strokeWidth?: number;
}

export type GlyphSpec = Layer[] | null;

const C = 60; // center of 120-box

function renderLayer(layer: Layer, key: number) {
  const {
    shape,
    sides = 5,
    rotate = 0,
    size = 0.62,
    fill = false,
    color = "ink",
    count = 3,
    dx = 0,
    dy = 0,
    strokeWidth = 4,
  } = layer;
  const r = (size * 100) / 2;
  const stroke = COLORS[color];
  const common = {
    stroke,
    strokeWidth,
    fill: fill ? stroke : "none",
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
  };
  const cx = C + dx * 34;
  const cy = C + dy * 34;
  const transform = `rotate(${rotate} ${cx} ${cy})`;

  switch (shape) {
    case "circle":
      return <circle key={key} cx={cx} cy={cy} r={r} {...common} />;
    case "square":
      return (
        <rect
          key={key}
          x={cx - r}
          y={cy - r}
          width={r * 2}
          height={r * 2}
          rx={6}
          transform={transform}
          {...common}
        />
      );
    case "diamond":
      return (
        <polygon
          key={key}
          points={`${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`}
          {...common}
        />
      );
    case "triangle":
      return (
        <polygon
          key={key}
          points={polyAt(3, r, cx, cy, -90)}
          transform={transform}
          {...common}
        />
      );
    case "poly":
      return (
        <polygon key={key} points={polyAt(sides, r, cx, cy, -90)} transform={transform} {...common} />
      );
    case "line":
      return (
        <line
          key={key}
          x1={cx - r}
          y1={cy}
          x2={cx + r}
          y2={cy}
          transform={transform}
          {...common}
        />
      );
    case "plus":
      return (
        <path
          key={key}
          d={`M${cx} ${cy - r}V${cy + r}M${cx - r} ${cy}H${cx + r}`}
          transform={transform}
          {...common}
        />
      );
    case "arrow":
      return (
        <g key={key} transform={transform}>
          <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} {...common} />
          <path d={`M${cx + r - 12} ${cy - 9}L${cx + r} ${cy}L${cx + r - 12} ${cy + 9}`} {...common} fill="none" />
        </g>
      );
    case "dots": {
      const positions = dotPositions(count);
      return (
        <g key={key}>
          {positions.map(([px, py], i) => (
            <circle key={i} cx={C + px} cy={C + py} r={9} fill={stroke} />
          ))}
        </g>
      );
    }
    default:
      return null;
  }
}

function polyAt(sides: number, r: number, cx: number, cy: number, rot: number) {
  const pts: string[] = [];
  for (let i = 0; i < sides; i++) {
    const a = (rot + (360 / sides) * i) * (Math.PI / 180);
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(" ");
}

function dotPositions(n: number): [number, number][] {
  const map: Record<number, [number, number][]> = {
    1: [[0, 0]],
    2: [[-22, 0], [22, 0]],
    3: [[-26, 18], [0, -22], [26, 18]],
    4: [[-22, -22], [22, -22], [-22, 22], [22, 22]],
    5: [[-24, -24], [24, -24], [0, 0], [-24, 24], [24, 24]],
    6: [[-24, -22], [24, -22], [-24, 0], [24, 0], [-24, 22], [24, 22]],
  };
  return map[n] ?? map[3];
}

export function Glyph({
  spec,
  className = "h-full w-full",
}: {
  spec: GlyphSpec;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      {spec ? spec.map((l, i) => renderLayer(l, i)) : null}
    </svg>
  );
}
