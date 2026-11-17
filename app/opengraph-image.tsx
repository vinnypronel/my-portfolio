import { ImageResponse } from "next/og";
import { site } from "@/data/site";

/**
 * Sitewide Open Graph image, generated at the edge, so links shared on
 * LinkedIn/Discord/iMessage get a branded card with zero extra config.
 *
 * Candidate-first: this card is the single most-seen thing on the site when
 * a link goes out, so it says who he is and what he is looking for, not what
 * the studio sells.
 */
export const runtime = "edge";
export const alt = `${site.brand} · ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: 72,
          backgroundColor: "#050507",
          color: "#f2f2f5",
          fontFamily: "Helvetica, Arial, sans-serif",
          backgroundImage:
            "radial-gradient(ellipse at 80% 20%, rgba(216,162,74,0.16), transparent 55%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 2 }}>
          {site.brand}
          <span style={{ color: "#d8a24a" }}>.</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 88,
              fontWeight: 700,
              letterSpacing: -4,
              lineHeight: 0.98,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>I build, study,</span>
            <span>and ship software.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "rgba(242,242,245,0.6)",
              maxWidth: 900,
            }}
          >
            Five production sites for paying clients, two studies presented at
            national conferences.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: 2,
            color: "rgba(242,242,245,0.45)",
          }}
        >
          {/* Satori needs an explicit display on any div with more than one
              child, so these two stay single text children. */}
          <div style={{ display: "flex" }}>
            {`CS SENIOR · ${site.school.toUpperCase()} · ${site.location.toUpperCase()}`}
          </div>
          <div style={{ display: "flex" }}>{site.url.replace("https://", "")}</div>
        </div>
      </div>
    ),
    size
  );
}
