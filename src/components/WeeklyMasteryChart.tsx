import React, { useEffect, useMemo, useRef, useState } from 'react';
import { TrendingUp, Clock } from 'lucide-react';
import { TestSessionResult } from '../utils/storage.ts';
import { buildWeeklyChartData, DailyChartDatum, niceAxisMax } from '../utils/weeklyChartData.ts';

interface WeeklyMasteryChartProps {
  history: TestSessionResult[];
  /** Daily question target; drawn as a dashed line in the Activity view */
  dailyGoal?: number;
  onStartQuickQuiz: () => void;
}

const COLORS = {
  grid: '#e2e8f0',
  tick: '#64748b',
  hover: 'rgba(11, 25, 44, 0.04)',
  questionsBar: '#cbd5e1',
  retiredBar: '#059669',
  accuracy: '#0B192C',
  goal: '#d97706',
};

const CHART_HEIGHT = 260;
const MARGIN = { top: 12, right: 44, bottom: 28, left: 36 };
const TICKS = 4;

/** Width of an element, kept up to date as it resizes. */
function useElementWidth<T extends HTMLElement>(): [React.RefObject<T | null>, number] {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setWidth(el.clientWidth);
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, width];
}

function describeDay(item: DailyChartDatum): string {
  if (item.sessions === 0) return `${item.fullDate}: no sessions completed`;
  return `${item.fullDate}: ${item.sessions} session${item.sessions === 1 ? '' : 's'}, ${item.correctAnswers} of ${item.totalQuestions} correct (${item.accuracy}%), ${item.wordsRetired} word${item.wordsRetired === 1 ? '' : 's'} retired`;
}

