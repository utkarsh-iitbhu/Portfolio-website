"use client";

import { useState } from "react";
import { useSite } from "@/components/site-provider";
import { profile } from "@/content/profile";

const links = [
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "GitHub", href: profile.links.github },
  { label: "X", href: profile.links.x },
  { label: "Resume (PDF)", href: profile.resume },
];

export function ContactSection() {
  const { setDockOpen } = useSite();
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto max-w-6xl px-5 md:px-10"
    >
      <div className="border-t border-line py-20 md:py-28">
        <h2
          id="contact-title"
          className="font-wide text-[clamp(1.75rem,4vw,2.5rem)] leading-[1.05] font-semibold tracking-[-0.02em]"
        >
          Contact
        </h2>
        <p className="mt-4 max-w-[56ch] text-dim">
          For roles, freelance work or questions about a project, email is the
          fastest way to reach me.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href={`mailto:${profile.email}`}
            className="font-semiwide text-[clamp(1.25rem,3.4vw,2.25rem)] font-semibold tracking-[-0.01em] break-all text-paper underline decoration-line-strong decoration-1 underline-offset-[0.18em] transition-colors hover:text-marigold hover:decoration-marigold"
          >
            {profile.email}
          </a>
          <button
            type="button"
            onClick={copy}
            className="rounded-md border border-line px-3 py-1.5 text-sm text-dim transition-colors hover:border-line-strong hover:text-paper"
          >
            {copied ? "Copied" : "Copy address"}
          </button>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-[0.9375rem]">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="prose-link text-dim"
                {...(l.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={() => setDockOpen(true)}
              className="prose-link text-dim"
            >
              Ask the assistant
            </button>
          </li>
        </ul>
      </div>
    </section>
  );
}
