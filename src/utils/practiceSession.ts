import type { VocabWord } from '../data/vocabList.ts';
import { selectNextWordsQueue, type WordProgress } from './srsEngine.ts';
import { generateQuestion, type QuestionItem, type QuestionType } from './questionGenerator.ts';

export type PracticeMode =
  'adaptive' | 'completion' | 'context' | 'mixed' | 'incorrect' | 'quick-quiz';
export type TierFilter = 'all' | 'high' | 'medium' | 'hard';

export const QUICK_QUIZ_LENGTH = 5;

/** Choose which words a new session will test, based on mode, tier and length. */
export function selectSessionWords(
  allWords: VocabWord[],
  progressMap: Record<string, WordProgress>,
  mode: PracticeMode,
  tier: TierFilter,
  questionCount: number,
): VocabWord[] {
  const count = mode === 'quick-quiz' ? QUICK_QUIZ_LENGTH : questionCount;
  let pool: VocabWord[];

  if (mode === 'incorrect') {
    pool = selectNextWordsQueue(allWords, progressMap, count, { onlyIncorrect: true, tier });
    if (pool.length === 0) {
      pool = selectNextWordsQueue(allWords, progressMap, count, { tier });
    }
  } else {
    pool = selectNextWordsQueue(allWords, progressMap, count, { tier });
  }

  return pool.length > 0 ? pool : allWords.slice(0, count);
}

/** Which question format to use for the i-th word of a session. */
export function getQuestionTypeForMode(
  mode: PracticeMode,
  index: number,
  random: () => number = Math.random,
): QuestionType {
  if (mode === 'context') return 'words-in-context';
  if (mode === 'completion') return 'sentence-completion';
  if (mode === 'mixed' || mode === 'quick-quiz') {
    return index % 2 === 0 ? 'sentence-completion' : 'words-in-context';
  }
  return random() > 0.5 ? 'sentence-completion' : 'words-in-context';
}

/** Build the questions for a session, rotating each word to a sentence it was not last tested on. */
export function buildSessionQuestions(
  words: VocabWord[],
  mode: PracticeMode,
  progressMap: Record<string, WordProgress>,
  allWords: VocabWord[],
): QuestionItem[] {
  return words.map((word, i) =>
    generateQuestion(
      word,
      getQuestionTypeForMode(mode, i),
      progressMap[word.id]?.lastSentenceIndex,
      allWords,
    ),
  );
}
