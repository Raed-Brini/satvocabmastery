import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  AreaChart,
  Area,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { TrendingUp, Clock } from 'lucide-react';
import { TestSessionResult } from '../utils/storage.ts';

interface WeeklyMasteryChartProps {
  history: TestSessionResult[];
  onStartQuickQuiz: () => void;
}

interface DailyChartDatum {
  dateKey: string;
  dayLabel: string;
  fullDate: string;
  sessions: number;
  totalQuestions: number;
  correctAnswers: number;
  wordsRetired: number;
  accuracy: number | null;
}

function getLocalDateKey(timestamp: number): string {
  const d = new Date(timestamp);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const WeeklyMasteryChart: React.FC<WeeklyMasteryChartProps> = ({
  history,
  onStartQuickQuiz,
}) => {
  const [chartView, setChartView] = useState<'overview' | 'accuracy'>('overview');

  const chartColors = {
    grid: '#e2e8f0',
    tick: '#64748b',
    cursor: 'rgba(11, 25, 44, 0.04)',
    questionsBar: '#cbd5e1',
    retiredBar: '#059669',
    accuracyStroke: '#0B192C',
    dotStroke: '#ffffff',
    areaStop: '#0B192C',
  };

  const { dailyData, summary } = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dayBuckets = new Map<
      string,
      {
        sessions: number;
        totalQuestions: number;
        correctAnswers: number;
        retiredSet: Set<string>;
      }
    >();

    const days: { dateKey: string; dayLabel: string; fullDate: string }[] = [];

    for (let offset = 6; offset >= 0; offset--) {
      const d = new Date(today);
      d.setDate(today.getDate() - offset);
      const dateKey = getLocalDateKey(d.getTime());
      const dayLabel =
        offset === 0
          ? 'Today'
          : d.toLocaleDateString(undefined, { weekday: 'short' });
      const fullDate = d.toLocaleDateString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      });
      days.push({ dateKey, dayLabel, fullDate });
      dayBuckets.set(dateKey, {
        sessions: 0,
        totalQuestions: 0,
        correctAnswers: 0,
        retiredSet: new Set<string>(),
      });
    }

    for (const session of history) {
      const key = getLocalDateKey(session.timestamp);
      const bucket = dayBuckets.get(key);
      if (!bucket) continue;
      bucket.sessions += 1;
      bucket.totalQuestions += session.total || 0;
      bucket.correctAnswers += session.correct || 0;
      if (Array.isArray(session.masteredWords)) {
        for (const word of session.masteredWords) {
          bucket.retiredSet.add(word);
        }
      }
    }

    let totalQuestionsWeek = 0;
    let totalCorrectWeek = 0;
    let totalRetiredWeek = 0;
    let totalSessionsWeek = 0;

    const data: DailyChartDatum[] = days.map(({ dateKey, dayLabel, fullDate }) => {
      const bucket = dayBuckets.get(dateKey)!;
      const wordsRetired = bucket.retiredSet.size;
      const accuracy =
        bucket.totalQuestions > 0
          ? Math.round((bucket.correctAnswers / bucket.totalQuestions) * 100)
          : null;

      totalQuestionsWeek += bucket.totalQuestions;
      totalCorrectWeek += bucket.correctAnswers;
      totalRetiredWeek += wordsRetired;
      totalSessionsWeek += bucket.sessions;

      return {
        dateKey,
        dayLabel,
        fullDate,
        sessions: bucket.sessions,
        totalQuestions: bucket.totalQuestions,
        correctAnswers: bucket.correctAnswers,
        wordsRetired,
        accuracy,
      };
    });

    const weeklyAccuracy =
      totalQuestionsWeek > 0
        ? Math.round((totalCorrectWeek / totalQuestionsWeek) * 100)
        : 0;

    return {
      dailyData: data,
      summary: {
        totalQuestionsWeek,
        totalCorrectWeek,
        totalRetiredWeek,
        totalSessionsWeek,
        weeklyAccuracy,
      },
    };
  }, [history]);

  const hasData = summary.totalQuestionsWeek > 0;

  return (
    <section
      aria-label="Weekly vocabulary mastery progress"
      className="bg-white rounded-2xl p-5 sm:p-6 shadow-xs border border-slate-200/90 space-y-5"
    >
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-brand-700" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
              Weekly Mastery Progress
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Last 7 days of test sessions · Questions practiced, words retired, and daily accuracy
          </p>
        </div>

        {/* Summary & Metric View Switch */}
        <div className="flex flex-wrap items-center gap-3 justify-between sm:justify-end">
          {hasData && (
            <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums">
              <span>
                <strong className="text-slate-900">{summary.weeklyAccuracy}%</strong> avg accuracy
              </span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span>
                <strong className="text-slate-900">{summary.totalQuestionsWeek}</strong> Qs
              </span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span>
                <strong className="text-emerald-700">{summary.totalRetiredWeek}</strong> retired
              </span>
            </div>
          )}

          <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200/70">
            <button
              type="button"
              onClick={() => setChartView('overview')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                chartView === 'overview'
                  ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Activity &amp; Mastery
            </button>
            <button
              type="button"
              onClick={() => setChartView('accuracy')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                chartView === 'accuracy'
                  ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Accuracy %
            </button>
          </div>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="relative h-[250px] sm:h-[270px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {chartView === 'overview' ? (
            <ComposedChart
              data={dailyData}
              margin={{ top: 10, right: 8, left: -16, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartColors.grid} />
              <XAxis
                dataKey="dayLabel"
                tick={{ fontSize: 12, fill: chartColors.tick }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                yAxisId="left"
                allowDecimals={false}
                tick={{ fontSize: 11, fill: chartColors.tick }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                domain={[0, 100]}
                tickFormatter={(v) => `${v}%`}
                tick={{ fontSize: 11, fill: chartColors.tick }}
                axisLine={false}
                tickLine={false}
                hide={!hasData}
              />
              <Tooltip
                cursor={{ fill: chartColors.cursor }}
                content={({ active, payload }) => {
                  if (!active || !payload || payload.length === 0) return null;
                  const item = payload[0]?.payload as DailyChartDatum;
                  return (
                    <div className="bg-white border border-slate-200 rounded-xl shadow-md p-3 text-xs space-y-1.5 min-w-[175px]">
                      <div className="font-semibold text-slate-900 border-b border-slate-100 pb-1">
                        {item.fullDate}
                      </div>
                      {item.sessions === 0 ? (
                        <p className="text-slate-500">No sessions completed</p>
                      ) : (
                        <div className="space-y-1 tabular-nums">
                          <div className="flex items-center justify-between gap-4">
                            <span className="text-slate-500">Sessions</span>
                            <span className="font-semibold text-slate-900">{item.sessions}</span>
                          </div>
                          <div className="flex items-center justify-between gap-4">
                            <span className="text-slate-500">Questions</span>
                            <span className="font-semibold text-slate-900">
                              {item.correctAnswers} / {item.totalQuestions}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-4">
                            <span className="text-slate-500">Words retired</span>
                            <span className="font-semibold text-emerald-700">{item.wordsRetired}</span>
                          </div>
                          <div className="flex items-center justify-between gap-4">
                            <span className="text-slate-500">Accuracy</span>
                            <span className="font-semibold text-brand-700">
                              {item.accuracy !== null ? `${item.accuracy}%` : '—'}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }}
              />
              <Bar
                yAxisId="left"
                dataKey="totalQuestions"
                name="Questions practiced"
                fill={chartColors.questionsBar}
                radius={[6, 6, 0, 0]}
                maxBarSize={28}
              />
              <Bar
                yAxisId="left"
                dataKey="wordsRetired"
                name="Words retired"
                fill={chartColors.retiredBar}
                radius={[6, 6, 0, 0]}
                maxBarSize={28}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="accuracy"
                name="Accuracy (%)"
                stroke={chartColors.accuracyStroke}
                strokeWidth={2.5}
                dot={{ r: 3.5, fill: chartColors.accuracyStroke, strokeWidth: 2, stroke: chartColors.dotStroke }}
                activeDot={{ r: 5 }}
                connectNulls
              />
            </ComposedChart>
          ) : (
            <AreaChart
              data={dailyData}
              margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
            >
              <defs>
                <linearGradient id="accuracyFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={chartColors.areaStop} stopOpacity={0.22} />
                  <stop offset="95%" stopColor={chartColors.areaStop} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartColors.grid} />
              <XAxis
                dataKey="dayLabel"
                tick={{ fontSize: 12, fill: chartColors.tick }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tickFormatter={(v) => `${v}%`}
                tick={{ fontSize: 11, fill: chartColors.tick }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload || payload.length === 0) return null;
                  const item = payload[0]?.payload as DailyChartDatum;
                  return (
                    <div className="bg-white border border-slate-200 rounded-xl shadow-md p-3 text-xs space-y-1 min-w-[165px]">
                      <div className="font-semibold text-slate-900 border-b border-slate-100 pb-1">
                        {item.fullDate}
                      </div>
                      {item.accuracy === null ? (
                        <p className="text-slate-500">No sessions completed</p>
                      ) : (
                        <div className="space-y-1 tabular-nums">
                          <div className="flex items-center justify-between gap-4">
                            <span className="text-slate-500">Accuracy</span>
                            <span className="font-bold text-brand-700">{item.accuracy}%</span>
                          </div>
                          <div className="flex items-center justify-between gap-4">
                            <span className="text-slate-500">Score</span>
                            <span className="font-medium text-slate-800">
                              {item.correctAnswers} / {item.totalQuestions}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }}
              />
              <Area
                type="monotone"
                dataKey="accuracy"
                name="Accuracy (%)"
                stroke={chartColors.accuracyStroke}
                strokeWidth={2.5}
                fill="url(#accuracyFill)"
                dot={{ r: 4, fill: chartColors.accuracyStroke, strokeWidth: 2, stroke: chartColors.dotStroke }}
                activeDot={{ r: 5.5 }}
                connectNulls
              />
            </AreaChart>
          )}
        </ResponsiveContainer>

        {/* Empty-state overlay when no sessions recorded in the past 7 days */}
        {!hasData && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/75 backdrop-blur-[1px] rounded-xl p-4 text-center">
            <p className="text-sm font-semibold text-slate-900">
              No practice sessions recorded in the last 7 days
            </p>
            <p className="text-xs text-slate-500 mt-1 max-w-sm">
              Complete a quick session to track your daily question volume, retired words, and accuracy trend.
            </p>
            <button
              type="button"
              onClick={onStartQuickQuiz}
              className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B192C] hover:bg-[#132946] text-white text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Start 2-Min Daily Quiz</span>
            </button>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 pt-1 border-t border-slate-100 text-xs text-slate-600">
        {chartView === 'overview' ? (
          <>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-slate-300" />
              <span>Questions practiced</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600" />
              <span>Words retired</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 rounded-full bg-[#0B192C]" />
              <span>Accuracy %</span>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 rounded-full bg-[#0B192C]" />
            <span>Daily accuracy percentage across completed sessions</span>
          </div>
        )}
      </div>
    </section>
  );
};
