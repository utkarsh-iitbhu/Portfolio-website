import Link from "next/link";
import { PaletteButton } from "@/components/command-palette";
import { profile } from "@/content/profile";

const nav = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-ink">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 md:px-10">
        <Link
          href="/"
          className="font-semiwide text-[0.9375rem] font-semibold tracking-tight text-paper"
        >
          {profile.name}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-7">
          <ul className="hidden items-center gap-7 text-[0.9375rem] md:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-dim transition-colors hover:text-paper"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <PaletteButton />
        </nav>
      </div>
    </header>
  );
}
