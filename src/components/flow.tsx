import type { FlowStep } from "@/content/types";

/**
 * Architecture sketch: an ordered list of stages. A dashed group is a set of
 * steps that run in parallel. Reads top to bottom on phones and left to
 * right on wide screens.
 */
export function Flow({ steps, label }: { steps: FlowStep[]; label: string }) {
  return (
    <div className="-mx-1 overflow-x-auto px-1 py-1">
      <ol className="flow" aria-label={label}>
        {steps.map((step, i) => (
          <li key={i} className="flow-step">
            {i > 0 && <span className="flow-link" aria-hidden />}
            {Array.isArray(step) ? (
              <ul className="flow-group" aria-label="These run in parallel">
                {step.map((s) => (
                  <li key={s} className="flow-node">
                    {s}
                  </li>
                ))}
              </ul>
            ) : (
              <span className="flow-node">{step}</span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
