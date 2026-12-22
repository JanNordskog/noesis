import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/* ---- Category icons (hand-drawn, match the question families) ---- */

export function MatrixIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <rect x="3" y="3" width="6" height="6" rx="1.5" />
      <rect x="15" y="3" width="6" height="6" rx="1.5" />
      <rect x="3" y="15" width="6" height="6" rx="1.5" />
      <path d="M15 15h6v6h-6z" strokeDasharray="2 2.4" />
      <path d="M18 16.5v3M16.5 18h3" />
    </svg>
  );
}

export function SeriesIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M3 17c2-6 4-6 6 0s4 6 6 0 4-6 6 0" />
      <circle cx="3" cy="17" r="1" fill="currentColor" />
      <circle cx="21" cy="17" r="1" fill="currentColor" />
      <path d="M3 21h18" opacity="0.4" />
    </svg>
  );
}

export function VerbalIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M4 5h7v6H7l-3 3V5Z" />
      <path d="M13 9h7v6h-3l3 3-4-3h-3V9Z" />
    </svg>
  );
}

export function LogicIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <circle cx="8" cy="9" r="4.5" />
      <circle cx="15" cy="9" r="4.5" />
      <path d="M12 15.5V20M7 20h10" />
    </svg>
  );
}

export function SpatialIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" />
      <path d="M12 3v18M4 7.5l8 4.5 8-4.5" opacity="0.55" />
    </svg>
  );
}

/* ---- UI icons ---- */

export function ClockIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function CheckIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M4 12.5 9 17.5 20 6.5" />
    </svg>
  );
}

export function XIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function ArrowRightIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function SparkIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
    </svg>
  );
}

export function FreeIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 9.5c-.7-1.3-2-2-3.5-2-2 0-3.3 1.2-3.3 2.6 0 3.2 6.8 1.6 6.8 4.8 0 1.5-1.4 2.6-3.5 2.6-1.6 0-3-.8-3.6-2.1" />
      <path d="M12 5.5v13" opacity="0.5" />
    </svg>
  );
}

export function ShieldIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M12 3 5 6v5c0 4.2 2.9 7.7 7 9 4.1-1.3 7-4.8 7-9V6l-7-3Z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function ShareIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="17" cy="6" r="2.5" />
      <circle cx="17" cy="18" r="2.5" />
      <path d="M8.2 10.8 14.8 7.2M8.2 13.2l6.6 3.6" />
    </svg>
  );
}

export function RestartIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M3.5 12a8.5 8.5 0 1 0 2.5-6" />
      <path d="M5 4v4h4" />
    </svg>
  );
}
