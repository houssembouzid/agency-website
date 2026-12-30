import { ImageResponse } from "next/og";

export const alt = "Emberhive Studio — Web & Product Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Honeycomb cells on the right edge: [x, y, fill]
const cells: [number, number, string][] = [
  [1010, 40, "#ffffff"],
  [1114, 40, "#8fb4ff"],
  [958, 130, "#c9daff"],
  [1062, 130, "#1557f0"],
  [1166, 130, "#ffffff"],
  [1010, 220, "#ffffff"],
  [1114, 220, "#c9daff"],
  [1062, 310, "#ffffff"],
  [1166, 310, "#1557f0"],
  [1114, 400, "#8fb4ff"],
];

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: "#e8efff",
        color: "#1a2540",
      }}
    >
      <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
        {cells.map(([x, y, fill]) => (
          <polygon
            key={`${x}-${y}`}
            points={`${x},${y - 56} ${x + 48},${y - 28} ${x + 48},${y + 28} ${x},${y + 56} ${x - 48},${y + 28} ${x - 48},${y - 28}`}
            fill={fill}
          />
        ))}
      </svg>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, width: 960 }}>
        <div style={{ fontSize: 40, color: "#0d43c4", fontWeight: 700 }}>Emberhive Studio</div>
        <div style={{ fontSize: 70, fontWeight: 600, marginTop: 24, lineHeight: 1.1, letterSpacing: -2 }}>
          Websites and business software, built in Tunisia
        </div>
        <div style={{ fontSize: 30, color: "#55617a", marginTop: 28 }}>
          Web development · Product · Launch · Consulting — Tunisia & worldwide
        </div>
      </div>
    </div>,
    size,
  );
}
