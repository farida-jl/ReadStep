import type { Metadata } from "next";
import { LearnExperience } from "@/components/LearnExperience";

export const metadata: Metadata = {
  title: "Learn",
  description: "Choose a word family and beginning letter to build a new word.",
};

export default function LearnPage() {
  return <LearnExperience />;
}
