import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "border-accent bg-accent text-white hover:border-ink hover:bg-ink",
  secondary: "border-ink-soft bg-white text-ink hover:bg-paper-deep",
  ghost: "border-transparent bg-transparent text-ink hover:bg-paper-deep",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

const cx = (...c: (string | false | undefined)[]) =>
  c.filter(Boolean).join(" ");

const baseCls = (variant: Variant, size: Size, className?: string) =>
  cx(
    "inline-flex items-center justify-center gap-2 rounded-md border font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/30",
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
