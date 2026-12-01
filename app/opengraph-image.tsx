import { ImageResponse } from "next/og";

// The preview image shown when the site is shared on LinkedIn, WhatsApp, etc.
export const alt = "Avenlume – Managed cybersecurity for South African businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "#0B1324",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#F5B83D" strokeWidth="2">
            <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
          <span style={{ fontSize: 36, fontWeight: 700 }}>Avenlume</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 960 }}>
            24/7 ransomware protection, without hiring a security team.
          </div>
          <div style={{ fontSize: 30, color: "#C9D2E3" }}>
            Managed detection and response for South African businesses
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 24, color: "#F5B83D" }}>
          <span>24/7 SOC</span>
          <span>·</span>
          <span>Automatic threat response</span>
          <span>·</span>
          <span>Local support</span>
        </div>
      </div>
    ),
    size,
  );
}
