import Link from "next/link";
import { Flow } from "@/components/flow";
import { Section } from "@/components/section";
import { featuredProjects, kindLabel } from "@/content/projects";
import type { Project } from "@/content/types";

function byLine(p: Project) {
  if (p.client) return `${kindLabel[p.kind]} for ${p.client}`;
  return kindLabel[p.kind];
}

export function FeaturedWork() {
  return (
    <Section
      id="work"
      title="Selected work"
      intro="Most of my client code is private, so each project is shown as the system I built: the stages a request goes through, from input to result."
    >
      <div className="space-y-20 md:space-y-24">
        {featuredProjects.map((p) => (
          <article key={p.slug} aria-labelledby={`${p.slug}-title`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[0.9375rem] text-dim">
              <p>{byLine(p)}</p>
              <p className="tabular-nums">{p.period}</p>
            </div>

            <h3
              id={`${p.slug}-title`}
              className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 font-semiwide text-[clamp(1.5rem,3vw,2.125rem)] leading-tight font-semibold tracking-[-0.015em]"
            >
              <Link
                href={`/work/${p.slug}`}
                className="transition-colors hover:text-marigold"
              >
                {p.title}
              </Link>
              {p.live && (
                <span className="flex items-center gap-2 font-sans text-sm font-normal tracking-normal text-live [font-stretch:100%]">
                  <span aria-hidden className="size-2 rounded-full bg-live" />
                  Live
                </span>
              )}
            </h3>

            <p className="mt-3 max-w-[62ch] text-dim">{p.summary}</p>

            {p.flow && (
              <figure className="mt-8">
                <Flow steps={p.flow} label={`How ${p.title} works`} />
                {p.flowNote && (
                  <figcaption className="mt-4 max-w-[70ch] text-sm text-faint">
                    {p.flowNote}
                  </figcaption>
                )}
              </figure>
            )}

            <p className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
              <Link href={`/work/${p.slug}`} className="prose-link">
                Project details
              </Link>
              {p.links?.live && (
                <a
                  href={p.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="prose-link text-dim"
                >
                  Visit the site
                </a>
              )}
              {p.links?.repo && !p.links.live && (
                <a
                  href={p.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="prose-link text-dim"
                >
                  Code on GitHub
                </a>
              )}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
