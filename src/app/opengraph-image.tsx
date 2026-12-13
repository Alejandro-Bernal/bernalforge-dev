import { ImageResponse } from "next/og";

export const alt = "Bernalforge · Custom web, mobile and AI software, forged for production";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social card colors mirror the Dying Star tokens in globals.css.
const ring = (d: number, color: string, w: number, style: "solid" | "dashed" = "solid") => (
  <div
    style={{
      position: "absolute",
      width: d,
      height: d,
      left: 900 - d / 2,
      top: 315 - d / 2,
      borderRadius: "50%",
      border: w + "px " + style + " " + color,
      display: "flex",
    }}
  />
);

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#07080D", color: "#F8FAFC", fontFamily: "sans-serif" }}>
        <div
          style={{
            position: "absolute",
            left: 640,
            top: 55,
            width: 520,
            height: 520,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255,251,235,0.95) 0%, rgba(245,158,11,0.65) 18%, rgba(251,146,60,0.18) 45%, rgba(7,8,13,0) 70%)",
            display: "flex",
          }}
        />
        {ring(560, "rgba(245,158,11,0.55)", 2, "dashed")}
        {ring(440, "rgba(251,146,60,0.45)", 3)}
        {ring(320, "rgba(56,189,248,0.35)", 2, "dashed")}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px", width: 760, height: "100%" }}>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, color: "#F59E0B", textTransform: "uppercase" }}>Bernalforge</div>
          <div style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.05, marginTop: 24 }}>
            Custom web, mobile & AI software, forged for production.
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#94A3B8", marginTop: 28 }}>Free 1-hour virtual consultation · always</div>
          <div style={{ display: "flex", fontSize: 22, color: "#38BDF8", marginTop: 40 }}>bernalforge.dev</div>
        </div>
      </div>
    ),
    size,
  );
}
