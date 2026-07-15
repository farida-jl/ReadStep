"use client";

import { useRef, useState } from "react";

type PronunciationButtonProps = {
  text: string;
  ariaLabel: string;
  showLabel?: boolean;
  className?: string;
};

export function PronunciationButton({
  text,
  ariaLabel,
  showLabel = false,
  className = "",
}: PronunciationButtonProps) {
  const [message, setMessage] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [visibleError, setVisibleError] = useState("");
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const speak = () => {
    setVisibleError("");

    if (
      typeof window === "undefined" ||
      !("speechSynthesis" in window) ||
      !("SpeechSynthesisUtterance" in window)
    ) {
      setMessage("Pronunciation is not available in this browser.");
      setVisibleError("เบราว์เซอร์นี้ไม่รองรับ Text-to-Speech");
      return;
    }

    try {
      const speech = window.speechSynthesis;

      // Calling cancel before the first utterance can silence WebKit. Only cancel
      // when another phrase is actually queued or playing.
      if (speech.speaking || speech.pending) speech.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.78;
      utterance.pitch = 1.08;
      utterance.volume = 1;

      const voices = window.speechSynthesis.getVoices();
      const englishVoice =
        voices.find(
          (voice) => voice.localService && voice.lang.toLowerCase() === "en-us",
        ) ??
        voices.find(
          (voice) => voice.localService && voice.lang.toLowerCase().startsWith("en"),
        );
      if (englishVoice) utterance.voice = englishVoice;

      utterance.onerror = (event) => {
        setIsPlaying(false);
        if (event.error !== "interrupted" && event.error !== "canceled") {
          setMessage("Sorry, pronunciation could not play.");
          setVisibleError(
            event.error === "not-allowed"
              ? "เบราว์เซอร์บล็อกเสียง กรุณาเปิดเสียงของอุปกรณ์แล้วลองอีกครั้ง"
              : "ไม่สามารถเล่นเสียงอ่านได้ กรุณาลองอีกครั้ง",
          );
        }
      };
      utterance.onstart = () => {
        setIsPlaying(true);
        setMessage(`Pronouncing ${text}`);
      };
      utterance.onend = () => {
        setIsPlaying(false);
        setMessage("");
      };
      utteranceRef.current = utterance;
      setIsPlaying(true);
      speech.speak(utterance);

      // Safari can leave the synthesizer paused after a previous utterance.
      window.setTimeout(() => {
        if (speech.paused) speech.resume();
      }, 60);
    } catch {
      setIsPlaying(false);
      setMessage("Sorry, pronunciation could not play.");
      setVisibleError("ไม่สามารถเล่นเสียงอ่านได้ กรุณาลองอีกครั้ง");
    }
  };

  return (
    <span className="inline-flex">
      <button
        type="button"
        onClick={speak}
        aria-label={ariaLabel}
        aria-busy={isPlaying}
        title={ariaLabel}
        className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border-2 border-sky-200 bg-white px-3 font-bold text-sky-700 shadow-sm outline-none transition hover:border-sky-400 hover:bg-sky-50 focus-visible:ring-4 focus-visible:ring-sky-200 active:scale-95 ${className}`}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`size-5 shrink-0 fill-none stroke-current stroke-[2.2] ${
            isPlaying ? "animate-gentle-bounce" : ""
          }`}
        >
          <path d="M11 5 6.5 9H3v6h3.5l4.5 4V5Z" />
          <path d="M15 9.5a4 4 0 0 1 0 5M17.5 7a7.5 7.5 0 0 1 0 10" />
        </svg>
        {showLabel && <span>{isPlaying ? "Playing…" : "Hear word"}</span>}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {message}
      </span>
      {visibleError && (
        <span
          role="alert"
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-md rounded-2xl bg-ink px-4 py-3 text-center text-sm font-bold text-white shadow-soft"
          lang="th"
        >
          {visibleError}
        </span>
      )}
    </span>
  );
}
