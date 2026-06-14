import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 56,
            fontWeight: 700,
            color: "#0a0a0a",
            marginBottom: 28,
          }}
        >
          crumb
          <span style={{ color: "#ff8000" }}>.</span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontWeight: 800,
            color: "#0a0a0a",
            letterSpacing: "-0.03em",
            textAlign: "center",
            lineHeight: 1.1,
          }}
        >
          <span style={{ color: "#ff8000" }}>AI</span>&nbsp;that executes your processes.
        </div>
      </div>
    ),
    { ...size }
  );
}
