import type { PhonicsWord } from "@/types/phonics";

type LetterSelectorProps = {
  words: PhonicsWord[];
  selectedBeginning?: string;
  onSelect: (beginning: string) => void;
};

export function LetterSelector({
  words,
  selectedBeginning,
  onSelect,
}: LetterSelectorProps) {
  if (words.length === 0) {
    return (
      <p className="rounded-2xl bg-slate-100 p-4 font-semibold text-slate-600">
        No letters are ready for this family yet.
      </p>
    );
  }

  return (
    <fieldset>
      <legend className="mb-3 text-lg font-black text-ink sm:text-xl">
        2. Add a beginning letter
      </legend>
      <div className="grid grid-cols-4 gap-3 sm:flex sm:flex-wrap">
        {words.map(({ beginning, word }) => {
          const isSelected = beginning === selectedBeginning;

          return (
            <button
              key={word}
              type="button"
              onClick={() => onSelect(beginning)}
              aria-pressed={isSelected}
              aria-label={`Add ${beginning} to make ${word}`}
              className={`grid min-h-16 min-w-0 place-items-center rounded-2xl border-2 text-3xl font-black lowercase shadow-button outline-none transition focus-visible:ring-4 focus-visible:ring-sky-200 active:translate-y-1 active:shadow-none sm:size-20 sm:min-w-20 ${
                isSelected
                  ? "border-sky-600 bg-sky-600 text-white ring-4 ring-sky-100"
                  : "border-slate-200 bg-white text-ink hover:-translate-y-0.5 hover:border-sky-400 hover:bg-sky-50"
              }`}
            >
              {beginning}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
