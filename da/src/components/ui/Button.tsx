import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-violet text-white border-ink shadow-[var(--shadow-pop-sm)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[var(--shadow-pop)]",
  secondary:
    "bg-paper text-ink border-ink shadow-[var(--shadow-pop-sm)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[var(--shadow-pop)]",
  ghost:
    "bg-transparent text-ink border-transparent hover:bg-paper-deep shadow-none",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

const cx = (...c: (string | false | undefined)[]) =>
  c.filter(Boolean).join(" ");

const baseCls = (variant: Variant, size: Size, className?: string) =>
  cx(
    "inline-flex items-center justify-center gap-2 rounded-full border-2 font-semibold tracking-tight transition-all duration-200 active:translate-x-0 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet/30",
    variants[variant],
    sizes[size],
    className,
  );

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
} & ComponentProps<typeof Link>) {
  return (
    <Link className={baseCls(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
} & ComponentProps<"button">) {
  return (
    <button className={baseCls(variant, size, className)} {...props}>
      {children}
    </button>
  );
}
