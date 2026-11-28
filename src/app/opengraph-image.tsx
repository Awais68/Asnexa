import { ImageResponse } from "next/og";

export const alt = "AsNexa Technologies: Build smarter. Run better.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background:
            "radial-gradient(60% 60% at 80% 30%, rgba(140,120,255,0.55), transparent 70%), radial-gradient(50% 50% at 10% 90%, rgba(120,170,255,0.4), transparent 70%), #F3EEFF",
          color: "#221A35",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, fontWeight: 700, letterSpacing: 2 }}>ASNEXA TECHNOLOGIES</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 800, lineHeight: 1.02 }}>
          <span>Build smarter.</span>
          <span style={{ color: "#5632CF" }}>Run better.</span>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#4B4164" }}>
          Web & mobile products · AI voice agents · Automations
        </div>
      </div>
    ),
    size,
  );
}
