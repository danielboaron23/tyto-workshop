import { Asset } from "./asset";

export type StepProgressProps = {
  /** One entry per step, true when the step is done: [true, false, false] draws "✓ ··· 2 ··· 3". */
  steps: boolean[];
  className?: string;
};

/** Row of 20px step dots joined by dotted lines (Figma "Step Progress"). */
export function StepProgress({ steps, className = "" }: StepProgressProps) {
  const done = steps.filter(Boolean).length;
  return (
    <ol
      aria-label={`${done} of ${steps.length} steps done`}
      className={`flex w-fit items-center ${className}`}
    >
      {steps.map((isDone, index) => (
        <li key={index} className="flex items-center" aria-label={`Step ${index + 1}${isDone ? ", done" : ""}`}>
          {index > 0 && (
            <span className="relative h-0 w-[43px]" aria-hidden>
              <Asset name="step-line" width={43} height={2} className="absolute -top-0.5 left-0" />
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
      ))}
    </ol>
  );
}
