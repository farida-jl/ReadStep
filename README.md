# Word Builder

Word Builder is a mobile-first English phonics and early-reading app for young children. A learner chooses a word family, adds a valid beginning letter, listens to each part, and sees the completed word with an emoji and Thai meaning.

The MVP runs entirely in the browser. It has no account, database, server-side learner data, or external audio files.

## Features

- 19 word families and more than 100 beginner words
- Only valid beginning-letter choices for each family
- Animated `letter + family = word` builder
- Browser pronunciation for the beginning, word family, and complete word
- Emoji illustrations and Thai meanings
- Gentle positive feedback
- Four-choice practice questions with retry encouragement
- Local progress for words practised, correct answers, score, and recent words
- Responsive, keyboard-friendly UI with large touch targets and reduced-motion support

## Technology

- Next.js 15 with the App Router
- React 19 and React hooks
- TypeScript in strict mode
- Tailwind CSS 3
- Browser Web Speech and localStorage APIs

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
npm run typecheck
npm run lint
npm run build
```

To run the production build:

```bash
npm run start
```

## Project structure

```text
app/
  page.tsx                 Home page
  learn/page.tsx           Word-building page
  practice/page.tsx        Multiple-choice practice page
components/
  AppHeader.tsx
  HomeDashboard.tsx
  LearnExperience.tsx
  LetterSelector.tsx
  PositiveFeedback.tsx
  PracticeExperience.tsx
  PracticeQuestion.tsx
  ProgressCard.tsx
  PronunciationButton.tsx
  WordBuilder.tsx
  WordFamilySelector.tsx
  WordIllustration.tsx
data/
  word-families.ts         All phonics content
hooks/
  useProgress.ts           Browser-local progress state
types/
  phonics.ts               Shared data and progress types
```

## Add a word family

Open `data/word-families.ts` and add another `WordFamily` object to `wordFamilies`:

```ts
{
  id: "ox",
  label: "-ox",
  words: [
    word("b", "ox", "📦", "กล่อง"),
    word("f", "ox", "🦊", "สุนัขจิ้งจอก"),
  ],
}
```

The selector, builder, and practice mode read from this one array automatically. For useful four-choice practice, include at least four words with different beginnings.

## Add a word

Add a `word(...)` entry to the correct family:

```ts
word("h", "at", "🎩", "หมวก")
```

The helper creates the complete word by joining the beginning and family. This prevents the displayed combination and stored word from disagreeing. Keep every entry a real, age-appropriate English word and make each beginning unique inside its family.

## Browser pronunciation

`PronunciationButton` checks for the Web Speech API before creating a `SpeechSynthesisUtterance`. Speech uses an English locale, a slightly slower rate, and the browser/device's installed voice. Pressing another speaker button cancels the current utterance first. If speech is unsupported or fails, the app announces a non-blocking accessible status message.

No audio is requested during server rendering, so pronunciation is browser-only and does not cause hydration issues.

## Progress storage

`useProgress` reads and writes `word-builder-progress-v1` in localStorage after the component mounts. Invalid or unavailable storage falls back safely to an in-memory fresh state. Recent words are de-duplicated and limited to six.

## MVP limitations

- Progress belongs to one browser and can be lost if site data is cleared.
- There are no learner accounts, cloud sync, teacher dashboard, or difficulty levels.
- Speech quality and exact phoneme pronunciation depend on the device's browser voice.
- Emoji appearance varies by operating system and is a simple illustration substitute.
- Practice questions are generated from local data and do not yet adapt to learner mistakes.
- The Thai meanings are short learning cues, not full dictionary definitions.
