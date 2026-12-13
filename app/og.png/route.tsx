import { ImageResponse } from "next/og";
import { org, site } from "@/data/profile";
import { shareImage } from "@/data/seo";

// Rendered once at build time into out/og.png, the link preview image used by
// every page. A route handler rather than the opengraph-image file convention,
// because the static export would write that one without a .png extension and
// GitHub Pages would then serve it with the wrong content type.
export const dynamic = "force-static";

// Paper style tokens from app/globals.css.
const paper = "#f4f1ea";
const ink = "#1c1b18";
const muted = "#5c5850";
const rule = "#d6cfc0";
const accent = "#b23c12";

export function GET() {
  const host = new URL(site.url).host;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: paper,
          color: ink,
          borderTop: `16px solid ${accent}`,
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, color: accent, textTransform: "uppercase" }}>
          {site.role}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 112, lineHeight: 1.05, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 36, color: muted }}>
            {`Web platforms, APIs and mobile apps. Maintainer of ${org.name}.`}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingTop: 24,
            borderTop: `2px solid ${rule}`,
            fontSize: 28,
            color: muted,
          }}
        >
          <span>{host}</span>
          <span>{`github.com/${new URL(org.url).pathname.slice(1)}`}</span>
        </div>
      </div>
    ),
    { width: shareImage.width, height: shareImage.height },
  );
}
