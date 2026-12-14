import type { TestSessionResult } from './storage.ts';

export interface DailyChartDatum {
  dateKey: string;
  dayLabel: string;
  fullDate: string;
  sessions: number;
  totalQuestions: number;
  correctAnswers: number;
  wordsRetired: number;
  accuracy: number | null;
}

export interface WeeklySummary {
  totalQuestionsWeek: number;
  totalCorrectWeek: number;
  totalRetiredWeek: number;
  totalSessionsWeek: number;
  weeklyAccuracy: number;
}

function getLocalDateKey(timestamp: number): string {
  const d = new Date(timestamp);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Bucket session history into the last 7 local calendar days (oldest first, today last). */
export function buildWeeklyChartData(
  history: TestSessionResult[],
  now: Date = new Date(),
): { dailyData: DailyChartDatum[]; summary: WeeklySummary } {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);

  const buckets = new Map<
    string,
    { sessions: number; totalQuestions: number; correctAnswers: number; retired: Set<string> }
  >();
  const days: { dateKey: string; dayLabel: string; fullDate: string }[] = [];

  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date(today);
    d.setDate(today.getDate() - offset);
    const dateKey = getLocalDateKey(d.getTime());
    days.push({
      dateKey,
      dayLabel: offset === 0 ? 'Today' : d.toLocaleDateString(undefined, { weekday: 'short' }),
      fullDate: d.toLocaleDateString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      }),
    });
    buckets.set(dateKey, { sessions: 0, totalQuestions: 0, correctAnswers: 0, retired: new Set() });
  }

  for (const session of history) {
    const bucket = buckets.get(getLocalDateKey(session.timestamp));
    if (!bucket) continue;
    bucket.sessions += 1;
    bucket.totalQuestions += session.total || 0;
    bucket.correctAnswers += session.correct || 0;
    if (Array.isArray(session.masteredWords)) {
      for (const word of session.masteredWords) bucket.retired.add(word);
    }
  }

  const summary: WeeklySummary = {
    totalQuestionsWeek: 0,
    totalCorrectWeek: 0,
    totalRetiredWeek: 0,
    totalSessionsWeek: 0,
    weeklyAccuracy: 0,
  };

  const dailyData = days.map(({ dateKey, dayLabel, fullDate }) => {
    const bucket = buckets.get(dateKey)!;
    summary.totalQuestionsWeek += bucket.totalQuestions;
    summary.totalCorrectWeek += bucket.correctAnswers;
    summary.totalRetiredWeek += bucket.retired.size;
    summary.totalSessionsWeek += bucket.sessions;
    return {
      dateKey,
      dayLabel,
      fullDate,
      sessions: bucket.sessions,
      totalQuestions: bucket.totalQuestions,
      correctAnswers: bucket.correctAnswers,
      wordsRetired: bucket.retired.size,
      accuracy:
        bucket.totalQuestions > 0
          ? Math.round((bucket.correctAnswers / bucket.totalQuestions) * 100)
          : null,
    };
  });

  summary.weeklyAccuracy =
    summary.totalQuestionsWeek > 0
      ? Math.round((summary.totalCorrectWeek / summary.totalQuestionsWeek) * 100)
      : 0;

  return { dailyData, summary };
}

/** Round an axis maximum up to a tidy value that splits evenly into `ticks` steps (1, 2, 2.5, 5 × 10ⁿ). */
export function niceAxisMax(maxValue: number, ticks = 4): number {
  if (!Number.isFinite(maxValue) || maxValue <= 0) return ticks;
  const rawStep = maxValue / ticks;
  const magnitude = 10 ** Math.floor(Math.log10(rawStep));
  for (const factor of [1, 2, 2.5, 5, 10]) {
    const step = factor * magnitude;
    if (step >= rawStep && Number.isInteger(step)) return step * ticks;
  }
  return Math.ceil(rawStep) * ticks;
}
