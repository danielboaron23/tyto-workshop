import { Asset } from "@/components/asset";
import { OnboardingFooter } from "@/components/asthma/onboarding/onboarding-footer";
import { PrimaryButton } from "@/components/primary-button";

export type ScoreFooterProps = {
  /** Button text. */
  label: string;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
};

/** Sticky footer of the asthma score screens: the onboarding footer with a purple button that ends in a ">" (Figma "Footer"). */
export function ScoreFooter({ label, href, onClick, disabled }: ScoreFooterProps) {
  return (
    <OnboardingFooter>
      <PrimaryButton href={href} onClick={onClick} disabled={disabled}>
        {label}
        <Asset name="score-arrow-right-white" width={20} height={20} />
      </PrimaryButton>
    </OnboardingFooter>
  );
}
