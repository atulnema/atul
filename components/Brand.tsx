import {
  OWL_BODY,
  OWL_EYES,
  OWL_VIEWBOX,
  WORDMARK_VIEWBOX,
  WORD_ALPHASTRIX,
  WORD_DIGITAL,
  WORD_DIGITAL_OFFSET,
} from "@/lib/brand";

/** The owl mark: steel outline with ember eyes. */
export function OwlMark({ className = "", glow = false }: { className?: string; glow?: boolean }) {
  return (
    <svg viewBox={OWL_VIEWBOX} className={className} aria-hidden>
      <path d={OWL_BODY} fill="#8A969A" fillRule="evenodd" />
      <path
        d={OWL_EYES}
        fill="#F47615"
        fillRule="evenodd"
        style={glow ? { filter: "drop-shadow(0 0 18px rgba(244,118,21,0.9))" } : undefined}
      />
    </svg>
  );
}

/** "ALPHASTRIX / DIGITAL" wordmark traced from the logo. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={WORDMARK_VIEWBOX} className={className} aria-hidden>
      <path d={WORD_ALPHASTRIX} fill="#E4E8E6" fillRule="evenodd" />
      <path
        d={WORD_DIGITAL}
        fill="#8A969A"
        fillRule="evenodd"
        transform={`translate(${WORD_DIGITAL_OFFSET.x} ${WORD_DIGITAL_OFFSET.y})`}
      />
    </svg>
  );
}

/** Horizontal lockup used in the navbar and footer. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`group inline-flex items-center gap-2.5 ${className}`}>
      <OwlMark className="h-9 w-auto transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
      <Wordmark className="h-[1.55rem] w-auto" />
      <span className="sr-only">Alphastrix Digital</span>
    </span>
  );
}
