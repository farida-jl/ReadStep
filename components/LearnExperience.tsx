"use client";

import { useState } from "react";
import { LetterSelector } from "@/components/LetterSelector";
import { PositiveFeedback } from "@/components/PositiveFeedback";
import { WordBuilder } from "@/components/WordBuilder";
import { WordFamilySelector } from "@/components/WordFamilySelector";
import { WordIllustration } from "@/components/WordIllustration";
import { wordFamilies } from "@/data/word-families";
import { useProgress } from "@/hooks/useProgress";
import type { PhonicsWord } from "@/types/phonics";

export function LearnExperience() {
  const [familyIndex, setFamilyIndex] = useState(0);
  const [selectedWord, setSelectedWord] = useState<PhonicsWord>();
  const { recordLearnedWord } = useProgress();
  const family = wordFamilies[familyIndex];

  const selectFamily = (familyId: string) => {
    const nextIndex = wordFamilies.findIndex((item) => item.id === familyId);
    if (nextIndex === -1) return;
    setFamilyIndex(nextIndex);
    setSelectedWord(undefined);
  };

  const moveFamily = (direction: -1 | 1) => {
    const nextIndex =
      (familyIndex + direction + wordFamilies.length) % wordFamilies.length;
    setFamilyIndex(nextIndex);
    setSelectedWord(undefined);
  };

  const selectBeginning = (beginning: string) => {
    const validWord = family.words.find((word) => word.beginning === beginning);
    if (!validWord) return;
    setSelectedWord(validWord);
    recordLearnedWord(validWord.word);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-7">
        <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-coral-700">
          Let&apos;s learn
        </p>
        <h1 className="mt-1 text-3xl font-black tracking-tight text-ink sm:text-4xl">
          Build a word
        </h1>
        <p className="mt-2 font-semibold text-slate-600">
          Pick a family, then add one letter.
        </p>
      </div>

      <div className="space-y-7">
        <WordFamilySelector
          families={wordFamilies}
          selectedId={family.id}
          onSelect={selectFamily}
        />

        <LetterSelector
          words={family.words}
          selectedBeginning={selectedWord?.beginning}
          onSelect={selectBeginning}
        />

        <div className="grid items-start gap-5 lg:grid-cols-[1.65fr_.8fr]">
          <div className="space-y-4">
            <WordBuilder family={family.id} selectedWord={selectedWord} />
            <PositiveFeedback word={selectedWord?.word} />
          </div>
          <WordIllustration word={selectedWord} />
        </div>

        <nav className="flex items-center justify-between gap-3 border-t border-slate-200 pt-6" aria-label="Word family navigation">
          <button
            type="button"
            onClick={() => moveFamily(-1)}
            className="min-h-12 rounded-2xl border-2 border-slate-200 bg-white px-4 font-black text-ink shadow-sm outline-none transition hover:bg-slate-50 focus-visible:ring-4 focus-visible:ring-sky-100 sm:px-6"
            aria-label="Go to previous word family"
          >
            <span aria-hidden="true">←</span> Previous
          </button>
          <span className="hidden text-sm font-bold text-slate-500 sm:inline">
            Family {familyIndex + 1} of {wordFamilies.length}
          </span>
          <button
            type="button"
            onClick={() => moveFamily(1)}
            className="min-h-12 rounded-2xl bg-sky-600 px-4 font-black text-white shadow-button outline-none transition hover:bg-sky-700 focus-visible:ring-4 focus-visible:ring-sky-200 active:translate-y-1 active:shadow-none sm:px-6"
            aria-label="Go to next word family"
          >
            Next <span aria-hidden="true">→</span>
          </button>
        </nav>
      </div>
    </main>
  );
}
