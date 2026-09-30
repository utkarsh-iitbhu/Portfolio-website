import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { ogColors as c, ogFonts } from "@/lib/og";
import { siteUrl } from "@/lib/site";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const chain = ["Retrieval", "LLM stages", "Workers", "Kubernetes"];

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: c.ink,
        color: c.paper,
        fontFamily: "Archivo",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Archivo Wide",
            fontSize: 104,
            lineHeight: 0.92,
            letterSpacing: "-0.035em",
          }}
        >
          <span>Utkarsh</span>
          <span>Kumar Sahu</span>
        </div>
        <div style={{ marginTop: 36, fontSize: 36, color: c.dim }}>
          {profile.role}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {chain.map((node, i) => (
            <div key={node} style={{ display: "flex", alignItems: "center" }}>
              {i > 0 && (
                <div style={{ width: 28, height: 1, background: c.line }} />
              )}
              <div
                style={{
                  padding: "10px 16px",
                  border: `1px solid ${c.line}`,
                  borderRadius: 8,
                  background: c.panel,
                  fontSize: 22,
                }}
              >
                {node}
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 24, color: c.faint }}>
          <span style={{ color: c.marigold, marginRight: 10 }}>›</span>
          {siteUrl.replace(/^https?:\/\//, "")}
        </div>
      </div>
    </div>,
    { ...size, fonts: await ogFonts() },
  );
}
