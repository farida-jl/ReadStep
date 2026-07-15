import type { Metadata } from "next";
import { PracticeExperience } from "@/components/PracticeExperience";

export const metadata: Metadata = {
  title: "Practice",
  description: "Practise choosing the correct beginning letter for a word.",
};

export default function PracticePage() {
  return <PracticeExperience />;
}
