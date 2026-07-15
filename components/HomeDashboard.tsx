"use client";

import Link from "next/link";
import { ProgressCard } from "@/components/ProgressCard";
import { findWord } from "@/data/word-families";
import { useProgress } from "@/hooks/useProgress";

export function HomeDashboard() {
  const { progress, isLoaded } = useProgress();

  return (
    <main>
      <section className="relative overflow-hidden px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-16">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <span className="absolute left-[8%] top-8 rotate-[-8deg] text-4xl opacity-30">a</span>
          <span className="absolute right-[12%] top-12 rotate-12 text-5xl opacity-20">b</span>
          <span className="absolute bottom-8 left-[18%] rotate-6 text-5xl opacity-20">c</span>
        </div>
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mx-auto grid size-20 place-items-center rounded-[1.75rem] bg-sunshine-300 text-4xl font-black text-ink shadow-button sm:size-24 sm:text-5xl">
            Aa
          </div>
          <p className="mt-6 text-sm font-extrabold uppercase tracking-[0.2em] text-sky-700">
            Read · Build · Grow
          </p>
          <h1 className="mt-2 text-4xl font-black tracking-tight text-ink sm:text-6xl">
            Word Builder
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg font-semibold leading-relaxed text-slate-600 sm:text-xl">
            Choose a sound, add a letter, and build a word!
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 min-[420px]:flex-row">
            <Link
              href="/learn"
              className="inline-flex min-h-14 items-center justify-center rounded-2xl bg-coral-500 px-7 py-3 text-lg font-black text-white shadow-button outline-none transition hover:-translate-y-0.5 hover:bg-coral-700 focus-visible:ring-4 focus-visible:ring-coral-100 active:translate-y-1 active:shadow-none"
            >
              Start learning <span className="ml-2" aria-hidden="true">→</span>
            </Link>
            <Link
              href="/practice"
              className="inline-flex min-h-14 items-center justify-center rounded-2xl border-2 border-sky-600 bg-white px-7 py-3 text-lg font-black text-sky-700 shadow-button outline-none transition hover:-translate-y-0.5 hover:bg-sky-50 focus-visible:ring-4 focus-visible:ring-sky-100 active:translate-y-1 active:shadow-none"
            >
              Practice <span className="ml-2" aria-hidden="true">✦</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-5 px-4 pb-14 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
        <ProgressCard progress={progress} isLoaded={isLoaded} />

        <section className="rounded-[2rem] border border-white bg-white p-5 shadow-soft sm:p-6" aria-labelledby="recent-heading">
          <div className="flex items-center justify-between gap-3">
            <h2 id="recent-heading" className="text-lg font-black text-ink sm:text-xl">
              Recently learned
            </h2>
            <span className="rounded-full bg-sunshine-100 px-3 py-1 text-xs font-extrabold text-amber-800">
              Keep growing!
            </span>
          </div>

          {isLoaded && progress.recentlyLearned.length > 0 ? (
            <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
              {progress.recentlyLearned.map((recentWord) => {
                const details = findWord(recentWord);
                return (
                  <li key={recentWord} className="rounded-2xl bg-cream p-3 text-center">
                    <span className="block text-3xl" aria-hidden="true">
                      {details?.emoji ?? "⭐"}
                    </span>
                    <span className="mt-1 block font-black lowercase text-ink">{recentWord}</span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="mt-4 rounded-2xl border-2 border-dashed border-slate-200 p-5 text-center">
              <p className="text-3xl" aria-hidden="true">🌱</p>
              <p className="mt-2 font-bold text-slate-600">
                Your new words will appear here.
              </p>
            </div>
          )}
        </section>
      </section>
    </main>
  );
}
