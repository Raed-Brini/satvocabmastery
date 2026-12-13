import test from 'node:test';
import assert from 'node:assert/strict';
import {
  mergeProgressMaps,
  mergeSessionHistory,
  mergeUserStats,
} from './syncMerge.ts';
import { WordProgress, UserStats, getLocalDateString } from './srsEngine.ts';
import { TestSessionResult } from './storage.ts';

test('mergeProgressMaps combines guest words and cloud words without overwriting higher progress', () => {
  const local: Record<string, WordProgress> = {
    word_guest_only: {
      wordId: 'word_guest_only',
      status: 'reviewing',
      timesTested: 2,
      timesCorrect: 2,
      timesIncorrect: 0,
      consecutiveCorrect: 2,
      lastTestedAt: 1000,
    },
    word_shared: {
      wordId: 'word_shared',
      status: 'mastered',
      timesTested: 3,
      timesCorrect: 3,
      timesIncorrect: 0,
      consecutiveCorrect: 3,
      lastTestedAt: 2000,
      bookmarked: true,
    },
  };

  const cloud: Record<string, WordProgress> = {
    word_cloud_only: {
      wordId: 'word_cloud_only',
      status: 'learning',
      timesTested: 1,
      timesCorrect: 0,
      timesIncorrect: 1,
      consecutiveCorrect: 0,
      lastTestedAt: 500,
    },
    word_shared: {
      wordId: 'word_shared',
      status: 'reviewing',
      timesTested: 1,
      timesCorrect: 1,
      timesIncorrect: 0,
      consecutiveCorrect: 1,
      lastTestedAt: 900,
    },
  };

  const merged = mergeProgressMaps(local, cloud);
  assert.equal(Object.keys(merged).length, 3);
  assert.equal(merged.word_guest_only.status, 'reviewing');
  assert.equal(merged.word_cloud_only.status, 'learning');
  assert.equal(merged.word_shared.status, 'mastered');
  assert.equal(merged.word_shared.bookmarked, true);
});

test('mergeSessionHistory deduplicates by id and sorts newest first', () => {
  const s1: TestSessionResult = {
    id: 's1',
    timestamp: 1000,
    mode: 'adaptive',
    total: 5,
    correct: 4,
    incorrectWords: ['abate'],
    masteredWords: [],
  };
  const s2: TestSessionResult = {
    id: 's2',
    timestamp: 2000,
    mode: 'quick-quiz',
    total: 5,
    correct: 5,
    incorrectWords: [],
    masteredWords: ['lucid'],
  };

  const merged = mergeSessionHistory([s2, s1], [s1]);
  assert.equal(merged.length, 2);
  assert.equal(merged[0].id, 's2');
  assert.equal(merged[1].id, 's1');
});

test('mergeUserStats sums guest stats into existing cloud stats once, and avoids double-counting on same-account reload', () => {
  const now = new Date(2026, 11, 13, 18, 0, 0);
  const today = getLocalDateString(now);

  const localStats: UserStats = {
    totalAnswered: 5,
    totalCorrect: 4,
    totalIncorrect: 1,
    currentStreak: 1,
    bestStreak: 1,
    lastActiveDate: today,
    dailyGoal: 20,
    todayCount: 5,
  };

  const cloudStats: UserStats = {
    totalAnswered: 20,
    totalCorrect: 18,
    totalIncorrect: 2,
    currentStreak: 3,
    bestStreak: 5,
    lastActiveDate: today,
    dailyGoal: 30,
    todayCount: 10,
  };

  const guestMerged = mergeUserStats({ localStats, cloudStats, isGuestMerge: true, now });
  assert.equal(guestMerged.totalAnswered, 25);
  assert.equal(guestMerged.todayCount, 15);
  assert.equal(guestMerged.currentStreak, 3);
  assert.equal(guestMerged.bestStreak, 5);
  assert.equal(guestMerged.dailyGoal, 30);

  const reloadMerged = mergeUserStats({ localStats, cloudStats, isGuestMerge: false, now });
  assert.equal(reloadMerged.totalAnswered, 20);
  assert.equal(reloadMerged.todayCount, 10);
});
