/**
 * Hand-built decorative SVGs — the "constellation mind" motif.
 * All colors reference theme vars so they re-theme automatically.
 */

export function ConstellationMind({
  className = "w-full h-auto",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 420 420" className={className} fill="none" aria-hidden>
      <defs>
        <radialGradient id="halo" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="var(--color-violet)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--color-violet)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="210" cy="200" r="190" fill="url(#halo)" />

      {/* orbits */}
      <g className="animate-spin-slow" style={{ transformOrigin: "210px 200px" }}>
        <ellipse cx="210" cy="200" rx="170" ry="92" stroke="var(--color-line)" strokeWidth="1.5" transform="rotate(18 210 200)" />
        <ellipse cx="210" cy="200" rx="150" ry="150" stroke="var(--color-line)" strokeWidth="1.5" />
        <ellipse cx="210" cy="200" rx="120" ry="168" stroke="var(--color-line)" strokeWidth="1.5" transform="rotate(-24 210 200)" />
      </g>

      {/* brain-as-network: stylised head profile from nodes */}
      <path
        d="M150 280c-34-8-56-40-52-78 3-30 24-52 52-62 14-30 46-50 84-46 46 5 80 42 80 88 0 12-3 23-8 33 6 8 9 18 8 28-2 24-22 41-46 41h-7c-9 14-25 22-43 20"
        stroke="var(--color-grape)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="var(--color-paper-deep)"
      />

      {/* internal network */}
      <g stroke="var(--color-violet)" strokeWidth="2" opacity="0.85">
        <path d="M150 200l40-26 38 22 34-30" />
        <path d="M168 248l30-28 44 18" />
        <path d="M190 174v74M228 196l14 52" />
        <path d="M150 200l18 48" />
      </g>

      {/* nodes */}
      <g>
        <Node x={150} y={200} c="var(--color-coral)" r={7} />
        <Node x={190} y={174} c="var(--color-violet)" r={6} />
        <Node x={228} y={196} c="var(--color-gold)" r={6} />
        <Node x={262} y={166} c="var(--color-mint)" r={7} />
        <Node x={168} y={248} c="var(--color-violet)" r={5} />
        <Node x={198} y={220} c="var(--color-mint)" r={5} />
        <Node x={242} y={248} c="var(--color-coral)" r={6} />
        <Node x={190} y={248} c="var(--color-gold)" r={4} />
      </g>

      {/* floating glyphs */}
      <g className="animate-float">
        <text x="318" y="118" fontSize="30" fontFamily="serif" fill="var(--color-violet)" fontWeight="700">?</text>
      </g>
      <g className="animate-float" style={{ animationDelay: "1.2s" }}>
        <rect x="74" y="118" width="26" height="26" rx="6" stroke="var(--color-coral)" strokeWidth="3" />
      </g>
      <g className="animate-float" style={{ animationDelay: "2.1s" }}>
        <path d="M330 300l8-14 8 14-8 6z" fill="var(--color-gold)" />
      </g>
    </svg>
  );
}

function Node({ x, y, c, r }: { x: number; y: number; c: string; r: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r + 3} fill="var(--color-paper)" />
      <circle cx={x} cy={y} r={r} fill={c} />
    </g>
  );
}

/** Soft blob used behind cards/sections. */
export function Blob({
  className = "",
  color = "var(--color-violet)",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <path
        fill={color}
        d="M44 -62C58 -52 71 -41 76 -27C81 -12 78 6 71 22C63 38 51 52 35 60C19 68 0 70 -19 66C-38 62 -57 52 -67 36C-77 20 -78 -2 -71 -20C-64 -38 -49 -52 -33 -62C-17 -72 0 -78 16 -76C32 -74 30 -72 44 -62Z"
        transform="translate(100 100)"
      />
    </svg>
  );
}

/** Tiny inline "stamp" used as a trust badge. */
export function FreeStamp({ className = "h-20 w-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <defs>
        <path id="ring" d="M50 50 m-37 0 a37 37 0 1 1 74 0 a37 37 0 1 1 -74 0" />
      </defs>
      <circle cx="50" cy="50" r="48" fill="var(--color-grape)" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="var(--color-gold)" strokeWidth="1.5" />
      <text fontSize="9" fontWeight="700" letterSpacing="3" fill="var(--color-gold)">
        <textPath href="#ring" startOffset="0%">
          · NO PAYWALL · NO SIGNUP · ALWAYS FREE
        </textPath>
      </text>
      <text x="50" y="46" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" fontFamily="serif">100%</text>
      <text x="50" y="60" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="2" fill="var(--color-coral)">FREE</text>
    </svg>
  );
}
