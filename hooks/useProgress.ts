"use client";

import { useCallback, useEffect, useState } from "react";
import type { ProgressState } from "@/types/phonics";

const STORAGE_KEY = "word-builder-progress-v1";

const initialProgress: ProgressState = {
  wordsPractised: 0,
  correctAnswers: 0,
  score: 0,
  recentlyLearned: [],
};

const isProgressState = (value: unknown): value is ProgressState => {
  if (!value || typeof value !== "object") return false;
  const progress = value as Partial<ProgressState>;

  return (
    typeof progress.wordsPractised === "number" &&
    typeof progress.correctAnswers === "number" &&
    typeof progress.score === "number" &&
    Array.isArray(progress.recentlyLearned)
  );
};

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(initialProgress);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isProgressState(parsed)) setProgress(parsed);
      }
    } catch {
      // Continue with a fresh progress card when storage is unavailable or invalid.
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Progress remains usable in memory when localStorage is unavailable.
    }
  }, [isLoaded, progress]);

  const rememberWord = useCallback((words: string[], newWord: string) => {
    return [newWord, ...words.filter((word) => word !== newWord)].slice(0, 6);
  }, []);

  const recordLearnedWord = useCallback(
    (learnedWord: string) => {
      setProgress((current) => ({
        ...current,
        wordsPractised: current.wordsPractised + 1,
        recentlyLearned: rememberWord(current.recentlyLearned, learnedWord),
      }));
    },
    [rememberWord],
  );

  const recordCorrectAnswer = useCallback(
    (learnedWord: string) => {
      setProgress((current) => ({
        wordsPractised: current.wordsPractised + 1,
        correctAnswers: current.correctAnswers + 1,
        score: current.score + 10,
        recentlyLearned: rememberWord(current.recentlyLearned, learnedWord),
      }));
    },
    [rememberWord],
  );

  return { progress, isLoaded, recordLearnedWord, recordCorrectAnswer };
}
