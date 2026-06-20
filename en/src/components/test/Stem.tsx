import type { GlyphSpec } from "./Glyph";
import { Glyph } from "./Glyph";

/** Renders the visual stem of a question: a matrix (9 cells) or a sequence. */
export function Stem({
  grid,
  cols = 3,
}: {
  grid: GlyphSpec[];
  cols?: number;
}) {
  return (
    <div
      className="mx-auto grid w-fit gap-2.5"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {grid.map((spec, i) => (
        <Tile key={i} spec={spec} missing={spec === null} />
      ))}
    </div>
  );
}

function Tile({
  spec,
  missing,
  size = "h-[clamp(56px,18vw,84px)] w-[clamp(56px,18vw,84px)]",
}: {
  spec: GlyphSpec;
  missing?: boolean;
  size?: string;
}) {
  if (missing) {
    return (
      <div
        className={`${size} grid place-items-center rounded-xl border-2 border-dashed border-violet bg-violet/5`}
      >
        <span className="font-display text-2xl font-bold text-violet">?</span>
      </div>
    );
  }
  return (
    <div
      className={`${size} grid place-items-center rounded-xl border-2 border-line bg-white p-1.5`}
    >
      <Glyph spec={spec} />
    </div>
  );
}
