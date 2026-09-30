import { AskBox } from "@/components/chat/ask-box";
import { profile } from "@/content/profile";

const links = [
  { label: "Resume (PDF)", href: profile.resume },
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "GitHub", href: profile.links.github },
  { label: "LinkedIn", href: profile.links.linkedin },
];

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-14 pb-20 md:px-10 md:pt-24 md:pb-28">
      <h1 className="font-wide text-[clamp(2.75rem,9vw,6.75rem)] leading-[0.92] font-bold tracking-[-0.035em]">
        Utkarsh
        <br />
        Kumar Sahu
      </h1>

      <div className="mt-10 grid items-start gap-12 md:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <p className="text-[0.9375rem] text-dim">
            {profile.role}, {profile.location}
          </p>
          <p className="mt-3 max-w-[36ch] text-[1.3125rem] leading-snug text-paper">
            {profile.headline}
          </p>
          {profile.availability && (
            <p className="mt-5 flex items-center gap-2.5 text-[0.9375rem] text-dim">
              <span aria-hidden className="size-2 rounded-full bg-live" />
              {profile.availability}
            </p>
          )}
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[0.9375rem]">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="prose-link"
                  {...(l.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <AskBox />
      </div>
    </section>
  );
}
