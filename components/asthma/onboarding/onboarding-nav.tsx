import Link from "next/link";
import { StepProgress } from "@/components/step-progress";

export type OnboardingNavProps = {
  /** One entry per onboarding step, true when the dot is drawn as done. */
  steps: boolean[];
  /** Shows "Skip" on the right, linking here. */
  skipHref?: string;
};

/** 44px navigation bar of the onboarding hub and end screens: step progress in the middle, "Skip" on the right (Figma "Navigation"). */
export function OnboardingNav({ steps, skipHref }: OnboardingNavProps) {
  return (
    <header className="relative h-11 shrink-0">
      <StepProgress steps={steps} size="nav" className="absolute left-[calc(50%-0.5px)] top-1/2 -translate-x-1/2 -translate-y-1/2" />
      {skipHref ? (
        <Link
          href={skipHref}
          className="absolute right-3 top-[calc(50%+0.5px)] -translate-y-1/2 text-button-s whitespace-nowrap text-tyto-black after:absolute after:-inset-x-3 after:-inset-y-3.5"
        >
          Skip
        </Link>
      ) : null}
    </header>
  );
}
