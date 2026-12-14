import test from 'node:test';
import assert from 'node:assert/strict';
import { getDailyGoalProgress } from './dailyGoal.ts';
import { createFreshUserStats, applySessionToStats } from './srsEngine.ts';
import { mergeUserStats } from './syncMerge.ts';

const now = new Date(2026, 11, 14, 16, 0, 0);

test('daily goal: counts down the questions left for today', () => {
  const stats = { ...createFreshUserStats(20), lastActiveDate: '2026-12-14', todayCount: 12 };
  assert.deepEqual(getDailyGoalProgress(stats, now), {
    goal: 20,
    done: 12,
    remaining: 8,
    percent: 60,
    isComplete: false,
  });
});

test('daily goal: complete at or past the target, never negative', () => {
  const exactly = { ...createFreshUserStats(20), lastActiveDate: '2026-12-14', todayCount: 20 };
  assert.equal(getDailyGoalProgress(exactly, now).isComplete, true);
  const past = { ...createFreshUserStats(10), lastActiveDate: '2026-12-14', todayCount: 25 };
  const p = getDailyGoalProgress(past, now);
  assert.equal(p.remaining, 0);
  assert.equal(p.percent, 100);
  assert.equal(p.done, 25);
});

test("daily goal: yesterday's questions don't count today (page left open past midnight)", () => {
  const stats = { ...createFreshUserStats(20), lastActiveDate: '2026-12-13', todayCount: 20 };
  const p = getDailyGoalProgress(stats, now);
  assert.equal(p.done, 0);
  assert.equal(p.remaining, 20);
});

test('daily goal: finishing a session moves the count', () => {
  const after = applySessionToStats(createFreshUserStats(30), 10, 7, now);
  assert.equal(getDailyGoalProgress(after, now).remaining, 20);
});

test('daily goal: the target chosen on the account wins when syncing a device', () => {
  const local = { ...createFreshUserStats(20), lastActiveDate: '2026-12-14', todayCount: 5 };
  const cloud = { ...createFreshUserStats(50), lastActiveDate: '2026-12-14', todayCount: 8 };
  const merged = mergeUserStats({ localStats: local, cloudStats: cloud, isGuestMerge: false, now });
  assert.equal(merged.dailyGoal, 50);
  assert.equal(getDailyGoalProgress(merged, now).remaining, 42);
});
