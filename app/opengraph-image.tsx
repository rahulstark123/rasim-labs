import { ImageResponse } from "next/og";
import { DOMAINS, HERO } from "@/data/content";
import { MARK_RECTS } from "@/lib/brand-mark";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name}: ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function Mark({ px, color }: { px: number; color: string }) {
  return (
    <svg width={px} height={px} viewBox="0 0 100 100" fill={color}>
      {MARK_RECTS.map(([x, y, width, height], index) => (
        <rect key={index} x={x} y={y} width={width} height={height} />
      ))}
    </svg>
  );
}

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(160deg, #0A0A0A 0%, #141416 55%, #1F1F23 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 760 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Mark px={52} color="#FFFFFF" />
            <div style={{ display: "flex", fontSize: 36, fontWeight: 700 }}>{SITE.name}</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 72, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2 }}>
              {HERO.headline}
            </div>
            <div style={{ display: "flex", fontSize: 72, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2, color: "#A1A1AA" }}>
              {HERO.headlineAccent}
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {DOMAINS.map((domain) => (
              <div
                key={domain.id}
                style={{
                  display: "flex",
                  fontSize: 22,
                  padding: "8px 18px",
                  borderRadius: 999,
                  border: "1px solid #3F3F46",
                  color: "#D4D4D8",
                }}
              >
                {domain.title}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 300 }}>
          <Mark px={300} color="#FFFFFF" />
        </div>
      </div>
    ),
    { ...size },
  );
}
