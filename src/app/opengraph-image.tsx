import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Carvaan - Smart Ride Sharing for University Students";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #ffffff 0%, #E3F2FD 50%, #BBDEFB 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Top accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 6,
            background: "linear-gradient(90deg, #1976D2, #2196F3, #009688)",
          }}
        />

        {/* Logo area */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginBottom: 30,
          }}
        >
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 20,
              background: "#2196F3",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: 40,
              fontWeight: 800,
            }}
          >
            C
          </div>
          <span
            style={{
              fontSize: 52,
              fontWeight: 700,
              color: "#18181b",
              letterSpacing: -2,
            }}
          >
            Carvaan
          </span>
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 36,
            fontWeight: 600,
            color: "#18181b",
            textAlign: "center",
            maxWidth: 800,
            lineHeight: 1.3,
          }}
        >
          Smart Ride Sharing for
          <span style={{ color: "#2196F3" }}> University Students</span>
        </div>

        {/* Description */}
        <div
          style={{
            fontSize: 20,
            color: "#71717a",
            textAlign: "center",
            maxWidth: 700,
            marginTop: 16,
            lineHeight: 1.5,
          }}
        >
          DBSCAN-based matching. Verified students. Split fares. Coming soon.
        </div>

        {/* Bottom badge */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "10px 24px",
            borderRadius: 100,
            background: "rgba(33, 150, 243, 0.1)",
            border: "1px solid rgba(33, 150, 243, 0.2)",
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#2196F3",
            }}
          />
          <span style={{ fontSize: 16, color: "#2196F3", fontWeight: 600 }}>
            Coming Soon — Join the Waitlist
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
