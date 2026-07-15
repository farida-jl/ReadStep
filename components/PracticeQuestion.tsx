"use client";

import { useMemo, useState } from "react";
import { PronunciationButton } from "@/components/PronunciationButton";
import type { PhonicsWord, WordFamily } from "@/types/phonics";

type PracticeQuestionProps = {
  target: PhonicsWord;
  family: WordFamily;
  questionNumber: number;
  onCorrect: (word: string) => void;
  onNext: () => void;
};

export function PracticeQuestion({
  target,
  family,
  questionNumber,
  onCorrect,
  onNext,
}: PracticeQuestionProps) {
  const [wrongChoices, setWrongChoices] = useState<string[]>([]);
  const [isCorrect, setIsCorrect] = useState(false);

  const choices = useMemo(() => {
    const answerIndex = family.words.findIndex(
      (word) => word.beginning === target.beginning,
    );
    const otherChoices = family.words
      .filter((word) => word.beginning !== target.beginning)
      .map((word) => word.beginning);
    const offset = Math.max(answerIndex, 0) % Math.max(otherChoices.length, 1);
    const rotated = [...otherChoices.slice(offset), ...otherChoices.slice(0, offset)];

    return [target.beginning, ...rotated.slice(0, 3)].sort((a, b) =>
      a.localeCompare(b),
    );
  }, [family.words, target.beginning]);

  const chooseAnswer = (choice: string) => {
    if (isCorrect || wrongChoices.includes(choice)) return;

    if (choice === target.beginning) {
      setIsCorrect(true);
      onCorrect(target.word);
      return;
    }

    setWrongChoices((current) => [...current, choice]);
  };

  return (
    <section
      className="rounded-[2rem] border border-white bg-white p-5 shadow-soft sm:p-8"
      aria-labelledby="practice-prompt"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="rounded-full bg-sky-100 px-3 py-1 text-sm font-extrabold text-sky-700">
          Question {questionNumber}
        </p>
        <p className="text-sm font-bold text-slate-600">
          Family <span className="text-lg font-black text-ink">-{family.id}</span>
        </p>
      </div>

      <div className="mt-6 text-center">
        <div className="text-7xl sm:text-8xl" aria-hidden="true">
          {target.emoji}
        </div>
        <div className="mt-3 flex items-center justify-center gap-2">
          <span className="text-4xl font-black tracking-wide text-ink sm:text-5xl">
            _{target.family}
          </span>
          <PronunciationButton
            text={target.word}
            ariaLabel={`Hear the word for this picture`}
          />
        </div>
        <p className="mt-2 font-bold text-mint-700" lang="th">
          {target.thaiMeaning}
        </p>
        <h2 id="practice-prompt" className="mt-5 text-xl font-black text-ink sm:text-2xl">
          Which letter completes this word?
        </h2>
      </div>

      <div
        className="mx-auto mt-5 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4"
        aria-label="Answer choices"
      >
        {choices.map((choice) => {
          const wasWrong = wrongChoices.includes(choice);
          const isAnswer = isCorrect && choice === target.beginning;

          return (
            <button
              key={choice}
              type="button"
              onClick={() => chooseAnswer(choice)}
              disabled={isCorrect || wasWrong}
              aria-label={`Choose the letter ${choice}`}
              className={`min-h-20 rounded-2xl border-2 text-4xl font-black lowercase shadow-button outline-none transition focus-visible:ring-4 focus-visible:ring-sky-200 active:translate-y-1 active:shadow-none disabled:cursor-default ${
                isAnswer
                  ? "animate-pop-in border-mint-600 bg-mint-600 text-white ring-4 ring-mint-100"
                  : wasWrong
                    ? "border-coral-400 bg-coral-100 text-coral-700 opacity-70"
                    : "border-slate-200 bg-white text-ink hover:-translate-y-0.5 hover:border-sky-400 hover:bg-sky-50"
              }`}
            >
              {choice}
              {isAnswer && <span className="ml-1 text-xl">✓</span>}
            </button>
          );
        })}
      </div>

      <div className="mt-5 min-h-24" aria-live="polite">
        {isCorrect ? (
          <div className="animate-pop-in text-center">
            <p className="rounded-2xl bg-mint-100 p-3 text-lg font-black text-mint-700">
              ⭐ Well done! {target.beginning} + {target.family} = {target.word}
            </p>
            <button
              type="button"
              onClick={onNext}
              className="mt-4 min-h-12 rounded-2xl bg-sky-600 px-7 py-3 font-black text-white shadow-button outline-none transition hover:bg-sky-700 focus-visible:ring-4 focus-visible:ring-sky-200 active:translate-y-1 active:shadow-none"
            >
              Next word <span aria-hidden="true">→</span>
            </button>
          </div>
        ) : wrongChoices.length > 0 ? (
          <p className="rounded-2xl bg-coral-50 p-3 text-center font-bold text-coral-700">
            Good try! Choose another letter. You can do it.
          </p>
        ) : (
          <p className="text-center text-sm font-semibold text-slate-500">
            Tap one letter to answer.
          </p>
        )}
      </div>
    </section>
  );
}
