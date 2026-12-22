import Link from "next/link";

/** The Noēsis mark: a constellation "node" enclosed in a thinking orbit. */
export function Mark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label="Noēsis"
      fill="none"
    >
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="13"
        fill="var(--color-grape)"
      />
      {/* orbit */}
      <ellipse
        cx="24"
        cy="24"
        rx="15.5"
        ry="9"
        stroke="var(--color-violet)"
        strokeWidth="1.6"
        transform="rotate(-28 24 24)"
        opacity="0.8"
      />
      {/* constellation forming an abstract N */}
      <path
        d="M16 32V16l16 16V16"
        stroke="#FBF8F1"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="3" fill="var(--color-coral)" />
      <circle cx="32" cy="32" r="3" fill="var(--color-mint)" />
      <circle cx="32" cy="16" r="2.4" fill="var(--color-gold)" />
      <circle cx="16" cy="32" r="2.4" fill="var(--color-gold)" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="Noēsis home"
    >
      <Mark className="h-9 w-9 transition-transform duration-300 group-hover:-rotate-6" />
      <span className="font-display text-2xl font-semibold tracking-tight text-ink">
        No<span className="text-violet">ē</span>sis
      </span>
    </Link>
  );
}
