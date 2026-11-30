import type { Metadata } from "next";
import { Suspense } from "react";
import { ScoreResult, ScoreResultShell } from "@/components/asthma/score/score-result";

export const metadata: Metadata = { title: "Your asthma score · Tyto" };

// Score result. Figma nodes 0:22992, 0:23009, 0:23026.
export default function AsthmaScoreResultPage() {
  return (
    // ScoreResult reads ?score= with useSearchParams, so it renders in the browser, behind this boundary.
    <Suspense fallback={<ScoreResultShell />}>
      <ScoreResult />
    </Suspense>
  );
}
