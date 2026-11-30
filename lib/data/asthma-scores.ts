import type { MemberId } from "./members";

/**
 * Past monthly asthma scores for the members who can join the asthma program.
 * No screen shows this history yet: it is kept for a live demo.
 */

export const ASTHMA_SCORE_MAX = 25;

export type AsthmaScoreEntry = {
  /** ISO date, always the 1st of the month. */
  date: string;
  /** Score out of ASTHMA_SCORE_MAX. Higher is better controlled. */
  score: number;
};

export const asthmaScoreHistory: Partial<Record<MemberId, AsthmaScoreEntry[]>> = {
  veronica: [
    { date: "2026-04-01", score: 14 },
    { date: "2026-05-01", score: 16 },
    { date: "2026-06-01", score: 13 },
    { date: "2026-07-01", score: 17 },
    { date: "2026-08-01", score: 19 },
    { date: "2026-09-01", score: 18 },
    { date: "2026-10-01", score: 21 },
    { date: "2026-11-01", score: 20 },
  ],
  john: [
    { date: "2026-04-01", score: 22 },
    { date: "2026-05-01", score: 20 },
    { date: "2026-06-01", score: 21 },
    { date: "2026-07-01", score: 17 },
    { date: "2026-08-01", score: 15 },
    { date: "2026-09-01", score: 18 },
    { date: "2026-10-01", score: 19 },
    { date: "2026-11-01", score: 22 },
  ],
};

/** Oldest first. Empty for members who are not in the asthma program. */
export function getScoreHistory(memberId: MemberId): AsthmaScoreEntry[] {
  return asthmaScoreHistory[memberId] ?? [];
}
