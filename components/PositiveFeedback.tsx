type PositiveFeedbackProps = {
  word?: string;
};

const messages = ["Great job!", "Well done!", "Excellent!", "You did it!"];

export function PositiveFeedback({ word }: PositiveFeedbackProps) {
  if (!word) return null;

  const message = messages[word.charCodeAt(0) % messages.length];

  return (
    <div
      key={word}
      role="status"
      aria-live="polite"
      className="animate-pop-in rounded-2xl border-2 border-mint-400 bg-mint-100 px-4 py-3 text-center text-lg font-black text-mint-700"
    >
      <span aria-hidden="true">⭐ </span>
      {message} You made “{word}”!
    </div>
  );
}
