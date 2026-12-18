import React from 'react';
import {
  Lock,
  Flame,
  Target,
  CheckCircle2,
  Clock,
  BookOpen,
  ArrowRight,
  Award,
  Compass,
  History,
} from 'lucide-react';
import { VocabWord } from '../data/vocabList.ts';
import { WordProgress, UserStats, calculateDashboardMetrics } from '../utils/srsEngine.ts';
import { TestSessionResult } from '../utils/storage.ts';
import { WeeklyMasteryChart } from './WeeklyMasteryChart.tsx';
import { getDailyGoalProgress } from '../utils/dailyGoal.ts';
import { SignupPrompt } from './SignupPrompt.tsx';
import { useSignupPromptSnooze } from '../hooks/useSignupPromptSnooze.ts';
import { trackSignupPromptClicked } from '../lib/signupTracking.ts';

export type PracticeTier = 'all' | 'high' | 'medium' | 'hard';

interface DashboardViewProps {
  allWords: VocabWord[];
  progressMap: Record<string, WordProgress>;
  stats: UserStats;
  history: TestSessionResult[];
  onStartMode: (
    mode: 'adaptive' | 'completion' | 'context' | 'mixed' | 'incorrect' | 'quick-quiz',
    tier?: PracticeTier,
  ) => void;
  onNavigateToTab: (tab: 'home' | 'practice' | 'incorrect' | 'directory') => void;
  onOpenSettings?: () => void;
  /** Set for guests on a site with accounts: shows a small sign-up banner */
  onRequestSignUp?: () => void;
  /** Guests see a locked streak card that invites them to create an account */
  isStreakLocked?: boolean;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  allWords,
  progressMap,
  stats,
  history,
  onStartMode,
  onNavigateToTab,
  onOpenSettings,
  onRequestSignUp,
  isStreakLocked = false,
}) => {
  const signupSnooze = useSignupPromptSnooze();
  const metrics = calculateDashboardMetrics(allWords, progressMap);

  const accuracy =
    stats.totalAnswered > 0 ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100) : 100;

  const learnedTotal = metrics.inProgressCount + metrics.masteredCount;
  const dailyGoal = getDailyGoalProgress(stats);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-6 space-y-8">
      {/* 1. Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/80 pb-5">
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500">
            Personal Analytics <span aria-hidden="true">·</span> 386-Word Syllabus
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B192C]">
            Study Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Track your daily streak, Leitner mastery pipeline, weekly accuracy trends, and recent
            sessions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onStartMode('quick-quiz')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#0B192C] border border-slate-200 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Clock className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
            <span>2-Min Sprint</span>
          </button>
          <button
            type="button"
            onClick={() => onStartMode('adaptive')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B192C] hover:bg-[#132946] text-white text-xs font-semibold shadow-2xs transition-colors cursor-pointer whitespace-nowrap"
          >
            <Compass className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
            <span>Resume Practice</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {onRequestSignUp && !signupSnooze.isSnoozed && (
        <SignupPrompt
          variant="compact"
          placement="dashboard"
          missedCount={0}
          onCreateAccount={onRequestSignUp}
          onDismiss={signupSnooze.dismiss}
        />
      )}

      {/* Today's question target */}
      <section
        aria-label="Today's question goal"
        data-testid="daily-goal"
        className={`rounded-2xl p-4 sm:p-5 border shadow-2xs ${
          dailyGoal.isComplete
            ? 'bg-emerald-50/70 border-emerald-200'
            : 'bg-white border-slate-200/90'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                dailyGoal.isComplete
                  ? 'bg-emerald-100 border-emerald-200 text-emerald-700'
                  : 'bg-amber-50 border-amber-200/70 text-amber-600'
              }`}
            >
              {dailyGoal.isComplete ? (
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Target className="w-5 h-5" aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500">Today&apos;s goal</p>
              <p
                className="text-base sm:text-lg font-bold text-[#0B192C] tabular-nums"
                data-testid="daily-goal-status"
              >
                {dailyGoal.isComplete ? (
                  <>
                    Goal reached!
                    <span className="text-sm font-medium text-slate-500">
                      {' '}
                      · {dailyGoal.done} question{dailyGoal.done === 1 ? '' : 's'} today (target{' '}
                      {dailyGoal.goal})
                    </span>
                  </>
                ) : (
                  <>
                    {dailyGoal.remaining} question{dailyGoal.remaining === 1 ? '' : 's'} to go
                    <span className="text-sm font-medium text-slate-500">
                      {' '}
                      · {dailyGoal.done} of {dailyGoal.goal} done
                    </span>
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenSettings && (
              <button
                type="button"
                onClick={onOpenSettings}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                Change target
              </button>
            )}
            {!dailyGoal.isComplete && (
              <button
                type="button"
                onClick={() => onStartMode('adaptive')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B192C] hover:bg-[#132946] text-white text-xs font-semibold shadow-2xs transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Practice now</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div
          className="mt-3.5 w-full bg-slate-100 h-2.5 rounded-full overflow-hidden"
          role="progressbar"
          aria-label="Daily question goal progress"
          aria-valuemin={0}
          aria-valuemax={dailyGoal.goal}
          aria-valuenow={Math.min(dailyGoal.done, dailyGoal.goal)}
        >
          <div
            style={{ width: `${dailyGoal.percent}%` }}
            className={`h-full rounded-full transition-all duration-500 ${
              dailyGoal.isComplete ? 'bg-emerald-500' : 'bg-amber-500'
            }`}
          />
        </div>
      </section>

      {/* 2. Streaks & Key Metrics Strip */}
      <section
        aria-label="Study streaks and summary metrics"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5"
      >
        {/* Card 1: Daily Streak (locked for guests: an account keeps it) */}
        {isStreakLocked ? (
          <div
            className="bg-white rounded-2xl p-4 sm:p-5 border border-dashed border-slate-300 shadow-2xs flex flex-col justify-between"
            data-testid="streak-card-locked"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-base sm:text-lg font-bold text-[#0B192C] tracking-tight">
                {stats.currentStreak > 0
                  ? `Your ${stats.currentStreak}-day streak is waiting`
                  : 'Start a daily streak'}
              </span>
              <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                <Lock className="w-4 h-4 text-slate-500" aria-hidden="true" />
              </div>
            </div>
            <div className="mt-3 space-y-2">
              <p className="text-[11px] sm:text-xs text-slate-500">
                Create a free account to unlock your daily study streak.
              </p>
              <button
                type="button"
                onClick={() => {
                  trackSignupPromptClicked('streak');
                  onRequestSignUp?.();
                }}
                className="w-full px-3 py-2 rounded-lg bg-[#0B192C] hover:bg-[#132946] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Unlock with a free account
              </button>
            </div>
          </div>
        ) : (
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <span className="text-xl sm:text-2xl font-bold text-[#0B192C] tabular-nums tracking-tight">
              {stats.currentStreak} {stats.currentStreak === 1 ? 'Day' : 'Days'}
            </span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200/70 flex items-center justify-center shrink-0">
              <Flame className="w-4 h-4 text-amber-600" aria-hidden="true" />
            </div>
          </div>
          <div className="mt-3 space-y-2">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-slate-900">Daily Study Streak</p>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 tabular-nums">
                Best {stats.bestStreak}d <span aria-hidden="true">·</span> Today {dailyGoal.done}/
                {dailyGoal.goal} Qs
              </p>
            </div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div
                style={{ width: `${dailyGoal.percent}%` }}
                className="bg-amber-500 h-full rounded-full transition-all duration-500"
              />
            </div>
          </div>
        </div>
        )}

        {/* Card 2: Overall Accuracy */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <span className="text-xl sm:text-2xl font-bold text-[#0B192C] tabular-nums tracking-tight">
              {accuracy}%
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200/70 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-xs sm:text-sm font-semibold text-slate-900">Accuracy Rate</p>
            <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 tabular-nums">
              {stats.totalCorrect} correct of {stats.totalAnswered} answered
            </p>
          </div>
        </div>

        {/* Card 3: Words Engaged */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <span className="text-xl sm:text-2xl font-bold text-[#0B192C] tabular-nums tracking-tight">
              {learnedTotal} <span className="text-sm font-medium text-slate-400">/ 386</span>
            </span>
            <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200/80 flex items-center justify-center shrink-0">
              <BookOpen className="w-4 h-4 text-[#0B192C]" aria-hidden="true" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-xs sm:text-sm font-semibold text-slate-900">Words Engaged</p>
            <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 tabular-nums">
              {metrics.unseenCount} unseen remaining
            </p>
          </div>
        </div>

        {/* Card 4: Syllabus Retired */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <span className="text-xl sm:text-2xl font-bold text-[#0B192C] tabular-nums tracking-tight">
              {metrics.overallMasteryPercent}%
            </span>
            <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200/80 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4 text-[#B48811]" aria-hidden="true" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-xs sm:text-sm font-semibold text-slate-900">Syllabus Retired</p>
            <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 tabular-nums">
              {metrics.masteredCount} words passed 3-trial check
            </p>
          </div>
        </div>
      </section>

      {/* 3. Active Mastery Pipeline */}
      <section
        aria-label="Active mastery pipeline"
        className="bg-white rounded-2xl p-5 sm:p-7 shadow-2xs border border-slate-200/90 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#0B192C] tracking-tight">
              Active Mastery Pipeline
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Leitner progression across all 386 syllabus entries
            </p>
          </div>
          <span className="text-xs sm:text-sm font-semibold text-[#0B192C] tabular-nums">
            {metrics.overallMasteryPercent}% overall mastery
          </span>
        </div>

        {/* Composite Mastery Bar */}
        <div className="space-y-2.5">
          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden flex">
            <div
              style={{ width: `${(metrics.masteredCount / metrics.totalWords) * 100}%` }}
              className="bg-emerald-600 transition-all duration-500"
              title={`Mastered: ${metrics.masteredCount}`}
            />
            <div
              style={{ width: `${(metrics.reviewingCount / metrics.totalWords) * 100}%` }}
              className="bg-[#0B192C] transition-all duration-500"
              title={`Reviewing: ${metrics.reviewingCount}`}
            />
            <div
              style={{ width: `${(metrics.learningCount / metrics.totalWords) * 100}%` }}
              className="bg-rose-500 transition-all duration-500"
              title={`Needs review: ${metrics.learningCount}`}
            />
            <div
              style={{ width: `${(metrics.unseenCount / metrics.totalWords) * 100}%` }}
              className="bg-slate-200 transition-all duration-500"
              title={`Unseen: ${metrics.unseenCount}`}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-slate-600 pt-1">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600" />
              <span className="text-[11px] tabular-nums">
                <strong>{metrics.masteredCount}</strong> Mastered
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#0B192C]" />
              <span className="text-[11px] tabular-nums">
                <strong>{metrics.reviewingCount}</strong> Reviewing
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-rose-500" />
              <span className="text-[11px] tabular-nums">
                <strong>{metrics.learningCount}</strong> Needs review
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-slate-300" />
              <span className="text-[11px] tabular-nums">
                <strong>{metrics.unseenCount}</strong> Unseen
              </span>
            </div>
          </div>
        </div>

        {/* 4-Stage Summary Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-50/80 rounded-xl p-3.5 border border-slate-200/80">
            <span className="text-[11px] font-medium text-slate-500 block">Stage 1: Unseen</span>
            <span className="text-lg sm:text-xl font-bold text-[#0B192C] mt-1 block tabular-nums">
              {metrics.unseenCount}
            </span>
            <span className="text-[11px] text-slate-500">Queued for discovery</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigateToTab('incorrect')}
            className="text-left bg-slate-50/80 hover:bg-slate-100 rounded-xl p-3.5 border border-slate-200/80 transition-colors cursor-pointer"
          >
            <span className="text-[11px] font-medium text-rose-700 block">
              Stage 2: Needs review
            </span>
            <span className="text-lg sm:text-xl font-bold text-[#0B192C] mt-1 block tabular-nums">
              {metrics.learningCount}
            </span>
            <span className="text-[11px] text-slate-500">Kept in error deck</span>
          </button>

          <div className="bg-slate-50/80 rounded-xl p-3.5 border border-slate-200/80">
            <span className="text-[11px] font-medium text-[#0B192C] block">Stage 3: Reviewing</span>
            <span className="text-lg sm:text-xl font-bold text-[#0B192C] mt-1 block tabular-nums">
              {metrics.reviewingCount}
            </span>
            <span className="text-[11px] text-slate-500">1–2 correct streaks</span>
          </div>

          <div className="bg-slate-50/80 rounded-xl p-3.5 border border-slate-200/80">
            <span className="text-[11px] font-medium text-emerald-700 block">Stage 4: Retired</span>
            <span className="text-lg sm:text-xl font-bold text-[#0B192C] mt-1 block tabular-nums">
              {metrics.masteredCount}
            </span>
            <span className="text-[11px] text-slate-500">3/3 verified trials</span>
          </div>
        </div>

        <div className="bg-slate-50/90 px-4 py-3 rounded-xl border border-slate-200/70 flex items-start gap-2.5 text-xs text-slate-600">
          <Target className="w-4 h-4 text-[#0B192C] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="text-slate-900">Retention Principle:</strong> Missed words remain
            active and reappear across distinct academic sentences until answered correctly three
            times in a row.
          </p>
        </div>
      </section>

      {/* 4. Weekly Mastery Progress Chart */}
      <WeeklyMasteryChart
        history={history}
        dailyGoal={dailyGoal.goal}
        onStartQuickQuiz={() => onStartMode('quick-quiz')}
      />

      {/* 5. Recent Sessions */}
      <section
        aria-label="Recent practice sessions"
        className="bg-white rounded-2xl p-5 sm:p-6 shadow-2xs border border-slate-200/90 space-y-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-[#0B192C]" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-bold text-[#0B192C] tracking-tight">
              Recent Sessions
            </h2>
          </div>
          <span className="text-xs text-slate-500 tabular-nums">{history.length} completed</span>
        </div>

        {history.length === 0 ? (
          <div className="py-8 px-4 text-center rounded-xl bg-slate-50/80 border border-slate-200/70 space-y-2.5">
            <p className="text-sm font-semibold text-slate-900">No sessions completed yet</p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Finish any practice set or 2-minute sprint to see your session accuracy, question
              counts, and retired words logged here.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onStartMode('adaptive')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B192C] hover:bg-[#132946] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>Start First Session</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {history.slice(0, 8).map((session) => {
              const scorePct = Math.round((session.correct / session.total) * 100);
              const dateStr = new Date(session.timestamp).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              });

              return (
                <div
                  key={session.id}
                  className="py-3 flex items-center justify-between text-xs sm:text-sm"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-xs tabular-nums ${
                        scorePct >= 80
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {scorePct}%
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900 capitalize">
                        {session.mode.replace('-', ' ')}
                      </span>
                      <span className="text-[11px] text-slate-500 block">{dateStr}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-medium text-slate-700 block tabular-nums">
                      {session.correct} / {session.total} correct
                    </span>
                    {session.masteredWords && session.masteredWords.length > 0 && (
                      <span className="text-[11px] text-emerald-700 font-semibold block tabular-nums">
                        +{session.masteredWords.length} retired
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
