import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Mesto Automations — Offline automated weighbridge systems reusing existing IP cameras";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const PILLS = ["Offline LAN", "Reuses IP cameras", "4-hour retrofit"];

export default async function Image() {
  const logoBuffer = await readFile(path.join(process.cwd(), "public", "logo.png"));
  const logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#f2f5ee",
          color: "#142016",
          border: "12px solid #e4e9dc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <img
            src={logoSrc}
            alt=""
            width={62}
            height={37}
            style={{ display: "flex" }}
          />
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#142016",
            }}
          >
            Mesto Automations
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 74,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: "#142016",
            }}
          >
            <span>Every weighment.</span>
            <span>Verified at the edge.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              lineHeight: 1.35,
              color: "#2c3d2f",
              maxWidth: "900px",
            }}
          >
            Runs fully offline on one bridge or LAN, reusing your existing IP cameras.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {PILLS.map((label, idx) => (
            <div
              key={label}
              style={{
                display: "flex",
                padding: "12px 22px",
                borderRadius: "8px",
                fontSize: 22,
                fontWeight: 600,
                backgroundColor: idx === 1 ? "#dfeaf1" : "#dfe8d8",
                color: idx === 1 ? "#285978" : "#3a5733",
                border: idx === 1 ? "2px solid #8ab0c7" : "2px solid #8fa883",
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
