import type { Metadata } from "next";
import { Asset } from "@/components/asset";
import { OnboardingFooter } from "@/components/asthma/onboarding/onboarding-footer";
import { OnboardingNav } from "@/components/asthma/onboarding/onboarding-nav";
import { PrimaryButton } from "@/components/primary-button";
import { TextBlock } from "@/components/text-block";

export const metadata: Metadata = { title: "You made it · Tyto" };

// Onboarding end. Figma node 0:22296.
export default function AsthmaDonePage() {
  return (
    <div className="flex flex-1 flex-col bg-tyto-off">
      <OnboardingNav steps={[true, true, true]} />

      <main className="flex flex-col items-center pb-8">
        {/*
          Figma "Animation" (0:22302) is a still: a full-screen picture cropped to the 375.55x282.776 band that holds the drawing
          (picture height 287.15% of the band, moved up by 44.95%). The same crop is drawn here and scales with the column; nothing moves.
        */}
        <div className="relative mt-[39px] aspect-[375.55/282.776] w-full overflow-hidden">
          <Asset
            name="illustration-onboarding-end"
            ext="png"
            width={375.55}
            height={812}
            className="absolute left-0"
            style={{ width: "100%", height: "287.15%", top: "-44.95%" }}
          />
        </div>
        <TextBlock title="You made it!" className="mt-[28.6px] px-3 py-2">
          {/* Figma fits "…care at" on the first line of the 345px box; in the browser the same line is half a pixel wider */}
          <span className="min-[375px]:whitespace-nowrap">Welcome to your personalized asthma care at</span> home
        </TextBlock>
      </main>

      <OnboardingFooter>
        <PrimaryButton href="/care-center">Explore care center</PrimaryButton>
      </OnboardingFooter>
    </div>
  );
}
