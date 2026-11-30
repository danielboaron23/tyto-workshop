import { Asset } from "@/components/asset";

export type ScoreStepsProps = {
  /** "compact" = 48px lines, 156px wide (score intro). "wide" = 86px lines, 232px wide (score result). */
  size: "compact" | "wide";
  className?: string;
};

const LINE_WIDTH = { compact: 48, wide: 86 } as const;

/**
 * Onboarding progress on the asthma score screens: steps 1 and 2 done, step 3 to go
 * (Figma "Step Progress", 3 steps, 2 completed). The line between two done steps is solid.
 * Not the shared StepProgress: these screens need 86px lines, a darker second dot and their own number color.
 */
export function ScoreSteps({ size, className = "" }: ScoreStepsProps) {
  const lineWidth = LINE_WIDTH[size];
  const check = <Asset name="step-check" width={10.681} height={7.97784} className="absolute left-[5.15px] top-[6.15px]" />;
  const line = (kind: "solid" | "dotted") => (
    <span className="relative h-0 shrink-0" style={{ width: lineWidth }} aria-hidden>
      <Asset
        name={`step-line-${lineWidth}${kind === "solid" ? "-done" : ""}`}
        width={lineWidth}
        height={2}
        className="absolute -top-0.5 left-0"
      />
    </span>
  );

  return (
    <ol aria-label="2 of 3 steps done" className={`flex w-fit items-center ${className}`}>
      <li className="flex items-center" aria-label="Step 1, done">
        <span className="relative size-5 shrink-0 rounded-card bg-tyto-black">{check}</span>
      </li>
      <li className="flex items-center" aria-label="Step 2, done">
        {line("solid")}
        {/* Figma fills the second dot with "Hover Tyto black" */}
        <span className="relative size-5 shrink-0 rounded-card bg-tyto-black-hover">{check}</span>
      </li>
      <li className="flex items-center" aria-label="Step 3">
        {line("dotted")}
        <span
          aria-hidden
          className={`flex size-5 shrink-0 items-center justify-center rounded-card border-[1.5px] border-tyto-black text-cap ${
            size === "compact" ? "text-tyto-black" : "text-tyto-black-hover"
          }`}
        >
          3
        </span>
      </li>
    </ol>
  );
}
