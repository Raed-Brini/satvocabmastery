import {
  WordProgress,
  UserStats,
  getLocalDateString,
  getYesterdayLocalDateString,
  normalizeStatsForDate,
} from './srsEngine.ts';
import { TestSessionResult } from './storage.ts';

export function hasStudyActivity(
  progress: Record<string, WordProgress>,
  stats: UserStats,
  history: TestSessionResult[]
): boolean {
  return (
    Object.keys(progress || {}).length > 0 ||
    (stats?.totalAnswered || 0) > 0 ||
    (history?.length || 0) > 0
  );
}

function choosePreferredWordProgress(local: WordProgress, cloud: WordProgress): WordProgress {
  const bookmarked = Boolean(local.bookmarked || cloud.bookmarked);

  const localTested = local.timesTested || 0;
  const cloudTested = cloud.timesTested || 0;

  let winner: WordProgress;
  if (localTested !== cloudTested) {
    winner = localTested > cloudTested ? local : cloud;
  } else {
    const localTime = local.lastTestedAt || 0;
    const cloudTime = cloud.lastTestedAt || 0;
    if (localTime !== cloudTime) {
      winner = localTime > cloudTime ? local : cloud;
    } else if (local.status === 'mastered' && cloud.status !== 'mastered') {
      winner = local;
    } else {
      winner = cloud;
    }
  }

  return bookmarked ? { ...winner, bookmarked: true } : { ...winner };
}

export function mergeProgressMaps(
  local: Record<string, WordProgress>,
  cloud: Record<string, WordProgress>
): Record<string, WordProgress> {
  const merged: Record<string, WordProgress> = { ...(cloud || {}) };

  for (const [wordId, localItem] of Object.entries(local || {})) {
    const cloudItem = merged[wordId];
    if (!cloudItem) {
      merged[wordId] = { ...localItem };
    } else {
      merged[wordId] = choosePreferredWordProgress(localItem, cloudItem);
    }
  }

  return merged;
}

export function mergeSessionHistory(
  localHistory: TestSessionResult[],
  cloudHistory: TestSessionResult[]
): TestSessionResult[] {
  const byId = new Map<string, TestSessionResult>();

  for (const item of cloudHistory || []) {
    if (item && item.id) {
      byId.set(item.id, item);
    }
  }
  for (const item of localHistory || []) {
    if (item && item.id && !byId.has(item.id)) {
      byId.set(item.id, item);
    }
  }

  return Array.from(byId.values())
    .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
    .slice(0, 50);
}

export function mergeUserStats(params: {
  localStats: UserStats;
  cloudStats?: UserStats;
  isGuestMerge: boolean;
  now?: Date;
}): UserStats {
  const { localStats, cloudStats, isGuestMerge, now = new Date() } = params;
  const normalizedLocal = normalizeStatsForDate(localStats, now);

  if (!cloudStats) {
    return normalizedLocal;
  }

  const normalizedCloud = normalizeStatsForDate(cloudStats, now);
  const today = getLocalDateString(now);
  const yesterday = getYesterdayLocalDateString(now);

  const isRecentActive = (d: string) => d === today || d === yesterday;
  const newerDate =
    normalizedLocal.lastActiveDate > normalizedCloud.lastActiveDate
      ? normalizedLocal.lastActiveDate
      : normalizedCloud.lastActiveDate;

  let currentStreak = 0;
  if (isRecentActive(normalizedLocal.lastActiveDate) && isRecentActive(normalizedCloud.lastActiveDate)) {
    currentStreak = Math.max(normalizedLocal.currentStreak, normalizedCloud.currentStreak);
  } else if (isRecentActive(normalizedLocal.lastActiveDate)) {
    currentStreak = normalizedLocal.currentStreak;
  } else if (isRecentActive(normalizedCloud.lastActiveDate)) {
    currentStreak = normalizedCloud.currentStreak;
  }

  const localToday = normalizedLocal.lastActiveDate === today ? normalizedLocal.todayCount : 0;
  const cloudToday = normalizedCloud.lastActiveDate === today ? normalizedCloud.todayCount : 0;

  if (isGuestMerge) {
    return {
      totalAnswered: normalizedCloud.totalAnswered + normalizedLocal.totalAnswered,
      totalCorrect: normalizedCloud.totalCorrect + normalizedLocal.totalCorrect,
      totalIncorrect: normalizedCloud.totalIncorrect + normalizedLocal.totalIncorrect,
      currentStreak,
      bestStreak: Math.max(
        normalizedCloud.bestStreak,
        normalizedLocal.bestStreak,
        currentStreak
      ),
      lastActiveDate: newerDate,
      dailyGoal: normalizedCloud.dailyGoal || normalizedLocal.dailyGoal || 20,
      todayCount: cloudToday + localToday,
    };
  }

  return {
    totalAnswered: Math.max(normalizedCloud.totalAnswered, normalizedLocal.totalAnswered),
    totalCorrect: Math.max(normalizedCloud.totalCorrect, normalizedLocal.totalCorrect),
    totalIncorrect: Math.max(normalizedCloud.totalIncorrect, normalizedLocal.totalIncorrect),
    currentStreak,
    bestStreak: Math.max(
      normalizedCloud.bestStreak,
      normalizedLocal.bestStreak,
      currentStreak
    ),
    lastActiveDate: newerDate,
    dailyGoal: normalizedCloud.dailyGoal || normalizedLocal.dailyGoal || 20,
    todayCount: Math.max(cloudToday, localToday),
  };
}
