import { ButtonLink } from "@/components/ui/Button";
import { Mark } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <section className="container-x flex flex-col items-center py-24 text-center">
      <Mark className="h-16 w-16 animate-float" />
      <p className="mt-6 font-display text-6xl font-black text-violet">404</p>
      <h1 className="mt-2 font-display text-2xl font-bold">
        This pattern has no solution.
      </h1>
      <p className="mt-3 max-w-sm text-ink-soft">
        The page you&apos;re looking for isn&apos;t here — but your IQ test is.
      </p>
      <div className="mt-7 flex gap-3">
        <ButtonLink href="/test">Take the test</ButtonLink>
        <ButtonLink href="/" variant="secondary">
          Go home
        </ButtonLink>
      </div>
    </section>
  );
}
