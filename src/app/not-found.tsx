import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-24 pb-32 md:px-10">
      <h1 className="font-wide text-[clamp(2.25rem,6vw,4rem)] leading-none font-bold tracking-[-0.03em]">
        Page not found
      </h1>
      <p className="mt-6 max-w-[48ch] text-dim">
        This address doesn&apos;t match any page. The project may have moved to
        a new URL.
      </p>
      <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
        <Link href="/" className="prose-link">
          Go to the home page
        </Link>
        <Link href="/#projects" className="prose-link text-dim">
          See all projects
        </Link>
      </p>
    </section>
  );
}
