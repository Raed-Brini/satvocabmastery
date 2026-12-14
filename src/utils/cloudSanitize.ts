/**
 * Clamp and clean data before it is written to Firestore, mirroring the bounds
 * enforced by firestore.rules so a write is never rejected for being out of range.
 */
import type { WordProgress, UserStats } from './srsEngine.ts';
import type { TestSessionResult } from './storage.ts';

export const MAX_DISPLAY_NAME_LENGTH = 80;
export const MAX_EMAIL_LENGTH = 254;
export const MAX_PHOTO_URL_LENGTH = 500;
export const MAX_PROGRESS_ENTRIES = 450;

export function sanitizeDisplayName(
  rawName: string | null | undefined,
  email: string | null,
): string {
  const fallback = email ? email.split('@')[0] : 'SAT Scholar';
  const cleaned = (rawName || fallback).trim().replace(/\s+/g, ' ');
  return (cleaned || 'SAT Scholar').slice(0, MAX_DISPLAY_NAME_LENGTH);
}

export function sanitizeSafePhotoUrl(rawUrl: string | null | undefined): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed.startsWith('https://')) return null;
  return trimmed.slice(0, MAX_PHOTO_URL_LENGTH);
}

export function clampInt(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, Math.round(value)));
}

export function sanitizeStatsForCloud(stats: UserStats): UserStats {
  return {
    totalAnswered: clampInt(stats.totalAnswered, 0, 1_000_000, 0),
    totalCorrect: clampInt(stats.totalCorrect, 0, 1_000_000, 0),
    totalIncorrect: clampInt(stats.totalIncorrect, 0, 1_000_000, 0),
    currentStreak: clampInt(stats.currentStreak, 0, 10_000, 0),
    bestStreak: clampInt(stats.bestStreak, 0, 10_000, 0),
    dailyGoal: clampInt(stats.dailyGoal, 1, 500, 20),
    todayCount: clampInt(stats.todayCount, 0, 10_000, 0),
    lastActiveDate:
      typeof stats.lastActiveDate === 'string' &&
      (/^\d{4}-\d{2}-\d{2}$/.test(stats.lastActiveDate) || stats.lastActiveDate === '')
        ? stats.lastActiveDate
        : '',
  };
}

export function sanitizeHistoryForCloud(history: TestSessionResult[] = []): TestSessionResult[] {
  if (!Array.isArray(history)) return [];
  return history
    .slice(0, 50)
    .filter(
      (item) =>
        item &&
        typeof item === 'object' &&
        typeof item.id === 'string' &&
        item.id.trim().length > 0,
    )
    .map((item) => ({
      id: String(item.id).slice(0, 100),
      timestamp:
        typeof item.timestamp === 'number' && Number.isFinite(item.timestamp)
          ? Math.round(item.timestamp)
          : Date.now(),
      mode: String(item.mode || 'adaptive').slice(0, 40),
      total: clampInt(item.total, 0, 500, 0),
      correct: clampInt(item.correct, 0, 500, 0),
      incorrectWords: Array.isArray(item.incorrectWords)
        ? item.incorrectWords.slice(0, 40).map((w) => String(w).slice(0, 60))
        : [],
      masteredWords: Array.isArray(item.masteredWords)
        ? item.masteredWords.slice(0, 40).map((w) => String(w).slice(0, 60))
        : [],
    }));
}

export function sanitizeProgressForCloud(
  progress: Record<string, WordProgress>,
): Record<string, WordProgress> {
  const sanitized: Record<string, WordProgress> = {};
  const entries = Object.entries(progress || {}).slice(0, MAX_PROGRESS_ENTRIES);

  for (const [key, item] of entries) {
    if (!item || typeof item !== 'object') continue;
    const safeKey = String(key).slice(0, 80);
    sanitized[safeKey] = {
      wordId: String(item.wordId || safeKey).slice(0, 80),
      status:
        item.status === 'learning' ||
        item.status === 'reviewing' ||
        item.status === 'mastered' ||
        item.status === 'unseen'
          ? item.status
          : 'unseen',
      timesTested: clampInt(item.timesTested, 0, 100_000, 0),
      timesCorrect: clampInt(item.timesCorrect, 0, 100_000, 0),
      timesIncorrect: clampInt(item.timesIncorrect, 0, 100_000, 0),
      consecutiveCorrect: clampInt(item.consecutiveCorrect, 0, 100, 0),
      ...(typeof item.lastTestedAt === 'number' ? { lastTestedAt: item.lastTestedAt } : {}),
      ...(typeof item.nextReviewAt === 'number' ? { nextReviewAt: item.nextReviewAt } : {}),
      ...(typeof item.lastSentenceIndex === 'number'
        ? { lastSentenceIndex: clampInt(item.lastSentenceIndex, 0, 20, 0) }
        : {}),
      ...(typeof item.bookmarked === 'boolean' ? { bookmarked: item.bookmarked } : {}),
      ...(item.lastErrorContext
        ? {
            lastErrorContext: {
              questionType:
                item.lastErrorContext.questionType === 'words-in-context'
                  ? 'words-in-context'
                  : 'sentence-completion',
              questionText: String(item.lastErrorContext.questionText || '').slice(0, 400),
              userAnswer: String(item.lastErrorContext.userAnswer || '').slice(0, 160),
              correctAnswer: String(item.lastErrorContext.correctAnswer || '').slice(0, 160),
              timestamp:
                typeof item.lastErrorContext.timestamp === 'number'
                  ? item.lastErrorContext.timestamp
                  : Date.now(),
            },
          }
        : {}),
    };
  }

  return sanitized;
}
