"use client";

import { useSite } from "@/components/site-provider";

export function AskAboutProject({ title }: { title: string }) {
  const { ask } = useSite();
  return (
    <button
      type="button"
      onClick={() =>
        ask(`Tell me more about ${title}. What was Utkarsh's part?`)
      }
      className="flex items-center gap-2 rounded-md border border-line px-3 py-2 text-left text-[0.9375rem] text-dim transition-colors hover:border-marigold hover:text-paper"
    >
      <span aria-hidden className="font-mono text-marigold">
        ›
      </span>
      Ask the assistant about this project
    </button>
  );
}
