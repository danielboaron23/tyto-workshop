import { useId } from "react";
import { Asset } from "@/components/asset";
import { ASTHMA_SCORE_MAX } from "@/lib/data/asthma-scores";
import { getScoreBand } from "./score-bands";

export type AsthmaScoreCardProps = {
  /** The score out of 25, or null for the "Not yet assessed" state of the intro screen. */
  score: number | null;
};

// The ring is 144px with a 9.36px band (Figma "Score"): the arc runs on the middle of the band and has round ends.
const RING_SIZE = 144;
const BAND = 9.36;
const RADIUS = (RING_SIZE - BAND) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const LEGEND: Array<[asset: string, label: string, name: string]> = [
  ["score-legend-green", "≥ 20", "20 or more: well controlled"],
  ["score-legend-yellow", "16-19", "16 to 19: not well controlled"],
  ["score-legend-magenta", "≤ 15", "15 or less: poorly controlled"],
];

/** "Asthma Score" block: title, score ring, legend and status chip (Figma "Asthma Score"). */
export function AsthmaScoreCard({ score }: AsthmaScoreCardProps) {
  const gradientId = useId();
  const band = score === null ? null : getScoreBand(score);
  const fraction = score === null ? 0 : Math.min(Math.max(score / ASTHMA_SCORE_MAX, 0), 1);
  // The round ends add half a band at each side, so the dash itself is that much shorter.
  const arcLength = Math.max(fraction * CIRCUMFERENCE - BAND, 0.01);

  return (
    <section className="mx-auto flex w-full max-w-[352px] flex-col items-center justify-center gap-2 py-5">
      <h2 className="text-center text-h4 whitespace-nowrap">Asthma Score</h2>
      <div className="flex w-full flex-col items-center gap-5">
        <div className="relative h-36 w-full">
          <div
            role="img"
            aria-label={score === null ? "Asthma score: not yet assessed" : `Asthma score: ${score} out of ${ASTHMA_SCORE_MAX}`}
            className="absolute left-1/2 top-1/2 size-36 -translate-x-1/2 -translate-y-1/2"
          >
            <Asset name="score-ring-track" width={RING_SIZE} height={RING_SIZE} className="absolute inset-0" />
            {band && fraction > 0 ? (
              // Data-driven arc: score / 25 of the ring, clockwise from 12 o'clock, with the gradient of the Figma arc.
              <svg width={RING_SIZE} height={RING_SIZE} viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`} fill="none" className="absolute inset-0" aria-hidden>
                <defs>
                  <linearGradient
                    id={gradientId}
                    gradientUnits="userSpaceOnUse"
                    x1="122.609"
                    y1="19.1617"
                    x2="24.261"
                    y2="125.336"
                    gradientTransform="rotate(90 72 72)"
                  >
                    <stop stopColor={band.arc[0]} />
                    <stop offset="1" stopColor={band.arc[1]} />
                  </linearGradient>
                </defs>
                <circle
                  cx={RING_SIZE / 2}
                  cy={RING_SIZE / 2}
                  r={RADIUS}
                  stroke={`url(#${gradientId})`}
                  strokeWidth={BAND}
                  strokeLinecap="round"
                  strokeDasharray={`${arcLength} ${CIRCUMFERENCE}`}
                  strokeDashoffset={-BAND / 2}
                  transform="rotate(-90 72 72)"
                />
              </svg>
            ) : null}
            {/* Figma centers the number 7px above the middle; the browser sets Inter 1px higher in its line box, so 6px here */}
            <p
              aria-hidden
              className={`absolute top-[calc(50%-6px)] -translate-x-1/2 -translate-y-1/2 text-[40px] font-extrabold tracking-[-0.4px] whitespace-nowrap ${
                band ? `left-1/2 leading-[1.3] ${band.numberClass}` : "left-[calc(50%+0.5px)] leading-[34px] text-tyto-gray-5"
              }`}
            >
              {score ?? "--"}
            </p>
            <p aria-hidden className="absolute left-1/2 top-[calc(50%+14px)] -translate-x-1/2 text-b1 whitespace-pre">
              {/* Figma sets a leading space before the slash */}
              {` /${ASTHMA_SCORE_MAX}`}
            </p>
          </div>

          {band ? (
            <ul className="absolute left-[calc(50%+120.5px)] top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-start gap-2">
              {LEGEND.map(([asset, label, name]) => (
                <li key={asset} className="flex w-full items-center gap-1" aria-label={name}>
                  <Asset name={asset} width={12} height={12} />
                  <span aria-hidden className="min-w-[33px] text-cap whitespace-nowrap">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <p className={`rounded-[4px] px-2 py-1 text-center text-b1 whitespace-nowrap ${band ? band.chipClass : "bg-tyto-gray-2"}`}>
          {band ? band.status : "Not yet assessed"}
        </p>
      </div>
    </section>
  );
}