/** Hand-drawn SVG chart: replaces a ~450 kB charting library for one small weekly chart. */
const WeeklySvgChart: React.FC<{
  data: DailyChartDatum[];
  view: 'overview' | 'accuracy';
  hasData: boolean;
  dailyGoal?: number;
}> = ({ data, view, hasData, dailyGoal }) => {
  const [containerRef, width] = useElementWidth<HTMLDivElement>();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const plotLeft = view === 'overview' ? MARGIN.left : MARGIN.left + 4;
  const plotRight = Math.max(
    plotLeft + 1,
    width - (view === 'overview' && hasData ? MARGIN.right : 16),
  );
  const plotTop = MARGIN.top;
  const plotBottom = CHART_HEIGHT - MARGIN.bottom;
  const plotWidth = plotRight - plotLeft;
  const plotHeight = plotBottom - plotTop;
  const columnWidth = plotWidth / data.length;
  const columnCenter = (i: number) => plotLeft + columnWidth * (i + 0.5);

  const showGoalLine = view === 'overview' && hasData && !!dailyGoal && dailyGoal > 0;
  const countMax = niceAxisMax(
    Math.max(
      ...data.map((d) => Math.max(d.totalQuestions, d.wordsRetired)),
      showGoalLine ? dailyGoal! : 0,
    ),
    TICKS,
  );
  const yCount = (v: number) => plotBottom - (v / countMax) * plotHeight;
  const yPercent = (v: number) => plotBottom - (v / 100) * plotHeight;

  const leftTicks = Array.from({ length: TICKS + 1 }, (_, i) =>
    view === 'overview' ? (countMax / TICKS) * i : (100 / TICKS) * i,
  );
  const percentTicks = Array.from({ length: TICKS + 1 }, (_, i) => (100 / TICKS) * i);

  const accuracyPoints = data
    .map((d, i) => (d.accuracy === null ? null : { x: columnCenter(i), y: yPercent(d.accuracy) }))
    .filter((p): p is { x: number; y: number } => p !== null);
  const linePath = accuracyPoints.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
  const areaPath =
    accuracyPoints.length > 1
      ? `${linePath} L${accuracyPoints[accuracyPoints.length - 1].x},${plotBottom} L${accuracyPoints[0].x},${plotBottom} Z`
      : '';

  const barWidth = Math.min(28, columnWidth / 3);
  const barGap = 4;
  const active = activeIndex !== null ? data[activeIndex] : null;

  const bar = (x: number, value: number, fill: string, key: string) => {
    if (value <= 0) return null;
    const top = yCount(value);
    const h = plotBottom - top;
    const r = Math.min(6, barWidth / 2, h);
    // Rounded top corners only
    const d = `M${x},${plotBottom} V${top + r} Q${x},${top} ${x + r},${top} H${x + barWidth - r} Q${x + barWidth},${top} ${x + barWidth},${top + r} V${plotBottom} Z`;
    return <path key={key} d={d} fill={fill} />;
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full"
      onMouseLeave={() => setActiveIndex(null)}
    >
      {width > 0 && (
        <svg
          width={width}
          height={CHART_HEIGHT}
          role="img"
          aria-label={
            view === 'overview'
              ? 'Bar chart of questions practiced and words retired per day, with a line for daily accuracy'
              : 'Line chart of daily accuracy percentage over the last 7 days'
          }
          className="block overflow-visible"
          data-testid="weekly-chart-svg"
        >
          {view === 'accuracy' && (
            <defs>
              <linearGradient id="weeklyAccuracyFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS.accuracy} stopOpacity={0.22} />
                <stop offset="95%" stopColor={COLORS.accuracy} stopOpacity={0.02} />
              </linearGradient>
            </defs>
          )}

          {/* Grid + left axis */}
          {leftTicks.map((t, i) => {
            const y = view === 'overview' ? yCount(t) : yPercent(t);
            return (
              <g key={`grid-${i}`}>
                <line
                  x1={plotLeft}
                  x2={plotRight}
                  y1={y}
                  y2={y}
                  stroke={COLORS.grid}
                  strokeDasharray="3 3"
                />
                <text
                  x={plotLeft - 8}
                  y={y}
                  dy="0.32em"
                  textAnchor="end"
                  fontSize={11}
                  fill={COLORS.tick}
                  className="tabular-nums"
                >
                  {view === 'overview' ? t : `${t}%`}
                </text>
              </g>
            );
          })}

          {/* Right % axis for the accuracy line in the overview */}
          {view === 'overview' &&
            hasData &&
            percentTicks.map((t) => (
              <text
                key={`pct-${t}`}
                x={plotRight + 8}
                y={yPercent(t)}
                dy="0.32em"
                fontSize={11}
                fill={COLORS.tick}
                className="tabular-nums"
              >
                {t}%
              </text>
            ))}

          {/* Hover highlight */}
          {activeIndex !== null && (
            <rect
              x={plotLeft + columnWidth * activeIndex}
              y={plotTop}
              width={columnWidth}
              height={plotHeight}
              fill={COLORS.hover}
            />
          )}

          {view === 'overview' &&
            data.map((d, i) => {
              const left = columnCenter(i) - barWidth - barGap / 2;
              return (
                <g key={`bars-${d.dateKey}`}>
                  {bar(left, d.totalQuestions, COLORS.questionsBar, 'q')}
                  {bar(left + barWidth + barGap, d.wordsRetired, COLORS.retiredBar, 'r')}
                </g>
              );
            })}

          {/* Daily target line */}
          {showGoalLine && (
            <g data-testid="daily-goal-line">
              <line
                x1={plotLeft}
                x2={plotRight}
                y1={yCount(dailyGoal!)}
                y2={yCount(dailyGoal!)}
                stroke={COLORS.goal}
                strokeWidth={1.5}
                strokeDasharray="6 4"
              />
              <text
                x={plotLeft + 4}
                y={yCount(dailyGoal!) - 5}
                fontSize={11}
                fontWeight={600}
                fill={COLORS.goal}
              >
                Daily goal: {dailyGoal}
              </text>
            </g>
          )}

          {view === 'accuracy' && areaPath && <path d={areaPath} fill="url(#weeklyAccuracyFill)" />}
          {accuracyPoints.length > 1 && (
            <path
              d={linePath}
              fill="none"
              stroke={COLORS.accuracy}
              strokeWidth={2.5}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          )}
          {accuracyPoints.map((p, i) => (
            <circle
              key={`dot-${i}`}
              cx={p.x}
              cy={p.y}
              r={view === 'overview' ? 3.5 : 4}
              fill={COLORS.accuracy}
              stroke="#ffffff"
              strokeWidth={2}
            />
          ))}

          {/* X axis labels */}
          {data.map((d, i) => (
            <text
              key={`x-${d.dateKey}`}
              x={columnCenter(i)}
              y={plotBottom + 18}
              textAnchor="middle"
              fontSize={12}
              fill={COLORS.tick}
            >
              {d.dayLabel}
            </text>
          ))}

          {/* Invisible, focusable hit areas: hover or Tab through days for details */}
          {data.map((d, i) => (
            <rect
              key={`hit-${d.dateKey}`}
              x={plotLeft + columnWidth * i}
              y={plotTop}
              width={columnWidth}
              height={plotHeight + MARGIN.bottom}
              fill="transparent"
              tabIndex={hasData ? 0 : -1}
              role="img"
              aria-label={describeDay(d)}
              className="outline-none focus-visible:stroke-brand-500 focus-visible:stroke-2"
              onMouseEnter={() => setActiveIndex(i)}
              onFocus={() => setActiveIndex(i)}
              onBlur={() => setActiveIndex(null)}
            />
          ))}
        </svg>
      )}

      {/* Tooltip */}
      {active && activeIndex !== null && hasData && (
        <div
          className="pointer-events-none absolute top-2 z-10 bg-white border border-slate-200 rounded-xl shadow-md p-3 text-xs space-y-1.5 min-w-[175px]"
          style={{
            left: Math.min(
              Math.max(columnCenter(activeIndex) + columnWidth / 2 + 4, 0),
              Math.max(width - 185, 0),
            ),
          }}
          role="status"
        >
          <div className="font-semibold text-slate-900 border-b border-slate-100 pb-1">
            {active.fullDate}
          </div>
          {active.sessions === 0 ? (
            <p className="text-slate-500">No sessions completed</p>
          ) : (
            <div className="space-y-1 tabular-nums">
              {view === 'overview' && (
                <>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-slate-500">Sessions</span>
                    <span className="font-semibold text-slate-900">{active.sessions}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-slate-500">Questions</span>
                    <span className="font-semibold text-slate-900">
                      {active.correctAnswers} / {active.totalQuestions}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-slate-500">Words retired</span>
                    <span className="font-semibold text-emerald-700">{active.wordsRetired}</span>
                  </div>
                </>
              )}
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">Accuracy</span>
                <span className="font-semibold text-brand-700">
                  {active.accuracy !== null ? `${active.accuracy}%` : '—'}
                </span>
              </div>
              {view === 'accuracy' && (
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500">Score</span>
                  <span className="font-medium text-slate-800">
                    {active.correctAnswers} / {active.totalQuestions}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const WeeklyMasteryChart: React.FC<WeeklyMasteryChartProps> = ({
  history,
  dailyGoal,
  onStartQuickQuiz,
}) => {
  const [chartView, setChartView] = useState<'overview' | 'accuracy'>('overview');

  const { dailyData, summary } = useMemo(() => buildWeeklyChartData(history), [history]);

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
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span>
                <strong className="text-slate-900">{summary.totalQuestionsWeek}</strong> Qs
              </span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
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
      <div className="relative h-[260px] w-full">
        <WeeklySvgChart data={dailyData} view={chartView} hasData={hasData} dailyGoal={dailyGoal} />

        {/* Empty-state overlay when no sessions recorded in the past 7 days */}
        {!hasData && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/75 backdrop-blur-[1px] rounded-xl p-4 text-center">
            <p className="text-sm font-semibold text-slate-900">
              No practice sessions recorded in the last 7 days
            </p>
            <p className="text-xs text-slate-500 mt-1 max-w-sm">
              Complete a quick session to track your daily question volume, retired words, and
              accuracy trend.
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
            {dailyGoal ? (
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 border-t-2 border-dashed border-amber-600" />
                <span>Daily goal ({dailyGoal} questions)</span>
              </div>
            ) : null}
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
