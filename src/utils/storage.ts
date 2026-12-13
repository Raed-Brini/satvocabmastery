import {
  WordProgress,
  UserStats,
  createFreshUserStats,
  normalizeStatsForDate,
  getLocalDateString,
} from './srsEngine.ts';
import { VOCAB_LIST } from '../data/vocabList.ts';

const STORAGE_KEY_PROGRESS = 'sat_vocab_progress_v1';
const STORAGE_KEY_STATS = 'sat_vocab_stats_v1';
const STORAGE_KEY_HISTORY = 'sat_vocab_session_history_v1';
const STORAGE_KEY_OWNER_UID = 'sat_vocab_owner_uid_v1';

export interface TestSessionResult {
  id: string;
  timestamp: number;
  mode: string;
  total: number;
  correct: number;
  incorrectWords: string[];
  masteredWords: string[];
}

export function loadProgressMap(): Record<string, WordProgress> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PROGRESS);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load progress from localStorage', e);
    return {};
  }
}

export function saveProgressMap(map: Record<string, WordProgress>): void {
  try {
    localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(map));
  } catch (e) {
    console.error('Failed to save progress to localStorage', e);
  }
}

export function loadUserStats(): UserStats {
  const defaults = createFreshUserStats(20);

  try {
    const raw = localStorage.getItem(STORAGE_KEY_STATS);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<UserStats>;
    return normalizeStatsForDate({ ...defaults, ...parsed });
  } catch (e) {
    return defaults;
  }
}

export function saveUserStats(stats: UserStats): void {
  try {
    localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save user stats', e);
  }
}

export function loadSessionHistory(): TestSessionResult[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_HISTORY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

export function saveSessionResult(result: TestSessionResult): void {
  try {
    const history = loadSessionHistory();
    history.unshift(result);
    // keep last 50
    localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history.slice(0, 50)));
  } catch (e) {
    console.error('Failed to save session result', e);
  }
}

export function saveSessionHistoryList(history: TestSessionResult[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history.slice(0, 50)));
  } catch (e) {
    console.error('Failed to save session history', e);
  }
}

export function getStoredDataOwnerUid(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY_OWNER_UID);
  } catch {
    return null;
  }
}

export function setStoredDataOwnerUid(uid: string | null): void {
  try {
    if (uid) {
      localStorage.setItem(STORAGE_KEY_OWNER_UID, uid);
    } else {
      localStorage.removeItem(STORAGE_KEY_OWNER_UID);
    }
  } catch {
    // Ignore storage errors
  }
}

export function resetAllData(): void {
  localStorage.removeItem(STORAGE_KEY_PROGRESS);
  localStorage.removeItem(STORAGE_KEY_STATS);
  localStorage.removeItem(STORAGE_KEY_HISTORY);
  localStorage.removeItem(STORAGE_KEY_OWNER_UID);
}

/**
 * Seed initial sample progress for demonstration if requested
 */
export function seedSampleData(): { progress: Record<string, WordProgress>; stats: UserStats } {
  const map: Record<string, WordProgress> = {};
  const today = getLocalDateString();

  // Mark 15 words as mastered
  for (let i = 0; i < 15; i++) {
    const w = VOCAB_LIST[i];
    map[w.id] = {
      wordId: w.id,
      status: 'mastered',
      timesTested: 3,
      timesCorrect: 3,
      timesIncorrect: 0,
      consecutiveCorrect: 3,
      lastTestedAt: Date.now() - 3600000 * (i + 1),
    };
  }

  // Mark 8 words as reviewing
  for (let i = 15; i < 23; i++) {
    const w = VOCAB_LIST[i];
    map[w.id] = {
      wordId: w.id,
      status: 'reviewing',
      timesTested: 2,
      timesCorrect: 2,
      timesIncorrect: 0,
      consecutiveCorrect: 2,
      lastTestedAt: Date.now() - 1800000 * (i - 14),
      nextReviewAt: Date.now() + 3600000,
    };
  }

  // Mark 5 words as learning (saved incorrect)
  for (let i = 23; i < 28; i++) {
    const w = VOCAB_LIST[i];
    map[w.id] = {
      wordId: w.id,
      status: 'learning',
      timesTested: 2,
      timesCorrect: 0,
      timesIncorrect: 2,
      consecutiveCorrect: 0,
      lastTestedAt: Date.now() - 900000 * (i - 22),
      lastErrorContext: {
        questionType: 'sentence-completion',
        questionText: w.sentences[0],
        userAnswer: VOCAB_LIST[(i + 5) % VOCAB_LIST.length].word.toLowerCase(),
        correctAnswer: w.word.toLowerCase(),
        timestamp: Date.now() - 900000 * (i - 22),
      },
    };
  }

  const stats: UserStats = {
    totalAnswered: 71,
    totalCorrect: 61,
    totalIncorrect: 10,
    currentStreak: 4,
    bestStreak: 6,
    lastActiveDate: today,
    dailyGoal: 20,
    todayCount: 14,
  };

  saveProgressMap(map);
  saveUserStats(stats);

  return { progress: map, stats };
}

/**
 * Text-to-speech for word pronunciation
 */
export function speakWord(text: string) {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }
}
