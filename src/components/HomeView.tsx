import React from 'react';
import {
  AlertCircle,
  Clock,
  BookOpen,
  ArrowRight,
  Layers,
  GraduationCap,
  ChevronRight,
  Check,
  Compass,
  PenLine,
} from 'lucide-react';
import { VocabWord } from '../data/vocabList.ts';
import { WordProgress, calculateDashboardMetrics } from '../utils/srsEngine.ts';
import type { PracticeTier } from './DashboardView.tsx';

interface HomeViewProps {
  allWords: VocabWord[];
  progressMap: Record<string, WordProgress>;
  onStartMode: (
    mode: 'adaptive' | 'completion' | 'context' | 'mixed' | 'incorrect' | 'quick-quiz',
    tier?: PracticeTier,
  ) => void;
  onNavigateToTab: (tab: 'dashboard' | 'practice' | 'incorrect' | 'directory') => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  allWords,
  progressMap,
  onStartMode,
  onNavigateToTab,
}) => {
  const metrics = calculateDashboardMetrics(allWords, progressMap);

  const highPct = Math.round(
    (metrics.tierMetrics.high.mastered / metrics.tierMetrics.high.total) * 100,
  );
  const mediumPct = Math.round(
    (metrics.tierMetrics.medium.mastered / metrics.tierMetrics.medium.total) * 100,
  );
  const hardPct = Math.round(
    (metrics.tierMetrics.hard.mastered / metrics.tierMetrics.hard.total) * 100,
  );

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* 1. Centered Academic Hero Section */}
      <section className="pt-10 sm:pt-14 pb-2 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto space-y-5">
          {/* Editorial Split-Typography Headline */}
          <h1 className="text-[clamp(2.25rem,4.8vw,3.75rem)] font-extrabold tracking-tight leading-[1.08] text-[#0B192C] text-balance">
            Master Digital SAT{' '}
            <span className="block font-sat-passage italic font-medium text-[#14294A]">
              Academic Vocabulary
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Targeted sentence completions, words-in-context passages, and disciplined error
            retention. Every missed word stays in active rotation until verified across three
            consecutive academic contexts.
          </p>

          {/* Centered Action Cluster */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onStartMode('adaptive')}
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-xl bg-[#0B192C] hover:bg-[#132946] text-white text-xs sm:text-sm font-semibold shadow-2xs transition-colors cursor-pointer whitespace-nowrap"
            >
              <Compass className="w-4 h-4 text-amber-400" aria-hidden="true" />
              <span>Start Adaptive Practice</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigateToTab('directory')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-[#0B192C] border border-slate-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 text-slate-500" aria-hidden="true" />
              <span>Explore Glossary (386)</span>
            </button>

            <button
              type="button"
              onClick={() => onStartMode('quick-quiz')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs sm:text-sm font-semibold shadow-2xs transition-colors cursor-pointer whitespace-nowrap"
            >
              <Clock className="w-4 h-4" aria-hidden="true" />
              <span>2-Min Daily Sprint</span>
            </button>
          </div>

          {/* Minimal Institutional Principle Strip */}
          <div className="pt-4">
            <div className="max-w-xl mx-auto bg-white border border-slate-200/90 rounded-xl px-5 py-3 shadow-2xs">
              <p className="font-sat-passage italic text-sm text-slate-600">
                “Precision in reading comes from encountering vocabulary in authentic reasoning, not
                isolated memorization.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Choose Your Syllabus Tier */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B192C]">
            Choose Your Syllabus Tier
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Focus your session on foundational high-frequency words, analytical vocabulary, or rare
            upper-band terms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 lg:gap-5 items-stretch">
          {/* Tier 1: High Frequency */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 lg:p-6 border border-slate-200/90 hover:border-brand-300 shadow-2xs transition-colors flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="w-9 h-9 rounded-lg bg-brand-50 border border-brand-200/70 flex items-center justify-center text-brand-700 shrink-0">
                  <BookOpen className="w-4.5 h-4.5" aria-hidden="true" />
                </div>
                <span className="font-semibold text-brand-700 tabular-nums whitespace-nowrap">
                  143 words · Tier I
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#0B192C] tracking-tight">High Frequency</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Core academic terms that appear repeatedly across SAT Reading &amp; Writing
                  passages.
                </p>
              </div>

              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <Check
                    className="w-3.5 h-3.5 text-brand-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Essential verbs, modifiers, and transition logic</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check
                    className="w-3.5 h-3.5 text-brand-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Mastered:{' '}
                    <strong className="tabular-nums text-slate-900">
                      {metrics.tierMetrics.high.mastered} / 143
                    </strong>{' '}
                    ({highPct}%)
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="w-full bg-brand-50 h-1.5 rounded-full overflow-hidden">
                <div
                  style={{ width: `${highPct}%` }}
                  className="bg-brand-700 h-full rounded-full transition-all duration-500"
                />
              </div>
              <button
                type="button"
                onClick={() => onStartMode('adaptive', 'high')}
                className="w-full py-2.5 px-3 lg:px-3.5 rounded-xl bg-brand-50 hover:bg-[#0B192C] text-brand-800 hover:text-white border border-brand-200/70 hover:border-[#0B192C] text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer group"
              >
                <span className="truncate">Start Tier I Drill</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 text-brand-600 group-hover:text-amber-300 transition-colors"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Tier 2: Medium Frequency */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 lg:p-6 border border-slate-200/90 hover:border-brand-300 shadow-2xs transition-colors flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="w-9 h-9 rounded-lg bg-brand-50 border border-brand-200/70 flex items-center justify-center text-brand-700 shrink-0">
                  <Layers className="w-4.5 h-4.5" aria-hidden="true" />
                </div>
                <span className="font-semibold text-brand-700 tabular-nums whitespace-nowrap">
                  181 words · Tier II
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#0B192C] tracking-tight">
                  Medium Frequency
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Nuanced rhetorical, scientific, and literary vocabulary used in Module 2 argument
                  analysis.
                </p>
              </div>

              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <Check
                    className="w-3.5 h-3.5 text-brand-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Secondary meanings &amp; subtle tone distinctions</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check
                    className="w-3.5 h-3.5 text-brand-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Mastered:{' '}
                    <strong className="tabular-nums text-slate-900">
                      {metrics.tierMetrics.medium.mastered} / 181
                    </strong>{' '}
                    ({mediumPct}%)
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="w-full bg-brand-50 h-1.5 rounded-full overflow-hidden">
                <div
                  style={{ width: `${mediumPct}%` }}
                  className="bg-brand-700 h-full rounded-full transition-all duration-500"
                />
              </div>
              <button
                type="button"
                onClick={() => onStartMode('adaptive', 'medium')}
                className="w-full py-2.5 px-3 lg:px-3.5 rounded-xl bg-brand-50 hover:bg-[#0B192C] text-brand-800 hover:text-white border border-brand-200/70 hover:border-[#0B192C] text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer group"
              >
                <span className="truncate">Start Tier II Drill</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 text-brand-600 group-hover:text-amber-300 transition-colors"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Tier 3: Hard & Rare */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 lg:p-6 border border-slate-200/90 hover:border-brand-300 shadow-2xs transition-colors flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="w-9 h-9 rounded-lg bg-brand-50 border border-brand-200/70 flex items-center justify-center text-brand-700 shrink-0">
                  <GraduationCap className="w-4.5 h-4.5" aria-hidden="true" />
                </div>
                <span className="font-semibold text-brand-700 tabular-nums whitespace-nowrap">
                  62 words · Tier III
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#0B192C] tracking-tight">
                  Hard &amp; Rare Tier
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  High-ceiling vocabulary calibrated for 750–800 Verbal scoring bands and dense
                  critical prose.
                </p>
              </div>

              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <Check
                    className="w-3.5 h-3.5 text-brand-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Upper-band distractors &amp; precise register matching</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check
                    className="w-3.5 h-3.5 text-brand-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Mastered:{' '}
                    <strong className="tabular-nums text-slate-900">
                      {metrics.tierMetrics.hard.mastered} / 62
                    </strong>{' '}
                    ({hardPct}%)
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="w-full bg-brand-50 h-1.5 rounded-full overflow-hidden">
                <div
                  style={{ width: `${hardPct}%` }}
                  className="bg-brand-700 h-full rounded-full transition-all duration-500"
                />
              </div>
              <button
                type="button"
                onClick={() => onStartMode('adaptive', 'hard')}
                className="w-full py-2.5 px-3 lg:px-3.5 rounded-xl bg-brand-50 hover:bg-[#0B192C] text-brand-800 hover:text-white border border-brand-200/70 hover:border-[#0B192C] text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer group"
              >
                <span className="truncate">Start Tier III Drill</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 text-brand-600 group-hover:text-amber-300 transition-colors"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Focused Practice Formats */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B192C]">
            Focused Practice Formats
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Train with the exact question structures used on the Digital SAT Reading &amp; Writing
            exam.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Format 1: Sentence Completion */}
          <button
            type="button"
            onClick={() => onStartMode('completion')}
            className="text-left bg-white rounded-2xl p-5 border border-slate-200/90 hover:border-[#0B192C] shadow-2xs transition-colors cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-9 h-9 rounded-lg bg-slate-100 text-[#0B192C] flex items-center justify-center mb-4">
                <PenLine className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-sm sm:text-base text-[#0B192C]">Sentence Completion</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Identify the most precise word from four distinct academic options using structural
                clues.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0B192C]">
              <span>Start Drill</span>
              <ChevronRight
                className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </div>
          </button>

          {/* Format 2: Words in Context */}
          <button
            type="button"
            onClick={() => onStartMode('context')}
            className="text-left bg-white rounded-2xl p-5 border border-slate-200/90 hover:border-[#0B192C] shadow-2xs transition-colors cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-9 h-9 rounded-lg bg-slate-100 text-[#0B192C] flex items-center justify-center mb-4">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-sm sm:text-base text-[#0B192C]">Words in Context</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Evaluate an underlined term inside natural academic prose and choose its closest
                sense.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0B192C]">
              <span>Start Drill</span>
              <ChevronRight
                className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </div>
          </button>

          {/* Format 3: Mixed Simulation */}
          <button
            type="button"
            onClick={() => onStartMode('mixed')}
            className="text-left bg-white rounded-2xl p-5 border border-slate-200/90 hover:border-[#0B192C] shadow-2xs transition-colors cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-9 h-9 rounded-lg bg-slate-100 text-[#0B192C] flex items-center justify-center mb-4">
                <Layers className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-sm sm:text-base text-[#0B192C]">Mixed Simulation</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Alternate evenly between fill-in-the-blank logic and underlined reading
                comprehension.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0B192C]">
              <span>Start Drill</span>
              <ChevronRight
                className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </div>
          </button>

          {/* Format 4: Saved Errors */}
          <button
            type="button"
            onClick={() => onStartMode('incorrect')}
            className="text-left bg-white rounded-2xl p-5 border border-slate-200/90 hover:border-[#0B192C] shadow-2xs transition-colors cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-9 h-9 rounded-lg bg-rose-50 text-rose-700 flex items-center justify-center">
                  <AlertCircle className="w-4 h-4" aria-hidden="true" />
                </div>
                {metrics.incorrectSavedCount > 0 && (
                  <span className="text-xs font-semibold text-rose-700 tabular-nums">
                    {metrics.incorrectSavedCount} active
                  </span>
                )}
              </div>
              <h3 className="font-bold text-sm sm:text-base text-[#0B192C]">Saved Errors Deck</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Focused remediation on previously missed terms using fresh sentence contexts.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0B192C]">
              <span>Review Errors ({metrics.incorrectSavedCount})</span>
              <ChevronRight
                className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </div>
          </button>
        </div>
      </section>

      {/* 4. Institutional Oxford-Navy Callout Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <div className="relative overflow-hidden bg-[#0B192C] rounded-2xl sm:rounded-3xl p-7 sm:p-10 text-white border border-[#1B3152]">
          <div className="relative z-10 max-w-xl space-y-4">
            <p className="text-xs font-semibold tracking-wider text-amber-300">
              Consistent Exam Readiness
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight text-balance">
              {metrics.incorrectSavedCount > 0
                ? `Clear Your ${metrics.incorrectSavedCount} Remaining Missed Words`
                : 'Build Lasting Verbal Precision Before Exam Day'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {metrics.incorrectSavedCount > 0
                ? 'Your Saved Errors queue prioritizes the exact words that need reinforcement across fresh SAT sentences.'
                : 'Pair five-question daily timed sprints with trackable weekly progress in your Study Dashboard.'}
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onStartMode(metrics.incorrectSavedCount > 0 ? 'incorrect' : 'adaptive')
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <span>
                  {metrics.incorrectSavedCount > 0
                    ? `Drill ${metrics.incorrectSavedCount} Missed Words`
                    : 'Launch Adaptive Session'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateToTab('dashboard')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>View Study Dashboard</span>
              </button>
            </div>
          </div>

          <GraduationCap
            className="hidden sm:block absolute -right-4 -bottom-6 w-52 h-52 text-white/[0.06] pointer-events-none"
            aria-hidden="true"
          />
        </div>
      </section>
    </div>
  );
};
