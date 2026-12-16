import { ImageResponse } from "next/og";

export const alt = "Mahd Sadiq | ML, LLM apps and automation that can be checked";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "space-between", background: "#f4f5f7", color: "#0a1f44", padding: 72,
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 4, color: "#1f4fff" }}>
          ML · LLM APPS · AUTOMATION
        </div>
        <div style={{ display: "flex", fontSize: 80, lineHeight: 1.04, letterSpacing: -2 }}>
          AI systems that can be checked.
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30 }}>
          <span>Mahd Sadiq</span>
          <span style={{ color: "#1f4fff" }}>Founder, Aghaaz</span>
        </div>
      </div>
    ),
    size
  );
}
