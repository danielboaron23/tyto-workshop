import type { Metadata } from "next";
import { Asset } from "@/components/asset";
import { FeatureList, type Feature } from "@/components/asthma/onboarding/feature-list";
import { OnboardingFooter } from "@/components/asthma/onboarding/onboarding-footer";
import { BackHeader } from "@/components/back-header";
import { PrimaryButton } from "@/components/primary-button";
import { TextBlock } from "@/components/text-block";

export const metadata: Metadata = { title: "Asthma management · Tyto" };

const FEATURES: Feature[] = [
  { label: "Check lungs at home:", text: "Spot wheeze or breathing changes with a guided exam" },
  { label: "Connect with a doctor fast:", text: "Get expert care for diagnosis, reassurance, or next steps" },
  { label: "Support that adapts:", text: "Personalized check-ins and alerts as asthma changes" },
  { label: "Track your asthma score:", text: "Monitor, spot trends, and share with your doctor", tight: true },
];

// Program welcome. Figma node 0:22246.
export default function AsthmaWelcomePage() {
  return (
    <div className="flex flex-1 flex-col bg-tyto-white">
      <BackHeader />

      <main className="flex flex-col items-center pb-[47.5px]">
        {/* 330x200 in Figma, 1.5px left of the center; it only shrinks on screens narrower than the drawing */}
        <div className="mt-[23px] flex w-full justify-center">
          <Asset name="illustration-asthma-welcome" width={330} height={200} className="relative -left-[1.5px] !h-auto !max-w-full !shrink" />
        </div>
        <TextBlock title="Manage asthma with confidence" className="px-3 py-2">
          Getting started takes just a few minutes
        </TextBlock>
        <div className="mt-[21.5px] flex w-full justify-center px-3">
          <FeatureList features={FEATURES} />
        </div>
      </main>

      <OnboardingFooter>
        <PrimaryButton href="/asthma/hub">Get Started</PrimaryButton>
      </OnboardingFooter>
    </div>
  );
}
