import type { PhonicsWord } from "@/types/phonics";

type WordIllustrationProps = {
  word?: PhonicsWord;
};

export function WordIllustration({ word }: WordIllustrationProps) {
  if (!word) {
    return (
      <section className="grid min-h-52 place-items-center rounded-[2rem] border-2 border-dashed border-slate-300 bg-white/60 p-6 text-center">
        <div>
          <span className="text-5xl" aria-hidden="true">
            👆
          </span>
          <p className="mt-3 font-bold text-slate-600">Choose a letter to see the word.</p>
        </div>
      </section>
    );
  }

  return (
    <section
      key={word.word}
      className="animate-pop-in rounded-[2rem] border border-white bg-gradient-to-br from-white to-mint-50 p-6 text-center shadow-soft"
      aria-label={`Meaning of ${word.word}`}
    >
      <div className="animate-gentle-bounce text-7xl sm:text-8xl" aria-hidden="true">
        {word.emoji}
      </div>
      <p className="mt-3 text-3xl font-black lowercase text-ink">{word.word}</p>
      <p className="mt-1 text-xl font-bold text-mint-700" lang="th">
        {word.thaiMeaning}
      </p>
    </section>
  );
}
