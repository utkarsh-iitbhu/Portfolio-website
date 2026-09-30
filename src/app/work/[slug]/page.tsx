import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AskAboutProject } from "@/components/work/ask-about-project";
import { Flow } from "@/components/flow";
import { getProject, kindLabel, projects } from "@/content/projects";
import type { ProjectLinks } from "@/content/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/work/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/work/${project.slug}`,
    },
  };
}

const linkLabels: Record<keyof ProjectLinks, string> = {
  live: "Visit the site",
  store: "Chrome Web Store",
  repo: "Code on GitHub",
  demo: "Live demo",
  video: "Watch the demo",
  slides: "View the slides",
};

export default async function ProjectPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  const ordered = [...projects].sort(
    (a, b) => (a.featured ?? 99) - (b.featured ?? 99) || b.year - a.year,
  );
  const index = ordered.findIndex((p) => p.slug === project.slug);
  const next = ordered[(index + 1) % ordered.length];

  const links = (Object.keys(linkLabels) as (keyof ProjectLinks)[])
    .filter((k) => project.links?.[k])
    .map((k) => ({ label: linkLabels[k], href: project.links![k]! }));

  return (
    <article className="mx-auto max-w-6xl px-5 pt-12 pb-24 md:px-10 md:pt-16">
      <Link
        href="/#projects"
        className="text-[0.9375rem] text-dim transition-colors hover:text-paper"
      >
        All projects
      </Link>

      <header className="mt-10 md:mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[0.9375rem] text-dim">
          <p>
            {kindLabel[project.kind]}
            {project.client ? ` for ${project.client}` : ""}
          </p>
          <p className="tabular-nums">{project.period}</p>
        </div>
        <h1 className="mt-4 font-wide text-[clamp(2.25rem,6vw,4.25rem)] leading-[0.98] font-bold tracking-[-0.03em]">
          {project.title}
        </h1>
        <p className="mt-6 max-w-[58ch] text-[1.3125rem] leading-snug text-paper">
          {project.summary}
        </p>
        {project.live && (
          <p className="mt-5 flex items-center gap-2.5 text-[0.9375rem] text-live">
            <span aria-hidden className="size-2 rounded-full bg-live" />
            Live in production
          </p>
        )}
        {links.length > 0 && (
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="prose-link"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      {project.flow && (
        <figure className="mt-14 border-y border-line py-10 md:mt-16">
          <Flow steps={project.flow} label={`How ${project.title} works`} />
          {project.flowNote && (
            <figcaption className="mt-5 max-w-[70ch] text-sm text-faint">
              {project.flowNote}
            </figcaption>
          )}
        </figure>
      )}

      <div className="mt-14 grid gap-14 md:mt-16 md:grid-cols-[minmax(0,1fr)_16rem] md:gap-20">
        <div className="max-w-[68ch] space-y-12">
          {project.context && (
            <section>
              <h2 className="font-semiwide text-[1.3125rem] font-semibold">
                Context
              </h2>
              <p className="mt-4 text-paper">{project.context}</p>
            </section>
          )}

          <section>
            <h2 className="font-semiwide text-[1.3125rem] font-semibold">
              {project.kind === "team" ? "What we built" : "What I built"}
            </h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-paper marker:text-faint">
              {project.built.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {project.outcome?.length ? (
            <section>
              <h2 className="font-semiwide text-[1.3125rem] font-semibold">
                Outcome
              </h2>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-paper marker:text-faint">
                {project.outcome.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {project.related?.length ? (
            <section>
              <h2 className="font-semiwide text-[1.3125rem] font-semibold">
                Repositories
              </h2>
              <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {project.related.map((r) => (
                  <li key={r.href}>
                    <a
                      href={r.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="prose-link text-dim"
                    >
                      {r.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <aside className="space-y-10 text-[0.9375rem]">
          {project.role && (
            <div>
              <h2 className="text-sm text-faint">My part</h2>
              <p className="mt-2 text-paper">{project.role}</p>
            </div>
          )}
          <div>
            <h2 className="text-sm text-faint">Stack</h2>
            <ul className="mt-2 space-y-1 text-dim">
              {project.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          {project.privateCode && (
            <div>
              <h2 className="text-sm text-faint">Code</h2>
              <p className="mt-2 text-dim">
                Private client code. I&apos;m happy to walk through the
                architecture on a call.
              </p>
            </div>
          )}
          <AskAboutProject title={project.title} />
        </aside>
      </div>

      {next && next.slug !== project.slug && (
        <nav
          aria-label="Next project"
          className="mt-24 border-t border-line pt-8"
        >
          <p className="text-sm text-faint">Next project</p>
          <Link
            href={`/work/${next.slug}`}
            className="mt-2 inline-block font-semiwide text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-[-0.015em] transition-colors hover:text-marigold"
          >
            {next.title}
          </Link>
        </nav>
      )}
    </article>
  );
}
