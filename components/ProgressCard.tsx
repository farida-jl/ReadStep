import type { ProgressState } from "@/types/phonics";

type ProgressCardProps = {
  progress: ProgressState;
  isLoaded?: boolean;
  compact?: boolean;
};

export function ProgressCard({
  progress,
  isLoaded = true,
  compact = false,
}: ProgressCardProps) {
  const stats = [
    { label: "Words", value: progress.wordsPractised, icon: "📚" },
    { label: "Correct", value: progress.correctAnswers, icon: "✓" },
    { label: "Score", value: progress.score, icon: "⭐" },
  ];

  return (
    <section
      className={`rounded-[2rem] border border-white bg-white shadow-soft ${
        compact ? "p-4" : "p-5 sm:p-6"
      }`}
      aria-labelledby="progress-heading"
    >
      <h2 id="progress-heading" className="text-lg font-black text-ink sm:text-xl">
        My progress
      </h2>
      <dl className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl bg-slate-50 p-3 text-center">
            <dt className="text-xs font-bold text-slate-600 sm:text-sm">
              <span className="mr-1" aria-hidden="true">
                {stat.icon}
              </span>
              {stat.label}
            </dt>
            <dd className="mt-1 text-2xl font-black tabular-nums text-ink sm:text-3xl">
              {isLoaded ? stat.value : "–"}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
