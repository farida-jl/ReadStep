import type { WordFamily } from "@/types/phonics";

type WordFamilySelectorProps = {
  families: WordFamily[];
  selectedId: string;
  onSelect: (familyId: string) => void;
};

const colours = [
  "bg-coral-100 text-coral-700 border-coral-400",
  "bg-sky-100 text-sky-700 border-sky-400",
  "bg-mint-100 text-mint-700 border-mint-400",
  "bg-sunshine-100 text-amber-800 border-sunshine-300",
];

export function WordFamilySelector({
  families,
  selectedId,
  onSelect,
}: WordFamilySelectorProps) {
  return (
    <fieldset>
      <legend className="mb-3 text-lg font-black text-ink sm:text-xl">
        1. Choose a word family
      </legend>
      <div className="flex gap-3 overflow-x-auto pb-3 pt-1 sm:flex-wrap">
        {families.map((family, index) => {
          const isSelected = family.id === selectedId;

          return (
            <button
              key={family.id}
              type="button"
              onClick={() => onSelect(family.id)}
              aria-pressed={isSelected}
              className={`min-h-14 min-w-[4.5rem] shrink-0 rounded-2xl border-2 px-5 text-xl font-black shadow-button outline-none transition focus-visible:ring-4 focus-visible:ring-sky-200 active:translate-y-1 active:shadow-none ${
                colours[index % colours.length]
              } ${
                isSelected
                  ? "-translate-y-1 ring-4 ring-ink/15"
                  : "hover:-translate-y-0.5"
              }`}
            >
              {family.label}
              <span className="sr-only"> word family</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
