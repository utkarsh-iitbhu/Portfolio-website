"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useSite } from "@/components/site-provider";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

const sections = [
  { label: "Selected work", href: "/#work" },
  { label: "All projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function CommandPalette() {
  const router = useRouter();
  const { paletteOpen, setPaletteOpen, setDockOpen } = useSite();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setPaletteOpen(!paletteOpen);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteOpen, setPaletteOpen]);

  function run(action: () => void) {
    setPaletteOpen(false);
    action();
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  const sorted = [...projects].sort(
    (a, b) => (a.featured ?? 99) - (b.featured ?? 99) || b.year - a.year,
  );

  return (
    <Command.Dialog
      open={paletteOpen}
      onOpenChange={setPaletteOpen}
      label="Go to a page or run an action"
      overlayClassName="fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px]"
      contentClassName="fixed top-[12vh] left-1/2 z-50 w-[min(36rem,calc(100vw-1.5rem))] -translate-x-1/2 overflow-hidden rounded-xl border border-line-strong bg-panel shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
    >
      <Command.Input
        placeholder="Search projects, sections and actions"
        className="w-full border-b border-line bg-transparent px-4 py-3.5 text-base text-paper placeholder:text-faint focus:outline-none"
      />
      <Command.List className="max-h-[min(26rem,60vh)] overflow-y-auto p-2">
        <Command.Empty>
          Nothing matches that. Try a project or a technology.
        </Command.Empty>

        <Command.Group heading="Actions">
          <Command.Item onSelect={() => run(() => setDockOpen(true))}>
            Ask the assistant a question
          </Command.Item>
          <Command.Item value="copy email address" onSelect={copyEmail}>
            {copied ? "Copied" : `Copy email address`}
            <span className="text-sm text-faint">{profile.email}</span>
          </Command.Item>
          <Command.Item
            onSelect={() => run(() => window.open(profile.resume, "_blank"))}
          >
            Open resume (PDF)
          </Command.Item>
          <Command.Item
            onSelect={() =>
              run(() => window.open(profile.links.github, "_blank"))
            }
          >
            Open GitHub
          </Command.Item>
          <Command.Item
            onSelect={() =>
              run(() => window.open(profile.links.linkedin, "_blank"))
            }
          >
            Open LinkedIn
          </Command.Item>
        </Command.Group>

        <Command.Group heading="Sections">
          {sections.map((s) => (
            <Command.Item
              key={s.href}
              onSelect={() => run(() => router.push(s.href))}
            >
              {s.label}
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Projects">
          {sorted.map((p) => (
            <Command.Item
              key={p.slug}
              value={`${p.title} ${p.client ?? ""} ${p.stack.join(" ")}`}
              onSelect={() => run(() => router.push(`/work/${p.slug}`))}
            >
              <span className="truncate">{p.title}</span>
              <span className="shrink-0 text-sm text-faint">{p.year}</span>
            </Command.Item>
          ))}
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}

const noopSubscribe = () => () => {};

export function PaletteButton({ className = "" }: { className?: string }) {
  const { setPaletteOpen } = useSite();
  const isMac = useSyncExternalStore(
    noopSubscribe,
    () => /Mac|iPhone|iPad/.test(navigator.userAgent),
    () => true,
  );
  return (
    <button
      type="button"
      onClick={() => setPaletteOpen(true)}
      className={`flex items-center gap-2 rounded-md border border-line px-2.5 py-1.5 text-sm text-dim transition-colors hover:border-line-strong hover:text-paper ${className}`}
    >
      <span className="md:hidden">Menu</span>
      <span className="hidden md:inline">Search</span>
      <kbd className="hidden font-sans text-xs text-faint md:inline">
        {isMac ? "⌘K" : "Ctrl K"}
      </kbd>
    </button>
  );
}
