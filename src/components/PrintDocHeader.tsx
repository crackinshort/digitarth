/**
 * Print-only institutional masthead that appears at the top of
 * lessons, worksheets and printable cards when the user triggers
 * Print / Save as PDF.
 *
 * Hidden on screen (via .print-only CSS in globals.css).
 *
 * Renders a centered, double-outlined institutional block (CBSE /
 * NCERT board-paper style) with:
 *   - Digitarth Foundation (brand, uppercase)
 *   - Section 8 line + CIN (institutional subtitle)
 *   - Canonical URL and last-updated date on a bottom-ruled strip
 *   - Short tag on the right of the subtitle (e.g. "Teacher worksheet")
 */
export default function PrintDocHeader({
  path,
  updated,
  tag = "Learn series",
}: {
  /** The canonical path for this page, e.g. "/learn/ai-for-teachers" */
  path: string;
  /** ISO date string, e.g. "2026-12-17" */
  updated: string;
  /** Short category label shown as an institutional subtitle suffix */
  tag?: string;
}) {
  const url = `https://digitarth.in${path}`;
  return (
    <div className="print-only print-doc-header">
      <span className="brand">Digitarth Foundation</span>
      <span className="inst-sub">
        Section 8 non-profit &middot; CIN U85499DC2026NPL477202 &middot; digitarth.in &middot; {tag}
      </span>
      <div className="meta">
        <span>{url}</span>
        <span>Updated {updated}</span>
      </div>
    </div>
  );
}
