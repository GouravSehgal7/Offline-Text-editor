import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE } from "./lib/site";

export const alt = `${SITE_NAME} — free online notepad for everyday writing`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#fafafa",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "10px",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "26px",
              fontWeight: 700,
            }}
          >
            W
          </div>
          <span style={{ fontSize: "26px", fontWeight: 600, color: "#1a1a1a" }}>
            {SITE_NAME}
          </span>
          <span style={{ fontSize: "22px", color: "#6b7280" }}>
            {SITE_TAGLINE}
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "66px",
              fontWeight: 800,
              lineHeight: 1.12,
              color: "#111827",
              letterSpacing: "-2px",
            }}
          >
            A simple online writing pad for everyday text.
          </div>
          <div style={{ fontSize: "30px", color: "#6b7280" }}>
            Format documents, save .html files to your own folder, no account needed.
          </div>
        </div>
        <div style={{ display: "flex", gap: "16px", fontSize: "22px", color: "#2563eb" }}>
          <div style={{ border: "1px solid #bfdbfe", borderRadius: "999px", padding: "10px 22px" }}>
            Free to use
          </div>
          <div style={{ border: "1px solid #bfdbfe", borderRadius: "999px", padding: "10px 22px" }}>
            Local file support
          </div>
          <div style={{ border: "1px solid #bfdbfe", borderRadius: "999px", padding: "10px 22px" }}>
            Private by design
          </div>
        </div>
      </div>
    ),
    size
  );
}
