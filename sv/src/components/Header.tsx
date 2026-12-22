import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { nav } from "@/lib/site";

export function Header() {
  return (
    <header className="relative z-20">
      <div className="container-x flex items-center justify-between gap-4 py-4">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex">
          {nav
            .filter((n) => n.href !== "/test")
            .map((n) => (
              <a
                key={n.href}
                href={`/sv${n.href}`}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-paper-deep hover:text-ink"
              >
                {n.label}
              </a>
            ))}
        </nav>
        <ButtonLink href="/test" size="md">
          Starta gratis test
        </ButtonLink>
      </div>
      <div className="container-x">
        <div className="h-px w-full bg-line" />
      </div>
    </header>
  );
}
