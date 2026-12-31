import { ImageResponse } from "next/og";

export const alt = "Offline Text Editor — private local HTML editing in your browser";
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
            &lt;/&gt;
          </div>
          <span style={{ fontSize: "26px", fontWeight: 600, color: "#1a1a1a" }}>
            Offline Text Editor
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 800,
              lineHeight: 1.1,
              color: "#111827",
              letterSpacing: "-2px",
            }}
          >
            Edit local HTML files privately, right in your browser.
          </div>
          <div style={{ fontSize: "30px", color: "#6b7280" }}>
            No uploads. No accounts. Your files stay on your device.
          </div>
        </div>
        <div style={{ display: "flex", gap: "16px", fontSize: "22px", color: "#2563eb" }}>
          <div style={{ border: "1px solid #bfdbfe", borderRadius: "999px", padding: "10px 22px" }}>
            Offline-first
          </div>
          <div style={{ border: "1px solid #bfdbfe", borderRadius: "999px", padding: "10px 22px" }}>
            Local folder access
          </div>
          <div style={{ border: "1px solid #bfdbfe", borderRadius: "999px", padding: "10px 22px" }}>
            Free to use
          </div>
        </div>
      </div>
    ),
    size
  );
}
