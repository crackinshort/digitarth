import { ImageResponse } from "next/og";

export const alt =
  "Digitarth Foundation  -  Digital & AI literacy for every Bhartiya.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "radial-gradient(1200px 500px at 85% 0%, rgba(249,112,98,0.25), transparent 60%), radial-gradient(900px 400px at 10% 100%, rgba(13,148,136,0.22), transparent 60%), #fef9ef",
          color: "#1a2238",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 36,
            fontWeight: 700,
            letterSpacing: "-0.01em",
          }}
        >
          <span style={{ color: "#1a2238" }}>digitarth</span>
          <span style={{ color: "#f97062" }}>.</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              maxWidth: 1000,
            }}
          >
            Digital & AI literacy
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              gap: 20,
            }}
          >
            <span>for every</span>
            <span style={{ color: "#f97062" }}>Bhartiya.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: "rgba(26,34,56,0.7)",
              maxWidth: 900,
              marginTop: 8,
            }}
          >
            A Section 8 non-profit. Free bilingual lessons, printable
            worksheets and WhatsApp-ready safety messages.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "rgba(26,34,56,0.55)",
          }}
        >
          <div>digitarth.in</div>
          <div style={{ display: "flex", gap: 16 }}>
            <span>Digital India · NEP 2020 · IndiaAI Mission</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
