import { ImageResponse } from "next/og";
import { HERO } from "@/data/content";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name}: ${SITE.tagline}`;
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
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0A0A0A 0%, #27272A 60%, #52525B 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 700, marginBottom: 32 }}>{SITE.name}</div>
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.1, maxWidth: 950 }}>{`${HERO.headline} ${HERO.headlineAccent}`}</div>
        <div style={{ fontSize: 30, marginTop: 36, opacity: 0.9 }}>Healthcare · Business · Education · Retail · Hospitality</div>
      </div>
    ),
    { ...size },
  );
}
