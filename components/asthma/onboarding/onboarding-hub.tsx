"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Asset } from "@/components/asset";
import { SelfCheckupIllustration } from "@/components/illustrations";
import { PrimaryButton } from "@/components/primary-button";
import { TextBlock } from "@/components/text-block";
import { getMember } from "@/lib/data/members";
import { useDemoStore } from "@/lib/demo-store";
import { ExamSheet } from "./exam-sheet";
import { HubCardCurrent, HubCardDone, HubCardLocked } from "./hub-card";
import { OnboardingNav } from "./onboarding-nav";

// Figma draws the same "✓ ··· 2 ··· 3" in all four hub frames (0:22255, 0:22285, 0:22315, 0:22305),
// so the bar does not follow the steps here. The end screen (0:22296) draws all three as done.
const HUB_PROGRESS = [true, false, false];

const SCORE_TITLE = "Find out my asthma score";
const EXAM_TITLE = "Experience instant wheeze detection";

const addPatient = <Asset name="illustration-add-patient" width={68} height={65.013} className="absolute left-0 top-0" />;
const personalizedPlan = <Asset name="illustration-personalized-plan" width={68} height={64} className="absolute left-0 top-0" />;
const lungs = <Asset name="illustration-lungs" width={68} height={64} className="absolute left-0 top-0" />;

/** Onboarding hub: three step cards driven by the demo store. Figma nodes 0:22255, 0:22285, 0:22315, 0:22305. */
export function OnboardingHub() {
  const router = useRouter();
  const { steps, selectedMemberId, hydrated, setStep } = useDemoStore();
  const [sheetOpen, setSheetOpen] = useState(false);

  const nothingDone = !steps.join && !steps.score && !steps.exam;
  const allDone = steps.join && steps.score && steps.exam;

  // All three steps done: the hub hands over to the end screen.
  useEffect(() => {
    if (hydrated && allDone) router.replace("/asthma/done");
  }, [hydrated, allDone, router]);

  // The page stays mounted when the user leaves it (cacheComponents): do not come back to an open sheet.
  useLayoutEffect(() => () => setSheetOpen(false), []);

  const closeSheet = useCallback(() => setSheetOpen(false), []);
  const markExamDone = useCallback(() => {
    setStep("exam");
    setSheetOpen(false);
  }, [setStep]);

  return (
    <div className="flex flex-1 flex-col bg-tyto-off">
      <OnboardingNav steps={HUB_PROGRESS} skipHref="/" />

      {/* Hidden until the saved steps are read, so a returning user never sees the empty state flash */}
      <main className={`flex flex-col pb-8 ${hydrated ? "" : "invisible"}`}>
        <TextBlock title={nothingDone ? "Let’s get started!" : "Keep going!"} className="mt-2 px-3 py-2">
          Be prepared for daily care and flare-ups by completing all steps
        </TextBlock>

        <ol className="mt-[38px] flex flex-col items-center gap-3 pl-3 pr-[13px]">
          {steps.join ? (
            <HubCardDone title={`${getMember(selectedMemberId).firstName} selected`} />
          ) : (
            <HubCardCurrent title="Join asthma management" description="Select who has asthma" time="1 min" illustration={addPatient}>
              <PrimaryButton href="/asthma/select-member" className="">
                Select member
              </PrimaryButton>
            </HubCardCurrent>
          )}

          {steps.score ? (
            <HubCardDone title={SCORE_TITLE} />
          ) : steps.join ? (
            <HubCardCurrent title={SCORE_TITLE} description="Answer a few questions to tailor your care" time="4 min" illustration={personalizedPlan}>
              <PrimaryButton href="/asthma/score" className="">
                Start personalization
              </PrimaryButton>
            </HubCardCurrent>
          ) : (
            <HubCardLocked title={SCORE_TITLE} time="4 min" illustration={personalizedPlan} />
          )}

          {steps.exam ? (
            <HubCardDone title={EXAM_TITLE} />
          ) : steps.join ? (
            <HubCardCurrent
              title={EXAM_TITLE}
              description="Discover how Tyto helps during flare-ups"
              time="2 min"
              // Figma: lungs while the score step is open (0:22285), the hand with the device once it is done (0:22315)
              illustration={steps.score ? <SelfCheckupIllustration /> : lungs}
            >
              <PrimaryButton onClick={() => setSheetOpen(true)} className="">
                Show me how
              </PrimaryButton>
            </HubCardCurrent>
          ) : (
            <HubCardLocked title={EXAM_TITLE} time="2 min" illustration={lungs} />
          )}
        </ol>
      </main>

      <div className="pb-safe" />
      <ExamSheet open={sheetOpen} onDone={markExamDone} onClose={closeSheet} />
    </div>
  );
}
