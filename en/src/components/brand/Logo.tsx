import Link from "next/link";

/** The Noēsis mark: an N on a blue tile. */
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
        rx="8"
        fill="var(--color-accent)"
      />
      <path
        d="M16 32V16l16 16V16"
        stroke="#fff"
        strokeWidth="4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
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
      <Mark className="h-9 w-9" />
      <span className="font-display text-2xl font-semibold tracking-tight text-ink">
        Noēsis
      </span>
    </Link>
  );
}
