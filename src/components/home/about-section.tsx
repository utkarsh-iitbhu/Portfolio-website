import Image from "next/image";
import { Section } from "@/components/section";
import { education, highlights, skills } from "@/content/about";
import { profile } from "@/content/profile";
import portrait from "@/assets/portrait.jpg";

export function AboutSection() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-12 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-16">
        <Image
          src={portrait}
          alt={`Portrait of ${profile.name}`}
          sizes="(min-width: 768px) 13rem, 10rem"
          placeholder="blur"
          className="w-40 rounded-lg md:w-52"
        />
        <div className="max-w-[64ch] space-y-5 text-[1.0625rem] text-paper">
          {profile.about.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
      </div>

      <div className="mt-20 grid gap-14 md:grid-cols-2 md:gap-16">
        <div>
          <h3 className="font-semiwide text-[1.3125rem] font-semibold">
            Skills
          </h3>
          <dl className="mt-6 space-y-5">
            {skills.map((group) => (
              <div key={group.name}>
                <dt className="text-sm text-faint">{group.name}</dt>
                <dd className="mt-1 text-dim">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-14">
          <div>
            <h3 className="font-semiwide text-[1.3125rem] font-semibold">
              Education
            </h3>
            <ul className="mt-6 space-y-4">
              {education.map((e) => (
                <li key={e.slug}>
                  <p className="text-paper">{e.school}</p>
                  <p className="text-dim">
                    {e.degree}
                    {e.detail ? `, ${e.detail}` : ""}
                  </p>
                  <p className="text-sm text-faint">{e.period}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semiwide text-[1.3125rem] font-semibold">
              Talks and roles
            </h3>
            <ul className="mt-6 space-y-5">
              {highlights.map((h) => (
                <li key={h.slug}>
                  <p className="text-paper">
                    {h.link ? (
                      <a
                        href={h.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="prose-link"
                      >
                        {h.title}
                      </a>
                    ) : (
                      h.title
                    )}
                    {h.year && (
                      <span className="text-sm text-faint"> {h.year}</span>
                    )}
                  </p>
                  <p className="mt-0.5 text-dim">{h.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
