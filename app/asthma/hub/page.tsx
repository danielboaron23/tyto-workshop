import type { Metadata } from "next";
import { OnboardingHub } from "@/components/asthma/onboarding/onboarding-hub";

export const metadata: Metadata = { title: "Get started · Tyto" };

// Onboarding hub. Figma nodes 0:22255, 0:22285, 0:22315, 0:22305.
export default function AsthmaHubPage() {
  return <OnboardingHub />;
}
