import { getLocalDateString, type UserStats } from './srsEngine.ts';

export interface DailyGoalProgress {
  goal: number;
  done: number;
  remaining: number;
  /** 0–100, capped at 100 even when the student goes past the goal */
  percent: number;
  isComplete: boolean;
}

/**
 * How far the student is toward today's question target.
 * `todayCount` only counts for the local calendar day it was recorded on, so a
 * dashboard left open past midnight correctly resets to 0 done.
 */
export function getDailyGoalProgress(stats: UserStats, now: Date = new Date()): DailyGoalProgress {
  const goal = Math.max(1, Math.round(stats.dailyGoal || 20));
  const done = stats.lastActiveDate === getLocalDateString(now) ? Math.max(0, stats.todayCount) : 0;
  const remaining = Math.max(0, goal - done);
  return {
    goal,
    done,
    remaining,
    percent: Math.min(100, Math.round((done / goal) * 100)),
    isComplete: remaining === 0,
  };
}
