import { ImageResponse } from "next/og";
import { getHeroContent } from "@/lib/portfolio-content";

const hero = getHeroContent();

export const alt = `${hero.name}, ${hero.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 44, background: "#eeece4", color: "#22231d" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 52, background: "#faf8f1", border: "2px solid #a19f8e", borderRadius: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 36 }}>
            <div style={{ width: 44, height: 44, background: "#d8e5ae", border: "2px solid #2f3a1e", borderRadius: 10 }} />
            {hero.name}
          </div>
          <div style={{ display: "flex", fontSize: 66, lineHeight: 1.12, letterSpacing: -2 }}>{hero.description}</div>
          <div style={{ display: "flex", fontSize: 30, color: "#5a5b4e" }}>{hero.title}</div>
        </div>
      </div>
    ),
    size,
  );
}
