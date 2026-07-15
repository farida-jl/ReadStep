export type PhonicsWord = {
  word: string;
  beginning: string;
  family: string;
  emoji: string;
  thaiMeaning: string;
};

export type WordFamily = {
  id: string;
  label: string;
  words: PhonicsWord[];
};

export type ProgressState = {
  wordsPractised: number;
  correctAnswers: number;
  score: number;
  recentlyLearned: string[];
};
