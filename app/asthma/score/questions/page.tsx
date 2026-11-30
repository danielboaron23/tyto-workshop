import type { Metadata } from "next";
import { Questionnaire } from "@/components/asthma/score/questionnaire";

export const metadata: Metadata = { title: "Asthma questionnaire · Tyto" };

// Asthma questionnaire. Figma node 0:23043.
export default function AsthmaQuestionsPage() {
  return <Questionnaire />;
}
