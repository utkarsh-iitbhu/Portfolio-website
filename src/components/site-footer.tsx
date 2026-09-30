import { profile } from "@/content/profile";
import { sourceUrl } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 pt-8 pb-24 text-sm text-faint md:flex-row md:items-center md:justify-between md:px-10">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          Built with Next.js.{" "}
          <a href={sourceUrl} className="prose-link text-dim">
            Source on GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
