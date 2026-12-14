import { VocabWord } from '../data/vocabList.ts';

export type WordStatus = 'unseen' | 'learning' | 'reviewing' | 'mastered';

export interface WordProgress {
  wordId: string;
  status: WordStatus;
  timesTested: number;
  timesCorrect: number;
  timesIncorrect: number;
  consecutiveCorrect: number;
  lastTestedAt?: number;
  nextReviewAt?: number;
  lastSentenceIndex?: number;
  lastErrorContext?: {
    questionType: 'sentence-completion' | 'words-in-context';
    questionText: string;
    userAnswer: string;
    correctAnswer: string;
    timestamp: number;
  };
  bookmarked?: boolean;
}

export interface UserStats {
  totalAnswered: number;
  totalCorrect: number;
  totalIncorrect: number;
  currentStreak: number;
  bestStreak: number;
  lastActiveDate: string; // Local YYYY-MM-DD, or '' if no sessions completed yet
  dailyGoal: number;
  todayCount: number;
}

export const MASTERY_CONSECUTIVE_REQUIRED = 3;

export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getYesterdayLocalDateString(date: Date = new Date()): string {
  const yesterday = new Date(date);
  yesterday.setDate(yesterday.getDate() - 1);
  return getLocalDateString(yesterday);
}

export function createFreshUserStats(dailyGoal: number = 20): UserStats {
  return {
    totalAnswered: 0,
    totalCorrect: 0,
    totalIncorrect: 0,
    currentStreak: 0,
    bestStreak: 0,
    lastActiveDate: '',
    dailyGoal,
    todayCount: 0,
  };
}

/**
 * Normalizes daily counters for the student's current local calendar date
 * WITHOUT overwriting lastActiveDate on page load (so completing today's
 * session can still detect yesterday's activity and increment the streak).
 */
export function normalizeStatsForDate(stats: UserStats, now: Date = new Date()): UserStats {
  const today = getLocalDateString(now);
  const yesterday = getYesterdayLocalDateString(now);

  if (!stats.lastActiveDate) {
    return {
      ...stats,
      currentStreak: 0,
      todayCount: 0,
    };
  }

  if (stats.lastActiveDate === today) {
    return { ...stats };
  }

  if (stats.lastActiveDate === yesterday) {
    return {
      ...stats,
      todayCount: 0,
    };
  }

  return {
    ...stats,
    currentStreak: 0,
    todayCount: 0,
  };
}

/**
 * Applies a completed practice session to aggregate stats using the
 * student's local calendar date for daily streak continuity.
 */
export function applySessionToStats(
  stats: UserStats,
  sessionTotal: number,
  sessionCorrect: number,
  now: Date = new Date(),
): UserStats {
  const today = getLocalDateString(now);
  const yesterday = getYesterdayLocalDateString(now);
  const safeTotal = Math.max(0, sessionTotal);
  const safeCorrect = Math.max(0, Math.min(safeTotal, sessionCorrect));
  const safeIncorrect = safeTotal - safeCorrect;

  const baseTodayCount = stats.lastActiveDate === today ? stats.todayCount : 0;
  const newTodayCount = baseTodayCount + safeTotal;

  let newStreak = stats.currentStreak;
  if (stats.lastActiveDate === today) {
    newStreak = stats.currentStreak > 0 ? stats.currentStreak : 1;
  } else if (stats.lastActiveDate === yesterday && stats.currentStreak > 0) {
    newStreak = stats.currentStreak + 1;
  } else {
    newStreak = 1;
  }

  return {
    ...stats,
    totalAnswered: stats.totalAnswered + safeTotal,
    totalCorrect: stats.totalCorrect + safeCorrect,
    totalIncorrect: stats.totalIncorrect + safeIncorrect,
    todayCount: newTodayCount,
    currentStreak: newStreak,
    bestStreak: Math.max(stats.bestStreak, newStreak),
    lastActiveDate: today,
  };
}

/**
 * Handle answering a question for a word.
 * If incorrect: drops to 'learning', resets consecutive correct, increases error count.
 * If correct: advances consecutive correct, transitions to 'reviewing' then 'mastered' (retired).
 */
export function recordAnswer(
  current: WordProgress | undefined,
  wordId: string,
  isCorrect: boolean,
  errorDetails?: {
    questionType: 'sentence-completion' | 'words-in-context';
    questionText: string;
    userAnswer: string;
    correctAnswer: string;
  },
  now: number = Date.now(),
): WordProgress {
  const existing: WordProgress = current || {
    wordId,
    status: 'unseen',
    timesTested: 0,
    timesCorrect: 0,
    timesIncorrect: 0,
    consecutiveCorrect: 0,
  };

  const timesTested = existing.timesTested + 1;

  if (!isCorrect) {
    // Incorrect: Never retire, drop to learning, reset streak
    return {
      ...existing,
      status: 'learning',
      timesTested,
      timesIncorrect: existing.timesIncorrect + 1,
      consecutiveCorrect: 0,
      lastTestedAt: now,
      // review very soon (immediate priority)
      nextReviewAt: now + 60 * 1000,
      lastErrorContext: errorDetails
        ? {
            ...errorDetails,
            timestamp: now,
          }
        : existing.lastErrorContext,
    };
  } else {
    // Correct
    const consecutive = existing.consecutiveCorrect + 1;
    let newStatus: WordStatus = existing.status;

    if (consecutive >= MASTERY_CONSECUTIVE_REQUIRED) {
      newStatus = 'mastered'; // Retired from active review queue
    } else {
      newStatus = 'reviewing';
    }

    // Spaced intervals: 1st correct -> 15 min, 2nd correct -> 4 hours, 3rd -> mastered
    const intervalMs = consecutive === 1 ? 15 * 60 * 1000 : 4 * 60 * 60 * 1000;

    return {
      ...existing,
      status: newStatus,
      timesTested,
      timesCorrect: existing.timesCorrect + 1,
      consecutiveCorrect: consecutive,
      lastTestedAt: now,
      nextReviewAt: newStatus === 'mastered' ? undefined : now + intervalMs,
    };
  }
}

