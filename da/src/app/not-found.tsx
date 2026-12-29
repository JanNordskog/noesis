import { ButtonLink } from "@/components/ui/Button";
import { Mark } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <section className="container-x flex flex-col items-center py-24 text-center">
      <Mark className="h-16 w-16" />
      <p className="mt-6 font-display text-6xl font-bold text-accent">404</p>
      <h1 className="mt-2 font-display text-2xl font-bold">
        Dette mønster har ingen løsning.
      </h1>
      <p className="mt-3 max-w-sm text-ink-soft">
        Linket kan være forkert, eller siden kan være flyttet.
      </p>
      <div className="mt-7 flex gap-3">
        <ButtonLink href="/test">Tag testen</ButtonLink>
        <ButtonLink href="/" variant="secondary">
          Til forsiden
        </ButtonLink>
      </div>
    </section>
  );
}
