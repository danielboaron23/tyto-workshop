import { Asset } from "./asset";

export type StepProgressProps = {
  /** One entry per step, true when the step is done: [true, false, false] draws "✓ ··· 2 ··· 3". */
  steps: boolean[];
  /**
   * "card" = 43px lines (Home preparation card, the default).
   * "nav" = 48px lines (onboarding navigation bar, 156px wide for 3 steps); a line between two done steps is solid.
   */
  size?: "card" | "nav";
  className?: string;
};

/** Row of 20px step dots joined by dotted lines (Figma "Step Progress"). */
export function StepProgress({ steps, size = "card", className = "" }: StepProgressProps) {
  const done = steps.filter(Boolean).length;
  const lineWidth = size === "nav" ? 48 : 43;
  return (
    <ol
      aria-label={`${done} of ${steps.length} steps done`}
      className={`flex w-fit items-center ${className}`}
    >
      {steps.map((isDone, index) => {
        const solid = size === "nav" && isDone && steps[index - 1];
        const line = size === "nav" ? (solid ? "step-line-48-done" : "step-line-48") : "step-line";
        return (
          <li key={index} className="flex items-center" aria-label={`Step ${index + 1}${isDone ? ", done" : ""}`}>
            {index > 0 && (
              <span className="relative h-0 shrink-0" style={{ width: lineWidth }} aria-hidden>
                <Asset name={line} width={lineWidth} height={2} className="absolute -top-0.5 left-0" />
              </span>
            )}
            {isDone ? (
              <span className="relative size-5 shrink-0 rounded-card bg-tyto-black">
                <Asset name="step-check" width={10.681} height={7.97784} className="absolute left-[5.15px] top-[6.15px]" />
              </span>
            ) : (
              <span
                aria-hidden
                className="flex size-5 shrink-0 items-center justify-center rounded-card border-[1.5px] border-tyto-black text-cap text-tyto-black-hover"
              >
                {index + 1}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
