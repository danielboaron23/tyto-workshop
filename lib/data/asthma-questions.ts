/**
 * The asthma questionnaire of the demo: 11 questions a parent answers about their child.
 * The wording is our own demo text. It is not the licensed Asthma Control Test and must not be used as a clinical tool.
 *
 * Scoring rule: each of the 7 "symptom" questions gives 0 (worst) to 3 (best) points, "history" questions give none.
 * score = 5 + round(20 * points / 21), a whole number from 5 (all worst) to 25 (all best).
 */

export type AsthmaAnswer = {
  id: string;
  label: string;
  /** Points towards the score. Only the answers of symptom questions have them. */
  points?: number;
};

export type AsthmaQuestion = {
  id: string;
  /** "symptom" questions count towards the score, "history" questions are context only. */
  kind: "symptom" | "history";
  text: string;
  answers: AsthmaAnswer[];
};

/** Chosen answer id per question id. */
export type AsthmaAnswers = Record<string, string>;

export const ASTHMA_SCORE_MIN = 5;
export const ASTHMA_SCORE_RANGE = 20;

export const asthmaQuestions: AsthmaQuestion[] = [
  {
    id: "sleep",
    kind: "symptom",
    text: "How has your child been sleeping lately?",
    answers: [
      { id: "sleep-3", label: "Sleeps through the night", points: 3 },
      { id: "sleep-2", label: "A cough now and then", points: 2 },
      { id: "sleep-1", label: "Wakes up coughing some nights", points: 1 },
      { id: "sleep-0", label: "Wakes up coughing most nights", points: 0 },
    ],
  },
  {
    id: "play",
    kind: "symptom",
    text: "What happens when your child runs around or plays sports?",
    answers: [
      { id: "play-3", label: "Keeps up with no trouble", points: 3 },
      { id: "play-2", label: "Gets a little winded", points: 2 },
      { id: "play-1", label: "Has to stop and rest", points: 1 },
      { id: "play-0", label: "Avoids active play", points: 0 },
    ],
  },
  {
    id: "rescue-inhaler",
    kind: "symptom",
    text: "How often has the rescue (quick-relief) inhaler come out lately?",
    answers: [
      { id: "rescue-inhaler-3", label: "It hasn't been needed", points: 3 },
      { id: "rescue-inhaler-2", label: "Once or twice this month", points: 2 },
      { id: "rescue-inhaler-1", label: "A few times a week", points: 1 },
      { id: "rescue-inhaler-0", label: "Every day", points: 0 },
    ],
  },
  {
    id: "school",
    kind: "symptom",
    text: "Has asthma kept your child home from school or daycare this month?",
    answers: [
      { id: "school-3", label: "No days missed", points: 3 },
      { id: "school-2", label: "1 day", points: 2 },
      { id: "school-1", label: "2 or 3 days", points: 1 },
      { id: "school-0", label: "4 days or more", points: 0 },
    ],
  },
  {
    id: "day-cough",
    kind: "symptom",
    text: "How much coughing do you notice during the day?",
    answers: [
      { id: "day-cough-3", label: "Hardly any", points: 3 },
      { id: "day-cough-2", label: "On some days", points: 2 },
      { id: "day-cough-1", label: "On most days", points: 1 },
      { id: "day-cough-0", label: "All day, every day", points: 0 },
    ],
  },
  {
    id: "tight-chest",
    kind: "symptom",
    text: "Does your child complain of a tight chest or trouble catching a breath?",
    answers: [
      { id: "tight-chest-3", label: "Never", points: 3 },
      { id: "tight-chest-2", label: "Rarely", points: 2 },
      { id: "tight-chest-1", label: "Every week", points: 1 },
      { id: "tight-chest-0", label: "Almost every day", points: 0 },
    ],
  },
  {
    id: "plans",
    kind: "symptom",
    text: "Has asthma changed family plans lately, like a trip or a sleepover?",
    answers: [
      { id: "plans-3", label: "No, never", points: 3 },
      { id: "plans-2", label: "Once", points: 2 },
      { id: "plans-1", label: "A few times", points: 1 },
      { id: "plans-0", label: "Many times", points: 0 },
    ],
  },
  {
    id: "diagnosis",
    kind: "history",
    text: "When was your child first told they have asthma?",
    answers: [
      { id: "diagnosis-recent", label: "Within the last year" },
      { id: "diagnosis-1-3", label: "1 to 3 years ago" },
      { id: "diagnosis-3-plus", label: "More than 3 years ago" },
      { id: "diagnosis-unsure", label: "I'm not sure" },
    ],
  },
  {
    id: "urgent-care",
    kind: "history",
    text: "Any urgent care or ER visits for breathing trouble in the past year?",
    answers: [
      { id: "urgent-care-none", label: "No" },
      { id: "urgent-care-once", label: "Yes, once" },
      { id: "urgent-care-more", label: "Yes, more than once" },
    ],
  },
  {
    id: "triggers",
    kind: "history",
    text: "What sets off your child's symptoms most often?",
    answers: [
      { id: "triggers-colds", label: "Colds or flu" },
      { id: "triggers-sports", label: "Running and sports" },
      { id: "triggers-allergens", label: "Dust, pollen or pets" },
      { id: "triggers-cold-air", label: "Cold air" },
      { id: "triggers-smoke", label: "Smoke or strong smells" },
      { id: "triggers-unsure", label: "I'm not sure" },
    ],
  },
  {
    id: "action-plan",
    kind: "history",
    text: "Does your child have a written asthma action plan?",
    answers: [
      { id: "action-plan-used", label: "Yes, and we use it" },
      { id: "action-plan-unused", label: "Yes, but we rarely use it" },
      { id: "action-plan-none", label: "No" },
      { id: "action-plan-unsure", label: "I'm not sure" },
    ],
  },
];

/** The asthma score (5 to 25) for a set of answers. Unanswered symptom questions count as 0 points. */
export function scoreAnswers(answers: AsthmaAnswers): number {
  let points = 0;
  let maxPoints = 0;
  for (const question of asthmaQuestions) {
    if (question.kind !== "symptom") continue;
    maxPoints += Math.max(...question.answers.map((answer) => answer.points ?? 0));
    points += question.answers.find((answer) => answer.id === answers[question.id])?.points ?? 0;
  }
  return ASTHMA_SCORE_MIN + Math.round((ASTHMA_SCORE_RANGE * points) / maxPoints);
}
