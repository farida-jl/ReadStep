import { PronunciationButton } from "@/components/PronunciationButton";
import type { PhonicsWord } from "@/types/phonics";

type WordBuilderProps = {
  family: string;
  selectedWord?: PhonicsWord;
};

export function WordBuilder({ family, selectedWord }: WordBuilderProps) {
  const beginning = selectedWord?.beginning ?? "?";
  const completedWord = selectedWord?.word ?? "word";

  return (
    <section
      className="rounded-[2rem] border border-white/80 bg-white p-4 shadow-soft sm:p-7"
      aria-labelledby="builder-title"
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 id="builder-title" className="text-lg font-black text-ink sm:text-xl">
          3. Build your word
        </h2>
        <span className="rounded-full bg-mint-100 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-mint-700 sm:text-sm">
          Put it together
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
        <SoundBlock
          label="Beginning"
          value={beginning}
          speech={
            selectedWord
              ? beginningSounds[selectedWord.beginning] ?? selectedWord.beginning
              : undefined
          }
          spokenLabel={selectedWord?.beginning}
          tone="coral"
        />
        <span className="text-3xl font-black text-slate-400" aria-hidden="true">
          +
        </span>
        <SoundBlock label="Word family" value={family} speech={family} tone="sky" />
        <span className="text-3xl font-black text-slate-400" aria-hidden="true">
          =
        </span>
        <div
          key={completedWord}
          className={`relative flex min-h-28 w-full items-center justify-center gap-3 rounded-3xl border-2 px-5 sm:min-h-32 sm:w-auto sm:min-w-64 ${
            selectedWord
              ? "animate-pop-in border-sunshine-300 bg-sunshine-100"
              : "border-dashed border-slate-300 bg-slate-50"
          }`}
          aria-live="polite"
        >
          <div className="text-center">
            <span className="block text-xs font-extrabold uppercase tracking-widest text-slate-500">
              Complete word
            </span>
            <strong
              className={`block text-5xl font-black lowercase tracking-tight sm:text-6xl ${
                selectedWord ? "text-ink" : "text-slate-400"
              }`}
            >
              {completedWord}
            </strong>
          </div>
          {selectedWord && (
            <PronunciationButton
              text={selectedWord.word}
              ariaLabel={`Hear the word ${selectedWord.word}`}
              className="border-amber-300 text-amber-800 hover:bg-white"
            />
          )}
        </div>
      </div>
    </section>
  );
}

type SoundBlockProps = {
  label: string;
  value: string;
  speech?: string;
  spokenLabel?: string;
  tone: "coral" | "sky";
};

const beginningSounds: Record<string, string> = {
  b: "b",
  c: "c",
  d: "d",
  f: "f",
  g: "g",
  h: "h",
  j: "j",
  k: "k",
  l: "l",
  m: "m",
  n: "n",
  p: "p",
  r: "r",
  s: "s",
  t: "t",
  v: "v",
  w: "w",
  y: "y",
};

function SoundBlock({ label, value, speech, spokenLabel, tone }: SoundBlockProps) {
  const tones = {
    coral: "border-coral-100 bg-coral-50 text-coral-700",
    sky: "border-sky-100 bg-sky-50 text-sky-700",
  };

  return (
    <div
      className={`flex min-h-24 min-w-24 items-center justify-center gap-1 rounded-3xl border-2 p-3 sm:min-h-28 sm:min-w-28 ${tones[tone]}`}
    >
      <div className="text-center">
        <span className="block text-[0.65rem] font-extrabold uppercase tracking-wider text-slate-500">
          {label}
        </span>
        <strong className="block text-4xl font-black lowercase sm:text-5xl">{value}</strong>
      </div>
      {speech && (
        <PronunciationButton
          text={speech}
          ariaLabel={`Hear ${label.toLowerCase()} ${spokenLabel ?? value}`}
          className="scale-90"
        />
      )}
    </div>
  );
}
