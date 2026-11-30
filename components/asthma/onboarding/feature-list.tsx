import { Asset } from "@/components/asset";

export type Feature = {
  /** Bold lead-in, with its colon. */
  label: string;
  text: string;
  /** Figma sets the last item of the welcome screen at line height 1.2 (19px lines); the others have the 21px of B1. */
  tight?: boolean;
};

/** 20px dark dot with a white check in a 28px box (Figma "Completion Proggress", done). */
function CheckDot() {
  return (
    <span className="flex size-7 shrink-0 items-center justify-center" aria-hidden>
      <span className="relative size-5 shrink-0 rounded-card bg-tyto-black">
        <Asset name="step-check" width={10.681} height={7.97784} className="absolute left-[5.15px] top-[6.15px]" />
      </span>
    </span>
  );
}

/** Tinted panel with checked features (Figma "Features Highlight List"). */
export function FeatureList({ features }: { features: Feature[] }) {
  return (
    <ul className="flex w-full max-w-[600px] flex-col items-start gap-6 rounded-card bg-tyto-off p-4">
      {features.map((feature) => (
        // Figma sets the items 311px wide in the 319px panel
        <li key={feature.label} className="flex w-full items-start gap-4 pr-2">
          <CheckDot />
          <p className={`min-w-0 flex-1 break-words text-b1 text-tyto-black ${feature.tight ? "leading-[19px]" : ""}`}>
            <span className="font-bold">{feature.label}</span> {feature.text}
          </p>
        </li>
      ))}
    </ul>
  );
}
