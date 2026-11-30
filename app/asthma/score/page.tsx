import type { Metadata } from "next";
import type { ReactNode } from "react";
import { TextBlock } from "@/components/text-block";
import { AsthmaScoreCard } from "@/components/asthma/score/asthma-score-card";
import { ClinicianIcon, InfoIcon, MedicalSupportIcon, QuestionnaireIcon } from "@/components/asthma/score/expect-icons";
import { ScoreFooter } from "@/components/asthma/score/score-footer";
import { ScoreSteps } from "@/components/asthma/score/score-steps";
import { SkipLink } from "@/components/asthma/score/skip-link";

export const metadata: Metadata = { title: "Asthma score · Tyto" };

const EXPECTATIONS: Array<{ icon: ReactNode; text: string }> = [
  { icon: <ClinicianIcon />, text: "A quick, clinically backed asthma check-in" },
  {
    icon: <QuestionnaireIcon />,
    text: "Includes the Asthma Control Test (ACT), a trusted tool used by doctors, and a few questions about asthma history",
  },
  { icon: <MedicalSupportIcon />, text: "You’ll get your ACT score and personalized support recommendations" },
];

// Asthma score intro. Figma node 0:22919.
export default function AsthmaScoreIntroPage() {
  return (
    <div className="flex flex-1 flex-col bg-tyto-off">
      {/* Figma "Navigation": no back arrow here, the bar sits 2px under the status bar */}
      <header className="relative h-10 shrink-0">
        <ScoreSteps size="compact" className="absolute left-[calc(50%-0.5px)] top-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute right-3 top-[calc(50%+0.5px)] flex -translate-y-1/2">
          <SkipLink />
        </div>
      </header>

      <main className="flex flex-col pb-[15px]">
        <div className="mt-3 px-3">
          <TextBlock title="Let's personalize your asthma care" className="py-2">
            Discover your asthma score and get personalized guidance to stay in control.
          </TextBlock>
        </div>

        <div className="mt-7 flex flex-col items-center gap-10 px-6">
          {/* Figma sets this block 352px wide, wider than its 327px column */}
          <div className="-mx-3 flex self-stretch">
            <AsthmaScoreCard score={null} />
          </div>

          <section className="flex w-full flex-col items-start gap-5">
            <h2 className="w-full text-s1">What to expect?</h2>
            <ul className="flex w-full max-w-[319px] flex-col items-start gap-5">
              {EXPECTATIONS.map(({ icon, text }) => (
                <li key={text} className="flex w-full items-start gap-4">
                  {icon}
                  <p className="min-w-0 flex-1 text-b1 break-words">{text}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-[29px] flex items-start gap-4 pl-[23px] pr-8">
          <InfoIcon />
          <p className="min-w-0 flex-1 text-cap break-words">
            The Asthma Control Test (ACT) is not a medical device. It is not intended for diagnosis or treatment and does not replace professional
            medical advice.
          </p>
        </div>
      </main>

      <ScoreFooter label="Start assessment" href="/asthma/score/questions" />
    </div>
  );
}
