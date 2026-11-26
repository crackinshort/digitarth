import type { Metadata } from "next";
import { WordmarkOnly, DevanagariLockup, DiyaMark } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Brand variants — Digitarth Foundation",
};

const variants = [
  {
    key: "A",
    name: "Option A — Wordmark only",
    Comp: WordmarkOnly,
    note: "Just the word. Typographic, minimal. Works at any size with no icon.",
  },
  {
    key: "B",
    name: "Option B — Devanagari lockup",
    Comp: DevanagariLockup,
    note: "Hindi दि glyph in a coral tile + Latin wordmark + Devanagari sub-line. Bilingual, Indian.",
  },
  {
    key: "C",
    name: "Option C — Diya mark",
    Comp: DiyaMark,
    note: "A diya (lamp) — knowledge lighting up Bharat. Coral flame, teal bowl, mustard glow. Warm, memorable.",
  },
];

export default function BrandPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl md:text-5xl font-bold tracking-tight" style={{ color: "var(--ink)" }}>
        Pick a logo
      </h1>
      <p className="mt-3 max-w-2xl" style={{ color: "rgba(26,34,56,0.7)" }}>
        Three directions, same name. Tell me A, B or C.
      </p>

      <div className="mt-10 space-y-6">
        {variants.map((v) => {
          const { Comp } = v;
          return (
            <div
              key={v.key}
              className="rounded-3xl overflow-hidden border-2 grid md:grid-cols-5"
              style={{ borderColor: "rgba(26,34,56,0.1)" }}
            >
              {/* Light preview */}
              <div
                className="md:col-span-2 p-10 flex items-center justify-center"
                style={{ background: "var(--cream-50)" }}
              >
                <div className="scale-150">
                  <Comp />
                </div>
              </div>
              {/* Dark preview */}
              <div
                className="md:col-span-2 p-10 flex items-center justify-center"
                style={{ background: "var(--ink)" }}
              >
                <div className="scale-150 [&_span]:!text-white">
                  <Comp />
                </div>
              </div>
              {/* Description */}
              <div
                className="md:col-span-1 p-6 flex flex-col justify-center"
                style={{ background: "#fff" }}
              >
                <div
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: "var(--coral)" }}
                >
                  {v.key}
                </div>
                <div className="mt-2 font-bold text-lg" style={{ color: "var(--ink)" }}>
                  {v.name.split("—")[1]?.trim()}
                </div>
                <div className="mt-2 text-sm" style={{ color: "rgba(26,34,56,0.7)" }}>
                  {v.note}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <h2 className="mt-16 text-2xl font-bold" style={{ color: "var(--ink)" }}>
        Palette
      </h2>
      <div className="mt-4 grid gap-3 grid-cols-2 md:grid-cols-5">
        {[
          ["Coral", "#f97062"],
          ["Teal", "#0d9488"],
          ["Mustard", "#f4c95d"],
          ["Ink", "#1a2238"],
          ["Cream", "#fdf6e3"],
        ].map(([name, hex]) => (
          <div
            key={name}
            className="rounded-2xl overflow-hidden border-2"
            style={{ borderColor: "rgba(26,34,56,0.08)" }}
          >
            <div className="h-20" style={{ background: hex }} />
            <div className="p-3 text-sm" style={{ background: "#fff" }}>
              <div className="font-bold" style={{ color: "var(--ink)" }}>
                {name}
              </div>
              <div className="font-mono text-xs" style={{ color: "rgba(26,34,56,0.6)" }}>
                {hex}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
