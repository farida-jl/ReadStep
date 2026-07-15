"use client";

import { useState } from "react";
import { PracticeQuestion } from "@/components/PracticeQuestion";
import { allWords, wordFamilies } from "@/data/word-families";
import { useProgress } from "@/hooks/useProgress";

export function PracticeExperience() {
  const [wordIndex, setWordIndex] = useState(1);
  const [questionNumber, setQuestionNumber] = useState(1);
  const { progress, isLoaded, recordCorrectAnswer } = useProgress();
  const target = allWords[wordIndex];
  const family = wordFamilies.find((item) => item.id === target.family);

  const nextQuestion = () => {
    setWordIndex((current) => (current + 7) % allWords.length);
    setQuestionNumber((current) => current + 1);
  };

  if (!family) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12 text-center">
        <h1 className="text-3xl font-black text-ink">Practice is taking a break</h1>
        <p className="mt-3 font-semibold text-slate-600">
          We could not find a word for this question. Please try again.
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-mint-700">
            Quick practice
          </p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-ink sm:text-4xl">
            Find the letter
          </h1>
        </div>
        <div className="rounded-2xl bg-sunshine-100 px-4 py-2 text-center">
          <span className="block text-xs font-extrabold uppercase text-amber-800">Score</span>
          <strong className="text-2xl font-black tabular-nums text-ink">
            {isLoaded ? progress.score : "–"}
          </strong>
        </div>
      </div>

      <PracticeQuestion
        key={`${questionNumber}-${target.word}`}
        target={target}
        family={family}
        questionNumber={questionNumber}
        onCorrect={recordCorrectAnswer}
        onNext={nextQuestion}
      />
    </main>
  );
}
