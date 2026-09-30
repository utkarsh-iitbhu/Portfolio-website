import type { ReactNode } from "react";

export function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mx-auto max-w-6xl px-5 md:px-10"
    >
      <div className="border-t border-line py-20 md:py-28">
        <h2
          id={`${id}-title`}
          className="font-wide text-[clamp(1.75rem,4vw,2.5rem)] leading-[1.05] font-semibold tracking-[-0.02em]"
        >
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-[60ch] text-dim">{intro}</p>}
        <div className="mt-12 md:mt-14">{children}</div>
      </div>
    </section>
  );
}
