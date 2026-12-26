import { ImageResponse } from "next/og";
import { personal } from "@/app/data/portfolio";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${personal.name} — ${personal.title}`;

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
          backgroundColor: "#0E1013",
          color: "#EDEFF2",
          padding: "72px 88px",
          fontFamily: "sans-serif",
          border: "1px solid #272C34",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 52,
              height: 52,
              borderRadius: 8,
              border: "2px solid #E8A84C",
              color: "#E8A84C",
              fontSize: 21,
              fontWeight: 700,
            }}
          >
            PK
          </div>
          <div
            style={{
              fontSize: 17,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#A8B0BA",
            }}
          >
            {personal.locationShort}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1.05,
            }}
          >
            {personal.name}
          </div>
          <div
            style={{
              fontSize: 24,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#E8A84C",
            }}
          >
            {personal.title}
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#A8B0BA",
              maxWidth: 820,
              lineHeight: 1.4,
            }}
          >
            {personal.headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            borderTop: "1px solid #272C34",
            paddingTop: 24,
            fontSize: 17,
            color: "#8A939E",
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: "#E8A84C",
            }}
          />
          React · Node.js · Express.js · MongoDB
        </div>
      </div>
    ),
    { ...size },
  );
}
