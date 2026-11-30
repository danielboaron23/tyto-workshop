export type ScoreBandId = "well" | "notWell" | "poor";

export type ScoreBand = {
  id: ScoreBandId;
  /** Text of the status chip under the ring. */
  status: string;
  /** Headline of the support section. */
  headline: string;
  /** The three support bullets. */
  support: [string, string, string];
  /** Color class of the big score number. */
  numberClass: string;
  /** Fill class of the status chip (the band color at 15%). */
  chipClass: string;
  /** Arc gradient, from its start at 12 o'clock to its end (Figma "Gradient/Green", "/Yellow", "/Magenta": no tokens). */
  arc: [from: string, to: string];
};

/** The three result variants. Figma nodes 0:22992, 0:23009, 0:23026. */
export const SCORE_BANDS: Record<ScoreBandId, ScoreBand> = {
  well: {
    id: "well",
    status: "Well-Controlled",
    headline: "Let’s keep you in control",
    support: [
      "Monthly check-ins to help you stay on track",
      "Tips to prevent symptoms before they start",
      "Guided lung exams to monitor changes when they happen",
    ],
    numberClass: "text-tyto-green",
    // Figma variable "Green/15%" (#00b970 at 15%): a darker green than Tyto Green, no token.
    chipClass: "bg-[rgb(0_185_112/0.15)]",
    arc: ["#97f7bd", "var(--color-tyto-green)"],
  },
  notWell: {
    id: "notWell",
    status: "Not well-Controlled",
    headline: "Let’s get ahead of symptoms",
    support: [
      "Check-ins every 2 weeks to spot early signs of change",
      "Support based on your symptoms and triggers",
      "Guided lung exams to track your status",
    ],
    numberClass: "text-tyto-yellow",
    chipClass: "bg-tyto-yellow/15",
    arc: ["#ffe27e", "var(--color-tyto-yellow)"],
  },
  poor: {
    id: "poor",
    status: "Poorly Controlled",
    headline: "Your asthma needs attention",
    support: [
      "Weekly check-ins to stabilize your symptoms",
      "Smart guidance tailored to how you’re feeling",
      "Guided lung exams to monitor and adjust as needed",
    ],
    numberClass: "text-tyto-magenta",
    chipClass: "bg-tyto-error/15",
    arc: ["#fda7b8", "var(--color-tyto-magenta)"],
  },
};

/** 20 or more = well controlled, 16 to 19 = not well controlled, 15 or less = poorly controlled. */
export function getScoreBand(score: number): ScoreBand {
  if (score >= 20) return SCORE_BANDS.well;
  if (score >= 16) return SCORE_BANDS.notWell;
  return SCORE_BANDS.poor;
}
