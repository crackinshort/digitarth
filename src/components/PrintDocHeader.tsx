/**
 * Print-only masthead that appears at the top of lessons, worksheets
 * and printable cards when the user triggers Print / Save as PDF.
 * Hidden on screen (via .print-only CSS in globals.css).
 *
 * Renders a small branded block with:
 *   • Digitarth Foundation (brand)
 *   • The page's canonical URL and the last-updated date
 * so a reader of the PDF always knows where it came from and when.
 */
export default function PrintDocHeader({
  path,
  updated,
  tag = "Learn series",
}: {
  /** The canonical path for this page, e.g. "/learn/ai-for-teachers" */
  path: string;
  /** ISO date string, e.g. "2026-12-16" */
  updated: string;
  /** Short category label shown on the right of the brand row */
  tag?: string;
}) {
  const url = `https://digitarth.in${path}`;
  return (
    <div className="print-only print-doc-header">
      <div className="brand">
        Digitarth Foundation&nbsp;·&nbsp;Digital &amp; AI literacy for every Bhartiya
        <span style={{ float: "right", fontWeight: 400, letterSpacing: 0 }}>{tag}</span>
      </div>
      <div className="meta">
        <span>{url}</span>
        <span>Updated {updated}</span>
      </div>
    </div>
  );
}