/**
 * Choose the next sentence index for a word, ensuring it changes between reviews
 */
export function getNextSentenceIndex(availableSentencesCount: number, lastIndex?: number): number {
  if (availableSentencesCount <= 1) return 0;
  if (lastIndex === undefined || lastIndex === null) {
    return Math.floor(Math.random() * availableSentencesCount);
  }
  // Guarantee a different sentence
  const next =
    (lastIndex + 1 + Math.floor(Math.random() * (availableSentencesCount - 1))) %
    availableSentencesCount;
  return next;
}

/**
 * Filter and prioritize words for the active review queue.
 * Prioritizes:
 * 1. Saved incorrect / learning words (urgently needs retesting)
 * 2. Due reviewing words
 * 3. Unseen words
 * Excludes already retired/mastered words unless practice mode explicitly includes them.
 */
export function selectNextWordsQueue(
  allWords: VocabWord[],
  progressMap: Record<string, WordProgress>,
  count: number = 10,
  options: {
    tier?: 'all' | 'high' | 'medium' | 'hard';
    onlyIncorrect?: boolean;
    includeMastered?: boolean;
  } = {},
): VocabWord[] {
  let pool = allWords;

  if (options.tier && options.tier !== 'all') {
    pool = pool.filter((w) => w.tier === options.tier);
  }

  if (options.onlyIncorrect) {
    // Return words that have an unresolved incorrect attempt or status == 'learning'
    return pool
      .filter((w) => {
        const p = progressMap[w.id];
        return p && (p.status === 'learning' || p.timesIncorrect > 0);
      })
      .sort((a, b) => {
        const pA = progressMap[a.id];
        const pB = progressMap[b.id];
        return (pB?.timesIncorrect || 0) - (pA?.timesIncorrect || 0);
      })
      .slice(0, count);
  }

  // Active queue sorting:
  // Weight formula:
  // - Learning / Missed: score 1000 + timesIncorrect * 10
  // - Reviewing: score 500 (higher if past due)
  // - Unseen: score 100
  // - Mastered (retired): score 0 (omitted unless includeMastered is true)
  const now = Date.now();
  const scored = pool
    .map((w) => {
      const p = progressMap[w.id];
      if (!p || p.status === 'unseen') {
        return { word: w, score: 100 + Math.random() * 50 };
      }
      if (p.status === 'learning') {
        return { word: w, score: 1000 + p.timesIncorrect * 50 + Math.random() * 20 };
      }
      if (p.status === 'reviewing') {
        const isDue = p.nextReviewAt ? p.nextReviewAt <= now : true;
        return { word: w, score: isDue ? 600 + Math.random() * 20 : 300 };
      }
      if (p.status === 'mastered') {
        return { word: w, score: options.includeMastered ? 50 : -1 };
      }
      return { word: w, score: 0 };
    })
    .filter((item) => item.score >= 0);

  scored.sort((a, b) => b.score - a.score);

  return scored.slice(0, count).map((item) => item.word);
}

/**
 * Calculates overall mastery stats for the dashboard
 */
export function calculateDashboardMetrics(
  allWords: VocabWord[],
  progressMap: Record<string, WordProgress>,
) {
  const total = allWords.length;
  let masteredCount = 0;
  let reviewingCount = 0;
  let learningCount = 0;
  let unseenCount = 0;
  let incorrectSavedCount = 0;

  const tierMetrics = {
    high: { total: 0, mastered: 0, learning: 0 },
    medium: { total: 0, mastered: 0, learning: 0 },
    hard: { total: 0, mastered: 0, learning: 0 },
  };

  for (const word of allWords) {
    const tier = word.tier;
    tierMetrics[tier].total++;

    const p = progressMap[word.id];
    if (!p || p.status === 'unseen') {
      unseenCount++;
    } else if (p.status === 'mastered') {
      masteredCount++;
      tierMetrics[tier].mastered++;
    } else if (p.status === 'reviewing') {
      reviewingCount++;
    } else if (p.status === 'learning') {
      learningCount++;
      tierMetrics[tier].learning++;
    }

    if (p && p.timesIncorrect > 0 && p.status !== 'mastered') {
      incorrectSavedCount++;
    }
  }

  const overallMasteryPercent = total > 0 ? Math.round((masteredCount / total) * 100) : 0;
  const inProgressCount = reviewingCount + learningCount;

  return {
    totalWords: total,
    masteredCount,
    reviewingCount,
    learningCount,
    unseenCount,
    incorrectSavedCount,
    inProgressCount,
    overallMasteryPercent,
    tierMetrics,
  };
}
