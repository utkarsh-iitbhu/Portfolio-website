import { Section } from "@/components/section";
import { experience } from "@/content/experience";

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-14">
        {experience.map((role) => (
          <li
            key={role.slug}
            className="grid gap-x-10 gap-y-3 md:grid-cols-[11rem_minmax(0,1fr)]"
          >
            <p className="text-[0.9375rem] text-faint tabular-nums md:pt-1">
              {role.period}
            </p>
            <div>
              <h3 className="font-semiwide text-[1.3125rem] leading-snug font-semibold">
                {role.org}
                <span className="font-sans font-normal text-dim [font-stretch:100%]">
                  , {role.title}
                </span>
              </h3>
              {role.location && (
                <p className="mt-0.5 text-sm text-faint">{role.location}</p>
              )}
              <p className="mt-3 max-w-[65ch] text-paper">{role.summary}</p>
              <ul className="mt-3 max-w-[70ch] list-disc space-y-1.5 pl-5 text-dim marker:text-faint">
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {(role.stack?.length || role.proof) && (
                <div className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-2 text-sm text-faint">
                  {role.stack?.length ? <p>{role.stack.join(", ")}</p> : null}
                  {role.proof && (
                    <a
                      href={role.proof}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="prose-link text-dim"
                    >
                      Certificate
                    </a>
                  )}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
