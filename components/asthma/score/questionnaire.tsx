"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Asset } from "@/components/asset";
import { BackHeader } from "@/components/back-header";
import { asthmaQuestions, scoreAnswers, type AsthmaAnswers } from "@/lib/data/asthma-questions";
import { useDemoStore } from "@/lib/demo-store";
import { ScoreFooter } from "./score-footer";
import { SkipLink } from "./skip-link";

const TOTAL = asthmaQuestions.length;

/** The asthma questionnaire: one question per state, single choice, "Next" unlocks once an answer is chosen. Figma node 0:23043. */
export function Questionnaire() {
  const router = useRouter();
  const { setLatestScore } = useDemoStore();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<AsthmaAnswers>({});
  const finished = useRef(false);

  // The page stays mounted (hidden) after a navigation. Once an assessment is finished, start the next one from question 1.
  useLayoutEffect(() => {
    return () => {
      if (!finished.current) return;
      finished.current = false;
      setIndex(0);
      setAnswers({});
    };
  }, []);

  const question = asthmaQuestions[index];
  const selected = answers[question.id];

  function goBack() {
    if (index > 0) setIndex(index - 1);
    else router.push("/asthma/score");
  }

  function goNext() {
    if (!selected) return;
    if (index < TOTAL - 1) {
      setIndex(index + 1);
      return;
    }
    setLatestScore(scoreAnswers(answers));
    finished.current = true;
    router.push("/asthma/score/result");
  }

  return (
    <div className="flex flex-1 flex-col bg-tyto-white">
      <div className="relative">
        <BackHeader onBack={goBack} label={index > 0 ? "Previous question" : "Back"} right={<SkipLink />} className="px-[19.5px]" />
        {/* Figma sets two leading spaces before the title */}
        <p className="pointer-events-none absolute inset-0 flex items-center justify-center text-button-s whitespace-pre">
          {"  Asthma Control Test (4-11 y)"}
        </p>
      </div>

      {/* Figma "Step Counter": the bar is 20px at question 1 and full at the last question */}
      <div className="mx-auto flex w-[136px] items-center justify-center gap-2">
        <div
          role="progressbar"
          aria-label="Questionnaire progress"
          aria-valuemin={1}
          aria-valuemax={TOTAL}
          aria-valuenow={index + 1}
          className="relative h-1.5 w-[100px] shrink-0 rounded-[3px] border border-tyto-gray-3 bg-tyto-white"
        >
          <div
            className="absolute -left-px -top-px h-1.5 rounded-[3px] bg-tyto-purple transition-[width] duration-200"
            style={{ width: 20 + (80 * index) / (TOTAL - 1) }}
          />
        </div>
        <p className="flex items-start gap-0.5 text-b2 whitespace-nowrap" aria-label={`Question ${index + 1} of ${TOTAL}`}>
          <span aria-hidden>{index + 1}</span>
          <span aria-hidden>/</span>
          <span aria-hidden className="text-tyto-purple">
            {TOTAL}
          </span>
        </p>
      </div>

      <main className="flex flex-col pb-6">
        <div className="mt-[37px] flex min-h-[66px] items-start justify-center px-6 pb-5">
          <h1 id="asthma-question" className="min-w-0 flex-1 text-center text-s1 break-words">
            {question.text}
          </h1>
        </div>

        <div className="pl-[30px] pr-[29px]">
          {/* The Figma stroke is drawn inside the list and takes no room, so it is painted over the rows */}
          <div
            role="radiogroup"
            aria-labelledby="asthma-question"
            className="relative mx-auto flex w-full max-w-[345px] flex-col items-start overflow-clip rounded-tile after:pointer-events-none after:absolute after:inset-0 after:rounded-tile after:border after:border-tyto-gray-3"
          >
            {question.answers.map((answer) => {
              const checked = answer.id === selected;
              return (
                <button
                  key={answer.id}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  onClick={() => setAnswers({ ...answers, [question.id]: answer.id })}
                  className="flex min-h-[60px] w-full flex-col items-start justify-center bg-tyto-off pb-px text-left"
                >
                  <span className="flex w-full items-center justify-center gap-2.5 px-3 py-4">
                    {/* The checked box is ours: the Figma screen only shows the empty state */}
                    <span
                      aria-hidden
                      className={`relative block size-6 shrink-0 rounded-[4px] border ${
                        checked ? "border-tyto-purple bg-tyto-purple" : "border-tyto-gray-4 bg-tyto-white"
                      }`}
                    >
                      {checked ? <Asset name="step-check" width={10.681} height={7.97784} className="absolute left-[6.15px] top-[7.15px]" /> : null}
                    </span>
                    <span className="min-w-0 flex-1 text-b1 break-words text-tyto-black">{answer.label}</span>
                  </span>
                  <span aria-hidden className="block h-px w-full bg-tyto-gray-2" />
                </button>
              );
            })}
          </div>
        </div>
      </main>

      <ScoreFooter label="Next" onClick={goNext} disabled={!selected} />
    </div>
  );
}
