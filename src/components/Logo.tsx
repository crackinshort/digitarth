type Props = { className?: string; variant?: "A" | "B" | "C" };

/** A: Wordmark only  -  "digitarth." with coral dot */
export function WordmarkOnly({ className }: { className?: string }) {
  return (
    <span className={`font-semibold text-xl tracking-tight ${className ?? ""}`}>
      <span style={{ color: "var(--ink)" }}>digit</span>
      <span style={{ color: "var(--teal)" }}>arth</span>
      <span style={{ color: "var(--coral)" }}>.</span>
    </span>
  );
}

/** B: Devanagari + Latin lockup */
export function DevanagariLockup({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <span
        className="inline-flex items-center justify-center h-9 w-9 rounded-xl text-white font-semibold text-lg"
        style={{ background: "var(--coral)" }}
      >
        दि
      </span>
      <span className="font-semibold text-lg tracking-tight leading-none">
        <span style={{ color: "var(--ink)" }}>digit</span>
        <span style={{ color: "var(--teal)" }}>arth</span>
        <br />
        <span className="text-xs font-normal" style={{ color: "var(--teal-700)" }}>
          दिजिटार्थ फाउंडेशन
        </span>
      </span>
    </span>
  );
}

/** C: Abstract diya  -  a flame on a dot, in coral + teal */
export function DiyaMark({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
        {/* diya base */}
        <path
          d="M6 28 Q 20 36 34 28 Q 30 32 20 32 Q 10 32 6 28 Z"
          fill="var(--teal)"
        />
        {/* flame */}
        <path
          d="M20 8 C 24 14 25 18 22 22 C 24 20 24 24 20 25 C 16 24 16 20 18 22 C 15 18 16 14 20 8 Z"
          fill="var(--coral)"
        />
        {/* highlight on flame */}
        <path
          d="M20 12 C 21 15 21 18 20 20 C 19 18 19 15 20 12 Z"
          fill="var(--mustard)"
        />
      </svg>
      <span className="font-semibold text-lg tracking-tight">
        <span style={{ color: "var(--ink)" }}>digit</span>
        <span style={{ color: "var(--teal)" }}>arth</span>
      </span>
    </span>
  );
}

export default function Logo({ className, variant = "A" }: Props) {
  if (variant === "A") return <WordmarkOnly className={className} />;
  if (variant === "B") return <DevanagariLockup className={className} />;
  return <DiyaMark className={className} />;
}
