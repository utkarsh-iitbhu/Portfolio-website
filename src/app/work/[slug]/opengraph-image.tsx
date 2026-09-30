import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { getProject, kindLabel, projects } from "@/content/projects";
import { ogColors as c, ogFonts } from "@/lib/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  const title = project?.title ?? profile.name;
  const byline = project
    ? `${kindLabel[project.kind]}${project.client ? ` for ${project.client}` : ""}, ${project.period}`
    : profile.role;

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
        <div style={{ fontSize: 26, color: c.dim }}>{byline}</div>
        <div
          style={{
            marginTop: 28,
            fontFamily: "Archivo Wide",
            fontSize: title.length > 24 ? 68 : 84,
            lineHeight: 1,
            letterSpacing: "-0.03em",
          }}
        >
          {title}
        </div>
        {project && (
          <div
            style={{
              marginTop: 32,
              fontSize: 32,
              lineHeight: 1.35,
              color: c.dim,
              maxWidth: 980,
            }}
          >
            {project.summary}
          </div>
        )}
      </div>
      <div style={{ display: "flex", fontSize: 24, color: c.faint }}>
        <span style={{ color: c.marigold, marginRight: 10 }}>›</span>
        {profile.name}
      </div>
    </div>,
    { ...size, fonts: await ogFonts() },
  );
}
