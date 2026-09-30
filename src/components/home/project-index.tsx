"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { kindLabel, projects } from "@/content/projects";
import type { Tag } from "@/content/types";

const sorted = [...projects].sort(
  (a, b) => b.year - a.year || (a.featured ?? 99) - (b.featured ?? 99),
);

const tagOrder: Tag[] = [
  "LLMs",
  "Agents",
  "RAG",
  "Fine-tuning",
  "Backend",
  "Infra",
  "MLOps",
  "Data",
  "Vision",
  "ML",
  "Frontend",
];
/** How many projects show before "Show older projects". */
const COLLAPSED = 9;

const tags = tagOrder.filter((t) => projects.some((p) => p.tags.includes(t)));

export function ProjectIndex() {
  const [tag, setTag] = useState<Tag | null>(null);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sorted.filter((p) => {
      if (tag && !p.tags.includes(tag)) return false;
      if (!q) return true;
      return [p.title, p.summary, p.client ?? "", ...p.stack]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [tag, query]);

  const filtering = tag !== null || query.trim() !== "";
  const shown = filtering || expanded ? visible : visible.slice(0, COLLAPSED);
  const hidden = visible.length - shown.length;

  return (
    <div>
      <div
        role="group"
        aria-label="Filter by topic"
        className="flex flex-wrap gap-2"
      >
        {[null, ...tags].map((t) => {
          const active = tag === t;
          return (
            <button
              key={t ?? "all"}
              type="button"
              aria-pressed={active}
              onClick={() => setTag(t)}
              className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                active
                  ? "border-paper bg-paper text-ink"
                  : "border-line text-dim hover:border-line-strong hover:text-paper"
              }`}
            >
              {t ?? "All"}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-faint" aria-live="polite">
          {filtering
            ? `${visible.length} of ${projects.length} projects`
            : `${projects.length} projects`}
        </p>
        <label className="flex items-center rounded-lg border border-line px-3 py-1.5 focus-within:border-line-strong sm:w-72">
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or technology"
            className="w-full bg-transparent text-sm text-paper placeholder:text-faint focus:outline-none"
          />
        </label>
      </div>

      {visible.length === 0 ? (
        <p className="mt-6 border-t border-line pt-6 text-dim">
          No project matches that. Clear the search or pick another topic.
        </p>
      ) : (
        <ol id="project-list" className="mt-4 border-t border-line">
          {shown.map((p) => (
            <li key={p.slug} className="border-b border-line">
              <Link
                href={`/work/${p.slug}`}
                className="group grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-4 gap-y-1 py-5 md:grid-cols-[4.5rem_minmax(0,1fr)_12rem] md:gap-x-8"
              >
                <span className="text-sm text-faint tabular-nums md:pt-0.5">
                  {p.year}
                </span>
                <span>
                  <span className="block font-semibold text-paper transition-colors group-hover:text-marigold">
                    {p.title}
                  </span>
                  <span className="mt-1 block max-w-[68ch] text-[0.9375rem] leading-normal text-dim">
                    {p.summary}
                  </span>
                </span>
                <span className="col-start-2 text-sm text-faint md:col-start-3 md:pt-0.5 md:text-right">
                  {p.client ? p.client : kindLabel[p.kind]}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}

      {hidden > 0 && (
        <button
          type="button"
          aria-controls="project-list"
          aria-expanded={false}
          onClick={() => setExpanded(true)}
          className="mt-8 rounded-md border border-line px-4 py-2 text-[0.9375rem] text-dim transition-colors hover:border-line-strong hover:text-paper"
        >
          Show {hidden} older projects
        </button>
      )}
    </div>
  );
}
