"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { TextBlock } from "@/components/text-block";
import { ASTHMA_SCORE_MAX } from "@/lib/data/asthma-scores";
import { useDemoStore } from "@/lib/demo-store";
import { AsthmaScoreCard } from "./asthma-score-card";
import { getScoreBand } from "./score-bands";
import { ScoreFooter } from "./score-footer";
import { ScoreSteps } from "./score-steps";

/** A whole score from 0 to 25 out of the ?score= parameter, or null when it is missing or not valid. */
function parseScoreParam(value: string | null): number | null {
  if (value === null || !/^\d{1,2}$/.test(value)) return null;
  const score = Number(value);
  return score <= ASTHMA_SCORE_MAX ? score : null;
}

/** The empty screen shown while the score is not known yet. */
export function ScoreResultShell() {
  return <div className="flex flex-1 flex-col bg-tyto-off" />;
}

/**
 * Score result. Figma nodes 0:22992 (20 or more), 0:23009 (16 to 19), 0:23026 (15 or less).
 * Shows the latest score of the demo store; ?score=NN overrides it, so a facilitator can open a variant directly.
 */
export function ScoreResult() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { latestScore, steps, hydrated, setStep, setLatestScore } = useDemoStore();
  const override = parseScoreParam(searchParams.get("score"));
  const score = override ?? latestScore;
  const missing = hydrated && score === null;

  // Nothing to show before the questionnaire has been answered.
  useEffect(() => {
    if (missing) router.replace("/asthma/score");
  }, [missing, router]);

  if (score === null) return <ScoreResultShell />;

  const band = getScoreBand(score);

  function handleContinue() {
    // A score shown through ?score= becomes the latest score, so the next screens tell the same story.
    if (override !== null) setLatestScore(override);
    setStep("score");
    router.push(steps.join && steps.exam ? "/asthma/done" : "/asthma/hub");
  }

  return (
    <div className="flex flex-1 flex-col bg-tyto-off">
      {/* Figma "navigation": 54px, starting 2px under the status bar */}
      <header className="flex h-[52px] shrink-0 items-center justify-center pb-0.5">
        <ScoreSteps size="wide" />
      </header>

      <main className="flex flex-col pb-6">
        <TextBlock title="Asthma score & personalized support" className="px-3 pb-[9px] pt-2.5" />

        <div className="mt-3">
          <AsthmaScoreCard score={score} />
        </div>

        <section className="mt-[35px] flex flex-col gap-4 pl-[21px] pr-5 break-words">
          <h2 className="text-s1">{band.headline}</h2>
          <div className="text-b2">
            <p className="mb-3.5">Based on your ACT score, asthma history, symptoms and risk factors we’ll support you with:</p>
            {/* Bullets are drawn at the size and place of the Figma "•" (3.5px, 21px indent): browser discs are bigger */}
            <ul role="list">
              {band.support.map((item) => (
                <li
                  key={item}
                  className="relative ms-[21px] before:absolute before:-left-[12.25px] before:top-[9.25px] before:size-[3.5px] before:rounded-full before:bg-tyto-black"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <ScoreFooter label="Continue" onClick={handleContinue} />
    </div>
  );
}
