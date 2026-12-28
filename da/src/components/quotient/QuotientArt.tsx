import { ART, artMarkup } from "@/lib/quotient-art";
import type { QuotientKey } from "@/lib/quotient-score";

/** Decorative drawing for one self-assessment, on its own coloured panel. */
export function QuotientArt({ quotientKey, className = "" }: { quotientKey: QuotientKey; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`[&>svg]:h-full [&>svg]:w-full ${className}`}
      style={{ background: ART[quotientKey].panel }}
      // The markup is a constant in our own code, never user input.
      dangerouslySetInnerHTML={{ __html: artMarkup(quotientKey) }}
    />
  );
}
